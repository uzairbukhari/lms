import type { Bindings } from "../env";
import { aiBudget } from "./budget";
import { aiAlertThreshold, getSetting, setSetting } from "./settings";
import { generateVapidKeys, sendWebPush, type VapidKeys } from "./webpush";

// Notifications for the LA Admin app (docs/ANDROID_ADMIN_APP_PLAN.md section 6). Every event goes through notify():
// it applies the admin's per-type choice (off, instant, daily digest) and quiet hours, then sends Web Push.

export type NotifyKind = "stuck" | "passed" | "project" | "ai" | "backup" | "quiz" | "weekly";
export type NotifyMode = "off" | "instant" | "digest";

export const NOTIFY_KINDS: { kind: NotifyKind; label: string; help: string; default: NotifyMode }[] = [
  { kind: "stuck", label: "Stuck", help: "A child pressed I'm stuck, or failed a quiz three times in a row.", default: "instant" },
  { kind: "passed", label: "Passed a topic", help: "A child passed a big quiz.", default: "instant" },
  { kind: "project", label: "New project", help: "A child saved a project in the Project studio.", default: "instant" },
  { kind: "ai", label: "AI nearly at its daily limit", help: "Workers AI use passed the warning level.", default: "instant" },
  { kind: "backup", label: "Backup failed", help: "The weekly database backup did not complete.", default: "instant" },
  { kind: "quiz", label: "Quiz results", help: "Every quiz a child hands in.", default: "digest" },
  { kind: "weekly", label: "Weekly summary ready", help: "Saturday, with the summary email.", default: "instant" },
];

export const QUIET_START = 21;
export const QUIET_END = 7;
const QUIET_KEY = "notify_quiet_hours";
const VAPID_KEY = "vapid:v1";

export async function quietHoursOn(db: D1Database): Promise<boolean> {
  return (await getSetting(db, QUIET_KEY)) !== "off";
}
export const setQuietHours = (db: D1Database, on: boolean) => setSetting(db, QUIET_KEY, on ? "on" : "off");

