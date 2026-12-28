// The parent creates the adult accounts from the admin area (behind Cloudflare Access; teachers and the service token
// cannot reach these routes).
import { Hono } from "hono";
import { z } from "zod";
import { passwordSchema, usernameSchema } from "@lms/schema";
import type { AppEnv } from "../env";
import { fail, parseBody } from "../lib/http";
import { hashPassword } from "../lib/password";
import { generatePassword } from "../lib/words";

export const adminAdultRoutes = new Hono<AppEnv>();

const TABLES = ["adult_answers", "adult_memory", "adult_sounds", "adult_time", "adult_lesson_progress", "adult_attempts", "adult_missed", "adult_reviews", "adult_notes", "adult_bookmarks", "adult_activity"];

adminAdultRoutes.get("/adults", async (c) => {
  const { results } = await c.env.DB
    .prepare(
      `SELECT u.id, u.username, u.display_name AS displayName, u.can_manage AS canManage, u.is_active AS isActive,
              (SELECT MAX(day) FROM adult_activity a WHERE a.user_id = u.id) AS lastDay
         FROM adult_users u ORDER BY u.created_at`,
    )
    .all<{ canManage: number; isActive: number }>();
  return c.json({ adults: results.map((r) => ({ ...r, canManage: !!r.canManage, isActive: !!r.isActive })) });
});

adminAdultRoutes.post("/adults", async (c) => {
  const body = await parseBody(c, z.object({ displayName: z.string().trim().min(1).max(40), username: usernameSchema, password: passwordSchema.optional(), canManage: z.boolean().default(true) }));
  if (await c.env.DB.prepare("SELECT 1 FROM adult_users WHERE username = ?").bind(body.username).first()) return fail(c, 409, "username_taken", "That username is already used.");
  const password = body.password ?? generatePassword();
  const id = crypto.randomUUID();
  await c.env.DB.prepare("INSERT INTO adult_users (id, username, display_name, password_hash, can_manage) VALUES (?, ?, ?, ?, ?)")
    .bind(id, body.username, body.displayName, await hashPassword(password), body.canManage ? 1 : 0)
    .run();
  return c.json({ credentials: { id, displayName: body.displayName, username: body.username, password } }, 201);
});

adminAdultRoutes.patch("/adults/:id", async (c) => {
  const body = await parseBody(c, z.object({ displayName: z.string().trim().min(1).max(40).optional(), canManage: z.boolean().optional(), isActive: z.boolean().optional() }));
  const r = await c.env.DB
    .prepare("UPDATE adult_users SET display_name = COALESCE(?, display_name), can_manage = COALESCE(?, can_manage), is_active = COALESCE(?, is_active) WHERE id = ?")
    .bind(body.displayName ?? null, body.canManage === undefined ? null : Number(body.canManage), body.isActive === undefined ? null : Number(body.isActive), c.req.param("id"))
    .run();
  return r.meta.changes ? c.json({ ok: true }) : fail(c, 404, "not_found");
});

adminAdultRoutes.post("/adults/:id/reset-password", async (c) => {
  const id = c.req.param("id");
  const user = await c.env.DB.prepare("SELECT username, display_name AS displayName FROM adult_users WHERE id = ?").bind(id).first<{ username: string; displayName: string }>();
  if (!user) return fail(c, 404, "not_found");
  const password = generatePassword();
  await c.env.DB.prepare("UPDATE adult_users SET password_hash = ? WHERE id = ?").bind(await hashPassword(password), id).run();
  return c.json({ credentials: { id, ...user, password } });
});

adminAdultRoutes.delete("/adults/:id", async (c) => {
  const id = c.req.param("id");
  const out = await c.env.DB.batch([
    ...TABLES.map((t) => c.env.DB.prepare(`DELETE FROM ${t} WHERE user_id = ?`).bind(id)),
    c.env.DB.prepare("DELETE FROM adult_users WHERE id = ?").bind(id),
  ]);
  return out[out.length - 1]!.meta.changes ? c.json({ ok: true }) : fail(c, 404, "not_found");
});
