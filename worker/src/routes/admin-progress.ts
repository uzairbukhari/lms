import { sendPhoto } from "./projects";
import { Hono } from "hono";
import type { AppEnv } from "../env";
import { digestConfigured, sendDigest } from "../lib/digestEmail";
import { todayFor } from "../lib/today";
import { masteryMap, weeklyDigest } from "../lib/digest";

/** The parent's progress picture: alerts per child, the mastery heatmap and the weekly email. Mounted under /api/admin. */
export const adminProgressRoutes = new Hono<AppEnv>();

adminProgressRoutes.get("/digest", async (c) => c.json({ ...(await weeklyDigest(c.env.DB, new Date().toISOString())), email: { configured: digestConfigured(c.env) } }));
adminProgressRoutes.get("/mastery-map", async (c) => c.json(await masteryMap(c.env.DB, new Date().toISOString())));
adminProgressRoutes.post("/digest/send", async (c) => {
  const now = new Date();
  const { students } = await weeklyDigest(c.env.DB, now.toISOString());
  return c.json(await sendDigest(c.env, students, now));
});
adminProgressRoutes.get("/today", async (c) => c.json(await todayFor(c.env.DB, new Date(), c.env.TIMEZONE ?? "UTC")));

// Projects the children have made, newest first, with a link to each photo.
adminProgressRoutes.get("/projects", async (c) => {
  const { results } = await c.env.DB.prepare("SELECT p.id, p.title, p.made, p.learnt, p.photo_key IS NOT NULL AS hasPhoto, p.created_at AS createdAt, u.display_name AS name FROM projects p JOIN users u ON u.id = p.user_id ORDER BY p.created_at DESC LIMIT 200").all();
  return c.json({ projects: results.map((r) => ({ ...r, hasPhoto: r.hasPhoto === 1 })) });
});
adminProgressRoutes.get("/projects/:id/photo", (c) => sendPhoto(c, { id: c.req.param("id") }));
