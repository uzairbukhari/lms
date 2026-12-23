import { Hono } from "hono";
import { HTTPException } from "hono/http-exception";
import type { HealthResponse } from "@lms/schema";
import type { AppEnv, Bindings } from "./env";
import { runBackup } from "./lib/backup";
import { weeklyDigest } from "./lib/digest";
import { sendDigest } from "./lib/digestEmail";
import { adultRoutes } from "./adult";
import { adminRoutes } from "./routes/admin";
import { serveAsset } from "./lib/assets";
import { requireStudent } from "./middleware/auth";
import { aiRoutes } from "./routes/ai";
import { authRoutes } from "./routes/auth";
import { cardRoutes } from "./routes/cards";
import { desktopRoutes } from "./routes/desktop";
import { mapRoutes } from "./routes/map";
import { projectRoutes } from "./routes/projects";
import { quizRoutes } from "./routes/quiz";
import { rewardRoutes } from "./routes/rewards";
import { studentRoutes } from "./routes/student";
import { widgetRoutes } from "./routes/widget";
import { getSetting } from "./lib/settings";
import { checkAiThreshold, notify, flushPending } from "./lib/notify";

export type { Bindings } from "./env";

export const app = new Hono<AppEnv>();

app.get("/api/health", (c) => {
  const body: HealthResponse = { ok: true, service: "lms", time: new Date().toISOString() };
  return c.json(body);
});

app.route("/api", authRoutes);
app.route("/api", desktopRoutes);
app.get("/api/assets/:filename", requireStudent, (c) => serveAsset(c, c.req.param("filename")));
app.route("/api/admin", adminRoutes);
// The adults' portal has its own accounts, session and tables (ADULT_LMS_EXPANSION_PLAN.md). Mounted before the children's
// routers so none of their middleware runs on it.
app.route("/api/adult", adultRoutes);
app.route("/api", studentRoutes);
app.route("/api", quizRoutes);
app.route("/api", mapRoutes);
app.route("/api", aiRoutes);
app.route("/api", rewardRoutes);
app.route("/api", cardRoutes);
app.route("/api", projectRoutes);
app.route("/api", widgetRoutes);

/** Proves to Android that the LA Admin app owns this site, so it opens full screen with no browser bar. Not behind Access. */
app.get("/.well-known/assetlinks.json", async (c) => {
  // The fingerprint is a Worker variable, or the app_settings row "android_cert_sha256" (so it can be set without a deploy).
  const stored = c.env.ANDROID_CERT_SHA256 ?? (await getSetting(c.env.DB, "android_cert_sha256").catch(() => null)) ?? "";
  const fingerprints = stored.split(",").map((s) => s.trim().toUpperCase()).filter(Boolean);
  return c.json(
    fingerprints.length === 0 ? [] : [{ relation: ["delegate_permission/common.handle_all_urls"], target: { namespace: "android_app", package_name: ANDROID_PACKAGE, sha256_cert_fingerprints: fingerprints } }],
    200,
    { "Cache-Control": "public, max-age=300" },
  );
});

// Unknown API routes return JSON, never the SPA shell.
app.all("/api/*", (c) => c.json({ error: "not_found" }, 404));

app.onError((err, c) => {
  if (err instanceof HTTPException) return err.getResponse();
  console.error(err);
  return c.json({ error: "internal_error" }, 500);
});

export const ANDROID_PACKAGE = "trade.sipwise.laadmin";
const DIGEST_CRON = "0 6 * * SAT";
/** 17:00 in Pakistan: the after-school digest. 07:00 in Pakistan: quiet hours end. Every 30 minutes: the AI limit check. */
const AFTERNOON_CRON = "0 12 * * *";
const MORNING_CRON = "0 2 * * *";
const FREQUENT_CRON = "*/30 * * * *";

export default {
  fetch: app.fetch,
  // Weekly cron (see wrangler.jsonc): copy the database to R2.
  scheduled(event: ScheduledController, env: Bindings, ctx: ExecutionContext) {
    // Saturday 06:00 UTC (11:00 in Pakistan): the parent's weekly summary email. Any other trigger is the backup.
    if (event.cron === DIGEST_CRON) {
      const now = new Date();
      ctx.waitUntil(weeklyDigest(env.DB, now.toISOString()).then(async (d) => {
        await sendDigest(env, d.students, now);
        await notify(env, { kind: "weekly", title: "Your weekly summary is ready", body: "How each child did this week.", url: "/admin/progress", dedupeKey: now.toISOString().slice(0, 10) });
      }));
    } else if (event.cron === AFTERNOON_CRON || event.cron === MORNING_CRON) {
      ctx.waitUntil(flushPending(env));
    } else if (event.cron === FREQUENT_CRON) {
      ctx.waitUntil(checkAiThreshold(env));
    } else {
      ctx.waitUntil(runBackup(env).catch(async (err) => {
        console.error("backup failed", err);
        await notify(env, { kind: "backup", title: "The weekly backup failed", body: "Open Settings to make one by hand.", url: "/admin/settings", dedupeKey: new Date().toISOString().slice(0, 10) });
      }));
    }
  },
};
