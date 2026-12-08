import { Hono } from "hono";
import { z } from "zod";
import type { AppEnv } from "../env";
import { fail, parseBody } from "../lib/http";
import { dismissItem, buildInbox } from "../lib/inbox";
import { NOTIFY_KINDS, notify, prefsFor, pushToAll, quietHoursOn, setQuietHours, vapidKeys } from "../lib/notify";
import { b64uEncode } from "../lib/webpush";
import { todayFor } from "../lib/today";

/** Routes for the LA Admin app (docs/ANDROID_ADMIN_APP_PLAN.md): push, notification choices, the Needs-you inbox, widget tokens, devices. Mounted under /api/admin. Super admin only. */
export const adminAppRoutes = new Hono<AppEnv>();

// --- Web Push ----------------------------------------------------------------------------------------

adminAppRoutes.get("/push/key", async (c) => c.json({ publicKey: (await vapidKeys(c.env)).publicKey }));

const subscribeSchema = z.object({
  endpoint: z.string().url().max(1000).refine((u) => u.startsWith("https://"), "https only"),
  keys: z.object({ p256dh: z.string().min(40).max(200), auth: z.string().min(10).max(100) }),
  label: z.string().trim().max(80).optional(),
});

adminAppRoutes.post("/push/subscribe", async (c) => {
  const b = await parseBody(c, subscribeSchema);
  await c.env.DB.prepare(
    `INSERT INTO push_subscriptions (id, endpoint, p256dh, auth, label) VALUES (?, ?, ?, ?, ?)
     ON CONFLICT(endpoint) DO UPDATE SET p256dh = excluded.p256dh, auth = excluded.auth, label = excluded.label, fail_count = 0`,
  ).bind(crypto.randomUUID(), b.endpoint, b.keys.p256dh, b.keys.auth, b.label ?? "").run();
  return c.json({ ok: true }, 201);
});

adminAppRoutes.post("/push/unsubscribe", async (c) => {
  const b = await parseBody(c, z.object({ endpoint: z.string().max(1000) }));
  await c.env.DB.prepare("DELETE FROM push_subscriptions WHERE endpoint = ?").bind(b.endpoint).run();
  return c.json({ ok: true });
});

adminAppRoutes.get("/push/devices", async (c) => {
  const { results } = await c.env.DB.prepare("SELECT id, label, created_at AS createdAt, last_ok_at AS lastOkAt FROM push_subscriptions ORDER BY created_at DESC").all();
  return c.json({ devices: results });
});

adminAppRoutes.delete("/push/devices/:id", async (c) => {
  await c.env.DB.prepare("DELETE FROM push_subscriptions WHERE id = ?").bind(c.req.param("id")).run();
  return c.json({ ok: true });
});

adminAppRoutes.post("/push/test", async (c) => {
  const sent = await pushToAll(c.env, { title: "LA Admin", body: "Notifications are working.", url: "/admin/today", tag: "test", kind: "test", actions: [] });
  return sent > 0 ? c.json({ sent }) : fail(c, 409, "no_devices", "No device accepted the test. Turn notifications on from this phone first.");
});

// --- Notification choices ------------------------------------------------------------------------------

adminAppRoutes.get("/notify/prefs", async (c) => {
  const prefs = await prefsFor(c.env.DB);
  return c.json({ kinds: NOTIFY_KINDS.map((k) => ({ ...k, mode: prefs[k.kind] })), quietHours: await quietHoursOn(c.env.DB), quiet: "21:00 to 07:00", digestAt: "17:00" });
});

adminAppRoutes.put("/notify/prefs", async (c) => {
  const b = await parseBody(c, z.object({ modes: z.record(z.string(), z.enum(["off", "instant", "digest"])).optional(), quietHours: z.boolean().optional() }));
  const known = new Set<string>(NOTIFY_KINDS.map((k) => k.kind));
  for (const [kind, mode] of Object.entries(b.modes ?? {})) {
    if (!known.has(kind)) continue;
    await c.env.DB.prepare("INSERT INTO notify_prefs (kind, mode) VALUES (?, ?) ON CONFLICT(kind) DO UPDATE SET mode = excluded.mode").bind(kind, mode).run();
  }
  if (b.quietHours !== undefined) await setQuietHours(c.env.DB, b.quietHours);
  return c.json({ ok: true });
});