export function localHour(now: Date, timeZone = "UTC"): number {
  try {
    return Number(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", hourCycle: "h23", timeZone }).format(now));
  } catch {
    return now.getUTCHours();
  }
}
export const inQuietHours = (hour: number) => hour >= QUIET_START || hour < QUIET_END;

/** The VAPID key pair is made on first use and kept in KV, so nothing has to be configured. */
export async function vapidKeys(env: Pick<Bindings, "SESSIONS">): Promise<VapidKeys> {
  const stored = await env.SESSIONS.get(VAPID_KEY, "json");
  if (stored) return stored as VapidKeys;
  const keys = await generateVapidKeys();
  await env.SESSIONS.put(VAPID_KEY, JSON.stringify(keys));
  return keys;
}

export async function prefsFor(db: D1Database): Promise<Record<NotifyKind, NotifyMode>> {
  const { results } = await db.prepare("SELECT kind, mode FROM notify_prefs").all<{ kind: NotifyKind; mode: NotifyMode }>();
  const out = Object.fromEntries(NOTIFY_KINDS.map((k) => [k.kind, k.default])) as Record<NotifyKind, NotifyMode>;
  for (const r of results) if (r.kind in out) out[r.kind] = r.mode;
  return out;
}

export type Notice = { kind: NotifyKind; title: string; body: string; url: string; /** The same key within 24 hours is sent once. */ dedupeKey?: string; actions?: { action: string; title: string; url: string }[] };

type Env = Pick<Bindings, "DB" | "SESSIONS" | "TIMEZONE" | "ADMIN_EMAIL">;

/** Delivers a payload to every subscribed device. Dead subscriptions are removed. Returns how many devices accepted it. */
export async function pushToAll(env: Env, payload: Record<string, unknown>, urgency: "normal" | "high" = "normal"): Promise<number> {
  const { results } = await env.DB.prepare("SELECT id, endpoint, p256dh, auth FROM push_subscriptions WHERE fail_count < 5").all<{ id: string; endpoint: string; p256dh: string; auth: string }>();
  if (results.length === 0) return 0;
  const keys = await vapidKeys(env);
  const subject = `mailto:${env.ADMIN_EMAIL ?? "admin@example.com"}`;
  let ok = 0;
  await Promise.all(results.map(async (s) => {
    const r = await sendWebPush(keys, s, payload, subject, { urgency });
    if (r.gone) await env.DB.prepare("DELETE FROM push_subscriptions WHERE id = ?").bind(s.id).run();
    else if (r.ok) { ok++; await env.DB.prepare("UPDATE push_subscriptions SET last_ok_at = datetime('now'), fail_count = 0 WHERE id = ?").bind(s.id).run(); }
    else await env.DB.prepare("UPDATE push_subscriptions SET fail_count = fail_count + 1 WHERE id = ?").bind(s.id).run();
  }));
  return ok;
}

const toPayload = (n: Pick<Notice, "kind" | "title" | "body" | "url" | "actions">) => ({ title: n.title, body: n.body, url: n.url, tag: n.kind, kind: n.kind, actions: n.actions ?? [] });

/** Decide what to do with one event. Never throws: a notification must not break the thing that caused it. */
export async function notify(env: Env, n: Notice, now = new Date()): Promise<"sent" | "pending" | "skipped" | "duplicate"> {
  try {
    const prefs = await prefsFor(env.DB);
    const key = n.dedupeKey ?? "";
    if (key) {
      const dup = await env.DB.prepare("SELECT 1 FROM notify_log WHERE kind = ? AND dedupe_key = ? AND created_at >= datetime('now', '-1 day') LIMIT 1").bind(n.kind, key).first();
      if (dup) return "duplicate";
    }
    const log = (state: "sent" | "pending" | "skipped") =>
      env.DB.prepare("INSERT INTO notify_log (id, kind, dedupe_key, title, body, url, state, sent_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
        .bind(crypto.randomUUID(), n.kind, key, n.title, n.body, n.url, state, state === "sent" ? now.toISOString() : null).run();
    const mode = prefs[n.kind];
    if (mode === "off") { await log("skipped"); return "skipped"; }
    if (mode === "digest" || (await quietHoursOn(env.DB) && inQuietHours(localHour(now, env.TIMEZONE)))) { await log("pending"); return "pending"; }
    await log("sent");
    await pushToAll(env, toPayload(n), n.kind === "stuck" ? "high" : "normal");
    return "sent";
  } catch (err) {
    console.error("notify failed", err);
    return "skipped";
  }
}

/**
 * Sends what has been waiting. `digest` (17:00): everything pending, as one message. `deferred` (07:00): only items that
 * waited for quiet hours to end, one by one up to three, then one summary.
 */
export async function flushPending(env: Env, now = new Date()): Promise<number> {
  try {
    const { results } = await env.DB.prepare("SELECT id, kind, title, body, url FROM notify_log WHERE state = 'pending' ORDER BY created_at LIMIT 100").all<{ id: string; kind: NotifyKind; title: string; body: string; url: string }>();
    if (results.length === 0) return 0;
    // A type switched to "instant" that only waited for quiet hours may go now; digest items go only at the digest run.
    const quiet = (await quietHoursOn(env.DB)) && inQuietHours(localHour(now, env.TIMEZONE));
    if (quiet) return 0;
    const parts = results.map((r) => r);
    let payload: Record<string, unknown>;
    if (parts.length === 1) payload = toPayload({ kind: parts[0]!.kind, title: parts[0]!.title, body: parts[0]!.body, url: parts[0]!.url, actions: [] });
    else {
      const lines = parts.slice(0, 4).map((p) => p.title);
      payload = { title: `${parts.length} updates from the children`, body: lines.join(" · ") + (parts.length > 4 ? ` · +${parts.length - 4} more` : ""), url: "/admin/today", tag: "digest", kind: "digest", actions: [] };
    }
    await pushToAll(env, payload);
    const ids = parts.map((p) => p.id);
    for (let i = 0; i < ids.length; i += 40) {
      const chunk = ids.slice(i, i + 40);
      await env.DB.prepare(`UPDATE notify_log SET state = 'sent', sent_at = ? WHERE id IN (${chunk.map(() => "?").join(",")})`).bind(now.toISOString(), ...chunk).run();
    }
    return parts.length;
  } catch (err) {
    console.error("flushPending failed", err);
    return 0;
  }
}

/** Every 30 minutes: warn once a day when Workers AI use passes the warning level (Settings > AI). */
export async function checkAiThreshold(env: Env, now = new Date()): Promise<void> {
  try {
    const [b, at] = await Promise.all([aiBudget(env.DB, now), aiAlertThreshold(env.DB)]);
    if (at > 0 && b.used >= at) {
      await notify(env, { kind: "ai", title: b.paused ? "AI is paused for today" : "AI is nearly at its daily limit", body: `${b.used.toLocaleString("en-GB")} of ${b.ceiling.toLocaleString("en-GB")} units used.`, url: "/admin/settings", dedupeKey: now.toISOString().slice(0, 10) }, now);
    }
  } catch (err) {
    console.error("AI threshold check failed", err);
  }
}
