import { Hono } from "hono";
import { z } from "zod";
import type { AppEnv } from "../env";
import { fail, parseBody } from "../lib/http";
import { requireStudent } from "../middleware/auth";
import { defer } from "../lib/defer";
import { notify } from "../lib/notify";

/** Project studio: a child keeps her own projects (words and one photo each). Parents see them under /api/admin/projects. */
export const projectRoutes = new Hono<AppEnv>();
for (const path of ["/projects", "/projects/*"]) projectRoutes.use(path, requireStudent);

const PHOTO_TYPES: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };
export const MAX_PHOTO_BYTES = 4_000_000;
const text = (max: number) => z.string().trim().max(max);
const body = z.object({ title: text(80).min(1), made: text(600).default(""), learnt: text(600).default("") });

type Row = { id: string; title: string; made: string; learnt: string; hasPhoto: number; createdAt: string };
const COLS = "id, title, made, learnt, photo_key IS NOT NULL AS hasPhoto, created_at AS createdAt";
const shape = (r: Row) => ({ id: r.id, title: r.title, made: r.made, learnt: r.learnt, hasPhoto: r.hasPhoto === 1, createdAt: r.createdAt });

projectRoutes.get("/projects", async (c) => {
  const { results } = await c.env.DB.prepare(`SELECT ${COLS} FROM projects WHERE user_id = ? ORDER BY created_at DESC, id`).bind(c.get("user").id).all<Row>();
  return c.json({ projects: results.map(shape) });
});

projectRoutes.post("/projects", async (c) => {
  const b = await parseBody(c, body);
  const id = crypto.randomUUID();
  const count = (await c.env.DB.prepare("SELECT COUNT(*) AS n FROM projects WHERE user_id = ?").bind(c.get("user").id).first<{ n: number }>())?.n ?? 0;
  if (count >= 100) return fail(c, 409, "too_many", "That is a lot of projects! Ask a grown-up to tidy up.");
  await c.env.DB.prepare("INSERT INTO projects (id, user_id, title, made, learnt) VALUES (?, ?, ?, ?, ?)").bind(id, c.get("user").id, b.title, b.made, b.learnt).run();
  const user = c.get("user");
  if (!user.isTest) defer(c, notify(c.env, { kind: "project", title: `${user.displayName} saved a project`, body: `“${b.title}”`, url: "/admin/projects", dedupeKey: id, actions: [{ action: "open", title: "Look", url: "/admin/projects" }] }));
  return c.json({ id }, 201);
});

projectRoutes.put("/projects/:id", async (c) => {
  const b = await parseBody(c, body);
  const r = await c.env.DB.prepare("UPDATE projects SET title = ?, made = ?, learnt = ?, updated_at = datetime('now') WHERE id = ? AND user_id = ?").bind(b.title, b.made, b.learnt, c.req.param("id"), c.get("user").id).run();
  if (!r.meta.changes) return fail(c, 404, "not_found");
  return c.json({ ok: true });
});

projectRoutes.delete("/projects/:id", async (c) => {
  const row = await c.env.DB.prepare("SELECT photo_key AS key FROM projects WHERE id = ? AND user_id = ?").bind(c.req.param("id"), c.get("user").id).first<{ key: string | null }>();
  if (!row) return fail(c, 404, "not_found");
  if (row.key) await c.env.ASSETS_BUCKET.delete(row.key);
  await c.env.DB.prepare("DELETE FROM projects WHERE id = ?").bind(c.req.param("id")).run();
  return c.json({ ok: true });
});

projectRoutes.put("/projects/:id/photo", async (c) => {
  const type = (c.req.header("Content-Type") ?? "").split(";")[0]?.trim() ?? "";
  const ext = PHOTO_TYPES[type];
  if (!ext) return fail(c, 400, "bad_type", "Please use a JPEG, PNG or WebP photo.");
  const userId = c.get("user").id;
  const row = await c.env.DB.prepare("SELECT photo_key AS key FROM projects WHERE id = ? AND user_id = ?").bind(c.req.param("id"), userId).first<{ key: string | null }>();
  if (!row) return fail(c, 404, "not_found");
  const data = await c.req.arrayBuffer();
  if (data.byteLength === 0 || data.byteLength > MAX_PHOTO_BYTES) return fail(c, 400, "bad_size", "That photo is too big. Try a smaller one.");
  const key = `projects/${userId}/${c.req.param("id")}.${ext}`;
  await c.env.ASSETS_BUCKET.put(key, data, { httpMetadata: { contentType: type } });
  if (row.key && row.key !== key) await c.env.ASSETS_BUCKET.delete(row.key);
  await c.env.DB.prepare("UPDATE projects SET photo_key = ?, photo_type = ?, updated_at = datetime('now') WHERE id = ?").bind(key, type, c.req.param("id")).run();
  return c.json({ ok: true });
});

export async function sendPhoto(c: { env: AppEnv["Bindings"] }, where: { id: string; userId?: string }): Promise<Response> {
  const row = await c.env.DB.prepare(`SELECT photo_key AS key, photo_type AS type FROM projects WHERE id = ?${where.userId ? " AND user_id = ?" : ""}`).bind(...(where.userId ? [where.id, where.userId] : [where.id])).first<{ key: string | null; type: string | null }>();
  if (!row?.key) return new Response(JSON.stringify({ error: "not_found" }), { status: 404, headers: { "Content-Type": "application/json" } });
  const obj = await c.env.ASSETS_BUCKET.get(row.key);
  if (!obj) return new Response(JSON.stringify({ error: "not_found" }), { status: 404, headers: { "Content-Type": "application/json" } });
  return new Response(obj.body, { headers: { "Content-Type": row.type ?? "image/jpeg", "Cache-Control": "private, max-age=300", "X-Content-Type-Options": "nosniff" } });
}

projectRoutes.get("/projects/:id/photo", (c) => sendPhoto(c, { id: c.req.param("id"), userId: c.get("user").id }));
