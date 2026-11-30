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