// --- Today and the Needs-you inbox ---------------------------------------------------------------------

adminAppRoutes.get("/inbox", async (c) => {
  const items = await buildInbox(c.env);
  return c.json({ items, generatedAt: new Date().toISOString() });
});

adminAppRoutes.post("/inbox/dismiss", async (c) => {
  const b = await parseBody(c, z.object({ key: z.string().min(1).max(200), snoozeDays: z.number().int().min(1).max(30).optional() }));
  await dismissItem(c.env.DB, b.key, b.snoozeDays ?? null);
  return c.json({ ok: true });
});

/** The Today tab in one call: each child's minutes and the inbox. */
adminAppRoutes.get("/today-home", async (c) => {
  const [today, items] = await Promise.all([todayFor(c.env.DB, new Date(), c.env.TIMEZONE ?? "UTC"), buildInbox(c.env)]);
  return c.json({ ...today, inbox: items });
});

// --- Widget tokens -------------------------------------------------------------------------------------

export async function sha256Hex(text: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

adminAppRoutes.get("/widget/tokens", async (c) => {
  const { results } = await c.env.DB.prepare("SELECT id, label, created_at AS createdAt, last_used AS lastUsed FROM widget_tokens WHERE revoked_at IS NULL ORDER BY created_at DESC").all();
  return c.json({ tokens: results });
});

/** Makes a token. It is shown once: only its hash is stored. */
adminAppRoutes.post("/widget/tokens", async (c) => {
  const b = await parseBody(c, z.object({ label: z.string().trim().max(60).default("Android widget") }));
  const token = `lmsw_${b64uEncode(crypto.getRandomValues(new Uint8Array(32)))}`;
  const id = crypto.randomUUID();
  await c.env.DB.prepare("INSERT INTO widget_tokens (id, token_hash, label) VALUES (?, ?, ?)").bind(id, await sha256Hex(token), b.label).run();
  return c.json({ id, token }, 201);
});

adminAppRoutes.delete("/widget/tokens/:id", async (c) => {
  await c.env.DB.prepare("UPDATE widget_tokens SET revoked_at = datetime('now') WHERE id = ?").bind(c.req.param("id")).run();
  return c.json({ ok: true });
});

// --- Devices -------------------------------------------------------------------------------------------

adminAppRoutes.get("/devices", async (c) => {
  const [desktops, phones, tokens] = await Promise.all([
    c.env.DB.prepare("SELECT device_id AS id, version, target, first_seen AS firstSeen, last_seen AS lastSeen FROM desktop_installs ORDER BY last_seen DESC").all(),
    c.env.DB.prepare("SELECT id, label, created_at AS createdAt, last_ok_at AS lastOkAt FROM push_subscriptions ORDER BY created_at DESC").all(),
    c.env.DB.prepare("SELECT id, label, created_at AS createdAt, last_used AS lastUsed FROM widget_tokens WHERE revoked_at IS NULL ORDER BY created_at DESC").all(),
  ]);
  return c.json({ windows: desktops.results, notificationDevices: phones.results, widgets: tokens.results });
});

// --- The Android app itself -------------------------------------------------------------------------------

/** The newest published APK version, so the admin can offer an update (the app adds its own version to the address). */
adminAppRoutes.get("/android/latest", async (c) => {
  const obj = await c.env.ASSETS_BUCKET.get("android/latest.json");
  if (!obj) return c.json({ version: null });
  const meta = (await obj.json()) as { version: string; notes?: string; pub_date?: string };
  return c.json({ version: meta.version, notes: meta.notes ?? "", publishedAt: meta.pub_date ?? null });
});

/** Downloads the newest APK. Behind Cloudflare Access, so only you can fetch it. */
adminAppRoutes.get("/android/apk", async (c) => {
  const meta = await c.env.ASSETS_BUCKET.get("android/latest.json");
  if (!meta) return fail(c, 404, "no_apk", "No Android app has been published yet.");
  const { key, version } = (await meta.json()) as { key: string; version: string };
  const apk = await c.env.ASSETS_BUCKET.get(key);
  if (!apk) return fail(c, 404, "no_apk", "The APK file is missing.");
  return new Response(apk.body, { headers: { "Content-Type": "application/vnd.android.package-archive", "Content-Disposition": `attachment; filename="LA-Admin-${version}.apk"`, "Cache-Control": "no-store" } });
});
