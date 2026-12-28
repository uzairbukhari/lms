import { activeStudents, studentDigest } from "./digest";
import { aiBudget } from "./budget";
import { aiAlertThreshold } from "./settings";
import { listBackups } from "./backup";
import type { Bindings } from "../env";

// The "Needs you" inbox on the Today tab: everything that waits for the parent, merged into one list.
// Each card can be swiped away (dismissed for good) or snoozed; a dismissed key never comes back, a snoozed one returns later.

export type InboxAction = { label: string; href?: string; post?: { url: string; body?: unknown }; primary?: boolean };
export type InboxItem = { key: string; kind: "stuck" | "rewrites" | "project" | "alert" | "ai" | "backup"; title: string; body: string; at: string | null; href: string; actions: InboxAction[] };

export async function buildInbox(env: Pick<Bindings, "DB" | "ASSETS_BUCKET">, now = new Date()): Promise<InboxItem[]> {
  const db = env.DB;
  const items: InboxItem[] = [];

  const [stuck, rewrites, projects, students, budget, alertAt, backups] = await Promise.all([
    db.prepare(
      `SELECT f.id, f.created_at AS at, u.id AS childId, u.display_name AS child, l.id AS lessonId, l.title AS lesson
         FROM stuck_flags f JOIN users u ON u.id = f.user_id JOIN lessons l ON l.id = f.lesson_id
        WHERE f.status = 'open' AND u.is_test = 0 ORDER BY f.created_at DESC LIMIT 100`).all<{ id: string; at: string; childId: string; child: string; lessonId: string; lesson: string }>(),
    db.prepare("SELECT COUNT(*) AS n, MAX(created_at) AS at FROM question_rewrites WHERE status = 'pending'").first<{ n: number; at: string | null }>(),
    db.prepare(
      `SELECT p.id, p.title, p.created_at AS at, p.photo_key IS NOT NULL AS hasPhoto, u.display_name AS child
         FROM projects p JOIN users u ON u.id = p.user_id WHERE u.is_test = 0 AND p.created_at >= datetime('now', '-7 days') ORDER BY p.created_at DESC LIMIT 5`).all<{ id: string; title: string; at: string; hasPhoto: number; child: string }>(),
    activeStudents(db),
    aiBudget(db, now).catch(() => null),
    aiAlertThreshold(db).catch(() => 0),
    listBackups(env).catch(() => []),
  ]);

  // One card per child and lesson: pressing "I'm stuck" three times in one lesson is one thing to look at, not three.
  const groups = new Map<string, { first: (typeof stuck.results)[number]; n: number }>();
  for (const f of stuck.results) {
    const g = groups.get(`${f.childId}:${f.lessonId}`);
    if (g) g.n++; else groups.set(`${f.childId}:${f.lessonId}`, { first: f, n: 1 });
  }
  for (const { first: f, n } of groups.values()) {
    items.push({ key: `stuck:${f.childId}:${f.lessonId}`, kind: "stuck", title: `${f.child.split(" ")[0]} is stuck`, body: `Pressed “I'm stuck” ${n === 1 ? "" : `${n} times `}in ${f.lesson}.`, at: f.at, href: `/admin/stuck`,
      actions: [{ label: "See spots", href: "/admin/stuck", primary: true }, { label: "Mark done", post: { url: `/api/admin/stuck/${f.id}/done`, body: { done: true, all: true } } }] });
  }
  if (rewrites && rewrites.n > 0) {
    items.push({ key: "rewrites", kind: "rewrites", title: `${rewrites.n} question rewrite${rewrites.n === 1 ? "" : "s"} to approve`, body: "A clearer wording is waiting for your yes or no.", at: rewrites.at, href: "/admin/insights", actions: [{ label: "Review", href: "/admin/insights", primary: true }] });
  }
  for (const p of projects.results) {
    items.push({ key: `project:${p.id}`, kind: "project", title: `${p.child.split(" ")[0]} saved a project`, body: `“${p.title}”${p.hasPhoto ? " with a photo" : ""}`, at: p.at, href: "/admin/projects", actions: [{ label: "Look", href: "/admin/projects", primary: true }] });
  }
  const digests = await Promise.all(students.map((s) => studentDigest(db, s, now.toISOString()).then((d) => ({ s, d })).catch(() => null)));
  for (const r of digests) {
    if (!r) continue;
    for (const a of r.d.alerts) {
      items.push({ key: `alert:${r.s.id}:${a.kind}:${a.text.length}`, kind: "alert", title: a.kind === "quiet" ? `${r.s.name} has been quiet` : `${r.s.name} may need a hand`, body: a.text, at: null, href: `/admin/students/${r.s.id}`,
        actions: [{ label: `Open ${r.s.name}`, href: `/admin/students/${r.s.id}`, primary: true }] });
    }
  }
  if (budget && alertAt > 0 && budget.used >= alertAt) {
    items.push({ key: `ai:${now.toISOString().slice(0, 10)}`, kind: "ai", title: budget.paused ? "AI is paused for today" : "AI is nearly at its daily limit", body: `${budget.used.toLocaleString("en-GB")} of ${budget.ceiling.toLocaleString("en-GB")} units used. Hints and explanations stop at the limit.`, at: null, href: "/admin/settings", actions: [{ label: "Usage", href: "/admin", primary: true }] });
  }
  const last = backups[0]?.uploaded;
  if (!last || now.getTime() - Date.parse(last) > 9 * 86_400_000) {
    items.push({ key: `backup:${last ?? "none"}`, kind: "backup", title: last ? "The last backup is over 9 days old" : "No backup yet", body: "Backups run every Sunday. You can make one now.", at: last ?? null, href: "/admin/settings", actions: [{ label: "Back up now", post: { url: "/api/admin/backups" }, primary: true }] });
  }

  const { results: dismissed } = await db.prepare("SELECT item_key, snoozed_until FROM inbox_dismissals").all<{ item_key: string; snoozed_until: string | null }>();
  const hidden = new Set(dismissed.filter((d) => d.snoozed_until === null || Date.parse(d.snoozed_until.replace(" ", "T") + "Z") > now.getTime()).map((d) => d.item_key));
  const rank: Record<InboxItem["kind"], number> = { stuck: 0, alert: 1, rewrites: 2, project: 3, ai: 4, backup: 5 };
  return items.filter((i) => !hidden.has(i.key)).sort((a, b) => rank[a.kind] - rank[b.kind]);
}

export async function dismissItem(db: D1Database, key: string, snoozeDays: number | null, now = new Date()): Promise<void> {
  const until = snoozeDays === null ? null : new Date(now.getTime() + snoozeDays * 86_400_000).toISOString().slice(0, 19).replace("T", " ");
  await db.prepare("INSERT INTO inbox_dismissals (item_key, snoozed_until) VALUES (?, ?) ON CONFLICT(item_key) DO UPDATE SET snoozed_until = excluded.snoozed_until").bind(key, until).run();
}
