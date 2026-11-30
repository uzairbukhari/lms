import type { StudentDigest } from "./digest";

// The Sunday evening summary, as plain text and simple HTML. Sending needs a one-time Cloudflare Email setup (docs/DIGEST_EMAIL.md);
// until then the same summary is always on the admin Progress page.

export type DigestMailer = { send(message: unknown): Promise<unknown> };
export type DigestEnv = { DIGEST_EMAIL?: DigestMailer; DIGEST_TO?: string; DIGEST_FROM?: string };

export const digestConfigured = (env: DigestEnv) => !!(env.DIGEST_EMAIL && env.DIGEST_TO && env.DIGEST_FROM);

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function digestText(students: StudentDigest[], when: string): string {
  const lines = [`Weekly learning summary, week to ${when}`, ""];
  if (students.length === 0) lines.push("No active learners yet.");
  for (const s of students) {
    lines.push(`${s.name}`);
    lines.push(`  This week: ${s.partsFinished} part${s.partsFinished === 1 ? "" : "s"} finished, ${s.quizzes} quiz${s.quizzes === 1 ? "" : "zes"}${s.averagePercent === null ? "" : ` (average ${s.averagePercent}%)`}.`);
    lines.push(`  Skills: ${s.mastery.mastered} mastered, ${s.mastery.gotIt} got it, ${s.mastery.gettingThere} getting there, ${s.mastery.trying} trying.`);
    if (s.newKeepsakes.length) lines.push(`  New keepsakes: ${s.newKeepsakes.join(", ")}.`);
    if (s.alerts.length) { lines.push("  Worth a look:"); for (const a of s.alerts) lines.push(`   - ${a.text}`); } else lines.push("  Nothing needs your attention.");
    lines.push("");
  }
  return lines.join("\n");
}

export function digestHtml(students: StudentDigest[], when: string): string {
  const body = students.map((s) => `<h3 style="margin:16px 0 4px">${esc(s.name)}</h3>
<p style="margin:0">${s.partsFinished} part${s.partsFinished === 1 ? "" : "s"} finished, ${s.quizzes} quiz${s.quizzes === 1 ? "" : "zes"}${s.averagePercent === null ? "" : ` (average ${s.averagePercent}%)`}.<br>
Skills: ${s.mastery.mastered} mastered, ${s.mastery.gotIt} got it, ${s.mastery.gettingThere} getting there, ${s.mastery.trying} trying.${s.newKeepsakes.length ? `<br>New keepsakes: ${esc(s.newKeepsakes.join(", "))}.` : ""}</p>
${s.alerts.length ? `<p style="margin:6px 0 0"><b>Worth a look</b></p><ul style="margin:0">${s.alerts.map((a) => `<li>${esc(a.text)}</li>`).join("")}</ul>` : `<p style="margin:6px 0 0">Nothing needs your attention.</p>`}`).join("");
  return `<div style="font-family:system-ui,sans-serif;max-width:560px"><h2>Weekly learning summary</h2><p style="color:#555">Week to ${esc(when)}</p>${body || "<p>No active learners yet.</p>"}</div>`;
}

/** A simple multipart/alternative message, built by hand because Workers have no MIME library. */
export function buildMime(o: { from: string; to: string; subject: string; text: string; html: string; id: string; date: Date }): string {
  const boundary = `lms-${o.id}`;
  const b64 = (s: string) => btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/(.{76})/g, "$1\r\n");
  const subject = `=?UTF-8?B?${btoa(String.fromCharCode(...new TextEncoder().encode(o.subject)))}?=`;
  return [
    `From: Learning Adventures <${o.from}>`, `To: ${o.to}`, `Subject: ${subject}`, `Date: ${o.date.toUTCString()}`, `Message-ID: <${o.id}@${o.from.split("@")[1] ?? "localhost"}>`,
    "MIME-Version: 1.0", `Content-Type: multipart/alternative; boundary="${boundary}"`, "",
    `--${boundary}`, 'Content-Type: text/plain; charset="UTF-8"', "Content-Transfer-Encoding: base64", "", b64(o.text),
    `--${boundary}`, 'Content-Type: text/html; charset="UTF-8"', "Content-Transfer-Encoding: base64", "", b64(o.html),
    `--${boundary}--`, "",
  ].join("\r\n");
}

export type SendResult = { sent: true } | { sent: false; reason: "not_configured" | "failed" };

/** Sends the summary to the parent. `makeMessage` is injectable because the Workers email class does not exist in tests. */
export async function sendDigest(
  env: DigestEnv,
  students: StudentDigest[],
  now: Date,
  makeMessage?: (from: string, to: string, raw: string) => unknown,
): Promise<SendResult> {
  if (!digestConfigured(env)) return { sent: false, reason: "not_configured" };
  const when = now.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const raw = buildMime({ from: env.DIGEST_FROM!, to: env.DIGEST_TO!, subject: `Weekly learning summary, ${when}`, text: digestText(students, when), html: digestHtml(students, when), id: crypto.randomUUID(), date: now });
  try {
    const make = makeMessage ?? (async () => undefined);
    const message = makeMessage ? make(env.DIGEST_FROM!, env.DIGEST_TO!, raw) : new ((await import("cloudflare:email")).EmailMessage)(env.DIGEST_FROM!, env.DIGEST_TO!, raw);
    await env.DIGEST_EMAIL!.send(message);
    return { sent: true };
  } catch (e) {
    console.error("digest email failed", e);
    return { sent: false, reason: "failed" };
  }
}
