import { Hono } from "hono";
import { z } from "zod";
import type { AppEnv } from "../env";
import { masteryRows } from "../lib/collection";
import { fail, parseBody } from "../lib/http";
import { lessonInsights } from "../lib/insights";
import { runModel } from "../lib/ai";
import { aiBudget, DEFAULT_AI_CAP_NEURONS } from "../lib/budget";
import { aiAlertThreshold, AI_ALERT_KEY, AI_CAP_KEY, setSetting } from "../lib/settings";
import { turnstileEnabled } from "../lib/turnstile";
import { FREE_NEURONS_PER_DAY } from "../lib/usage";

/** Question insights, the AI spend alert setting and the sign-in history. Mounted under /api/admin. */
export const adminInsightRoutes = new Hono<AppEnv>();

adminInsightRoutes.get("/insights/lessons/:id", async (c) => {
  const id = c.req.param("id");
  const lesson = await c.env.DB.prepare("SELECT id, title, subject_id AS subject FROM lessons WHERE id = ?").bind(id).first<{ id: string; title: string; subject: string }>();
  if (!lesson) return fail(c, 404, "not_found");
  const includePractice = c.req.query("includePractice") === "1";
  const questions = await lessonInsights(c.env.DB, id, includePractice);
  return c.json({ lesson, includePractice, questions });
});

/** Every lesson that has at least one question, with how many questions are flagged, for the picker. */
adminInsightRoutes.get("/insights", async (c) => {
  const { results } = await c.env.DB
    .prepare(
      `SELECT l.id, l.title, l.subject_id AS subject,
              (SELECT COUNT(DISTINCT a.user_id) FROM quiz_attempts a WHERE a.lesson_id = l.id AND a.status = 'submitted' AND a.mode = 'graded' AND a.user_id NOT IN (SELECT id FROM users WHERE is_test = 1)) AS children
         FROM lessons l WHERE EXISTS (SELECT 1 FROM quizzes z WHERE z.lesson_id = l.id AND z.is_current = 1) ORDER BY l.subject_id, l.sort_order, l.title`,
    )
    .all();
  return c.json({ lessons: results });
});

adminInsightRoutes.get("/settings/ai-alert", async (c) => {
  const neurons = await aiAlertThreshold(c.env.DB);
  const today = new Date().toISOString().slice(0, 10);
  const used = await c.env.DB.prepare("SELECT COALESCE(SUM(neurons), 0) AS n FROM ai_usage WHERE date(created_at) = ? AND (user_id IS NULL OR user_id NOT IN (SELECT id FROM users WHERE is_test = 1))").bind(today).first<{ n: number }>();
  return c.json({ neurons, freeNeuronsPerDay: FREE_NEURONS_PER_DAY, todayNeurons: Math.round(used?.n ?? 0) });
});

adminInsightRoutes.put("/settings/ai-alert", async (c) => {
  const { neurons } = await parseBody(c, z.object({ neurons: z.number().int().min(0).max(1_000_000) }));
  await setSetting(c.env.DB, AI_ALERT_KEY, String(neurons));
  return c.json({ neurons });
});

/** How well a child knows each topic part she has worked on, in plain words (see lib/mastery.ts). */
adminInsightRoutes.get("/students/:id/mastery", async (c) => c.json({ skills: await masteryRows(c.env.DB, c.req.param("id"), new Date().toISOString()) }));

adminInsightRoutes.get("/students/:id/logins", async (c) => {
  const id = c.req.param("id");
  const { results } = await c.env.DB
    .prepare("SELECT id, ok, country, device, created_at AS createdAt FROM login_events WHERE user_id = ? ORDER BY created_at DESC, id LIMIT 60")
    .bind(id)
    .all<{ id: string; ok: number; country: string | null; device: string | null; createdAt: string }>();
  const failed24h = (await c.env.DB.prepare("SELECT COUNT(*) AS n FROM login_events WHERE user_id = ? AND ok = 0 AND created_at >= datetime('now', '-1 day')").bind(id).first<{ n: number }>())?.n ?? 0;
  return c.json({ logins: results.map((r) => ({ ...r, ok: r.ok === 1 })), failed24h });
});

