import { Hono } from "hono";
import type { AppEnv } from "../env";
import { sha256Hex } from "./admin-app";
import { todayFor } from "../lib/today";

/**
 * Read-only numbers for the Android home-screen widget. It cannot use the Cloudflare Access cookie, so it sends a
 * revocable token made in the admin (Settings > This device). First names and counts only: no answers, no scores.
 */
export const widgetRoutes = new Hono<AppEnv>();

widgetRoutes.get("/widget/summary", async (c) => {
  const header = c.req.header("Authorization") ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7).trim() : "";
  if (!token.startsWith("lmsw_")) return c.json({ error: "reconnect" }, 401);
  const row = await c.env.DB.prepare("SELECT id FROM widget_tokens WHERE token_hash = ? AND revoked_at IS NULL").bind(await sha256Hex(token)).first<{ id: string }>();
  if (!row) return c.json({ error: "reconnect" }, 401);
  await c.env.DB.prepare("UPDATE widget_tokens SET last_used = datetime('now') WHERE id = ?").bind(row.id).run();
  const [today, stuck, rewrites] = await Promise.all([
    todayFor(c.env.DB, new Date(), c.env.TIMEZONE ?? "UTC"),
    c.env.DB.prepare("SELECT COUNT(*) AS n FROM stuck_flags f JOIN users u ON u.id = f.user_id WHERE f.status = 'open' AND u.is_test = 0").first<{ n: number }>(),
    c.env.DB.prepare("SELECT COUNT(*) AS n FROM question_rewrites WHERE status = 'pending'").first<{ n: number }>(),
  ]);
  c.header("Cache-Control", "no-store");
  return c.json({
    children: today.students.map((s) => ({ id: s.id, name: s.name.split(" ")[0], minutes: s.minutes, goal: s.goalMinutes })),
    stuck: stuck?.n ?? 0,
    approvals: rewrites?.n ?? 0,
    updatedAt: new Date().toISOString(),
  });
});