/** Whether the Turnstile check on the student login is set up (keys are Worker variables, see docs/DEPLOY.md). */
adminInsightRoutes.get("/settings/security", (c) => c.json({ turnstile: turnstileEnabled(c.env) }));

/** The hard daily AI limit: once today's metered neurons reach it, no Workers AI call is made until 00:00 UTC. */
adminInsightRoutes.get("/settings/ai-cap", async (c) => {
  const b = await aiBudget(c.env.DB);
  return c.json({ neurons: b.ceiling, defaultNeurons: DEFAULT_AI_CAP_NEURONS, freeNeuronsPerDay: FREE_NEURONS_PER_DAY, todayNeurons: Math.round(b.used), paused: b.paused });
});

adminInsightRoutes.put("/settings/ai-cap", async (c) => {
  const { neurons } = await parseBody(c, z.object({ neurons: z.number().int().min(0).max(1_000_000) }));
  await setSetting(c.env.DB, AI_CAP_KEY, String(neurons));
  return c.json({ neurons });
});

// Rewrite queue: ask the model for a clearer wording of a flagged question; nothing changes until approved.
adminInsightRoutes.post("/insights/questions/:id/rewrite", async (c) => {
  const q = await c.env.DB.prepare("SELECT q.id, q.prompt, q.options_json AS options, q.answer_json AS answer, z.lesson_id AS lessonId FROM questions q JOIN quizzes z ON z.id = q.quiz_id WHERE q.id = ? AND z.is_current = 1").bind(c.req.param("id")).first<{ id: string; prompt: string; options: string | null; answer: string; lessonId: string }>();
  if (!q) return fail(c, 404, "not_found");
  const pending = await c.env.DB.prepare("SELECT id FROM question_rewrites WHERE question_id = ? AND status = 'pending'").bind(q.id).first();
  if (pending) return fail(c, 409, "already_pending", "A rewrite is already waiting for approval.");
  const user = c.get("user");
  const text = await runModel(c.env.AI, {
    system: "You rewrite quiz questions for primary school children (age 6 to 10). Keep the meaning and the correct answer exactly the same. Use short, simple words and British spelling. Reply with only the rewritten question, nothing else.",
    user: `Question: ${q.prompt}\nOptions: ${q.options ?? "none"}\nRewrite the question so it is clearer.`,
  }, { db: c.env.DB, userId: user.id, kind: "explain" });
  if (!text || text === q.prompt) return fail(c, 502, "no_suggestion", "No better wording came back. Try again later.");
  const id = crypto.randomUUID();
  await c.env.DB.prepare("INSERT INTO question_rewrites (id, question_id, lesson_id, old_prompt, new_prompt) VALUES (?, ?, ?, ?, ?)").bind(id, q.id, q.lessonId, q.prompt, text).run();
  return c.json({ id, newPrompt: text });
});

adminInsightRoutes.get("/insights/rewrites", async (c) => {
  const { results } = await c.env.DB.prepare("SELECT r.id, r.old_prompt AS oldPrompt, r.new_prompt AS newPrompt, r.lesson_id AS lessonId, l.title AS lesson FROM question_rewrites r LEFT JOIN lessons l ON l.id = r.lesson_id WHERE r.status = 'pending' ORDER BY r.created_at").all();
  return c.json({ rewrites: results });
});

adminInsightRoutes.post("/insights/rewrites/:id/decide", async (c) => {
  const { approve, newPrompt } = await parseBody(c, z.object({ approve: z.boolean(), newPrompt: z.string().trim().min(5).max(400).optional() }));
  const r = await c.env.DB.prepare("SELECT id, question_id AS questionId, new_prompt AS newPrompt FROM question_rewrites WHERE id = ? AND status = 'pending'").bind(c.req.param("id")).first<{ id: string; questionId: string; newPrompt: string }>();
  if (!r) return fail(c, 404, "not_found");
  const final = newPrompt ?? r.newPrompt;
  if (approve) await c.env.DB.prepare("UPDATE questions SET prompt = ? WHERE id = ?").bind(final, r.questionId).run();
  await c.env.DB.prepare("UPDATE question_rewrites SET status = ?, new_prompt = ?, decided_at = datetime('now') WHERE id = ?").bind(approve ? "approved" : "rejected", final, r.id).run();
  return c.json({ ok: true });
});
