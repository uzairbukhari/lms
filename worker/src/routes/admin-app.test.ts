import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { app } from "../index";
import type { Bindings } from "../env";
import { createTestEnv } from "../../test/db";
import { activeMinutes } from "../lib/today";
import { b64uDecode, b64uEncode, encryptPayload, generateVapidKeys, vapidAuthorization } from "../lib/webpush";
import { flushPending, inQuietHours, notify } from "../lib/notify";

let env: Bindings;
let dispose: () => Promise<void>;
beforeAll(async () => { ({ env, dispose } = await createTestEnv()); });
afterAll(async () => dispose());

const call = (path: string, o: { method?: string; body?: object; headers?: Record<string, string> } = {}) =>
  app.request(path, { method: o.method ?? (o.body ? "POST" : "GET"), headers: { ...(o.body ? { "Content-Type": "application/json" } : {}), ...o.headers }, body: o.body ? JSON.stringify(o.body) : undefined }, env);
const json = async <T = Record<string, any>>(r: Response) => (await r.json()) as T;

describe("web push crypto", () => {
  it("encrypts so that the subscription's private key can read it (RFC 8291)", async () => {
    const ua = (await crypto.subtle.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, ["deriveBits"])) as CryptoKeyPair;
    const p256dh = b64uEncode((await crypto.subtle.exportKey("raw", ua.publicKey)) as ArrayBuffer);
    const auth = b64uEncode(crypto.getRandomValues(new Uint8Array(16)));
    const message = new TextEncoder().encode(JSON.stringify({ title: "Hello" }));
    const body = await encryptPayload(message, p256dh, auth);

    // Decrypt as the browser would.
    const salt = body.slice(0, 16);
    const idlen = body[20]!;
    const asPublic = body.slice(21, 21 + idlen);
    const cipher = body.slice(21 + idlen);
    const asKey = await crypto.subtle.importKey("raw", asPublic, { name: "ECDH", namedCurve: "P-256" }, false, []);
    const shared = new Uint8Array(await crypto.subtle.deriveBits({ name: "ECDH", public: asKey } as never, ua.privateKey, 256));
    const hkdf = async (s: Uint8Array, ikm: Uint8Array, info: Uint8Array, n: number) =>
      new Uint8Array(await crypto.subtle.deriveBits({ name: "HKDF", hash: "SHA-256", salt: s, info }, await crypto.subtle.importKey("raw", ikm, "HKDF", false, ["deriveBits"]), n * 8));
    const enc = new TextEncoder();
    const uaPublic = b64uDecode(p256dh);
    const info = new Uint8Array([...enc.encode("WebPush: info\0"), ...uaPublic, ...asPublic]);
    const ikm = await hkdf(b64uDecode(auth), shared, info, 32);
    const cek = await hkdf(salt, ikm, enc.encode("Content-Encoding: aes128gcm\0"), 16);
    const nonce = await hkdf(salt, ikm, enc.encode("Content-Encoding: nonce\0"), 12);
    const plain = new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: nonce }, await crypto.subtle.importKey("raw", cek, "AES-GCM", false, ["decrypt"]), cipher));
    expect(new TextDecoder().decode(plain.slice(0, -1))).toBe('{"title":"Hello"}');
    expect(plain.at(-1)).toBe(2);
  });

  it("signs a VAPID header that the public key verifies", async () => {
    const keys = await generateVapidKeys();
    const header = await vapidAuthorization(keys, "https://fcm.googleapis.com/fcm/send/abc", "mailto:a@b.c", 1_700_000_000);
    const m = /^vapid t=([^.]+\.[^.]+)\.([^,]+), k=(.+)$/.exec(header)!;
    expect(m[3]).toBe(keys.publicKey);
    const pub = await crypto.subtle.importKey("raw", b64uDecode(keys.publicKey), { name: "ECDSA", namedCurve: "P-256" }, false, ["verify"]);
    expect(await crypto.subtle.verify({ name: "ECDSA", hash: "SHA-256" }, pub, b64uDecode(m[2]!), new TextEncoder().encode(m[1]!))).toBe(true);
    const claims = JSON.parse(new TextDecoder().decode(b64uDecode(m[1]!.split(".")[1]!)));
    expect(claims.aud).toBe("https://fcm.googleapis.com");
  });
});

describe("minutes and quiet hours", () => {
  it("joins activity closer than ten minutes into one sitting", () => {
    expect(activeMinutes([])).toBe(0);
    expect(activeMinutes(["2026-12-07 10:00:00"])).toBe(2);
    expect(activeMinutes(["2026-12-07 10:00:00", "2026-12-07 10:08:00", "2026-12-07 10:16:00"])).toBe(18);
    expect(activeMinutes(["2026-12-07 10:00:00", "2026-12-07 10:30:00"])).toBe(4);
  });
  it("treats 21:00 to 07:00 as quiet", () => {
    expect([20, 21, 23, 0, 6, 7, 12].map(inQuietHours)).toEqual([false, true, true, true, true, false, false]);
  });
});

describe("notifications", () => {
  it("applies the admin's choices, dedupes, and holds digest and quiet-hour items", async () => {
    const noon = new Date("2026-12-07T08:00:00Z"); // 13:00 in Karachi
    const night = new Date("2026-12-07T18:00:00Z"); // 23:00 in Karachi
    const tz = { ...env, TIMEZONE: "Asia/Karachi" } as Bindings;
    expect(await notify(tz, { kind: "stuck", title: "A is stuck", body: "", url: "/admin/stuck", dedupeKey: "k1" }, noon)).toBe("sent");
    expect(await notify(tz, { kind: "stuck", title: "A is stuck", body: "", url: "/admin/stuck", dedupeKey: "k1" }, noon)).toBe("duplicate");
    expect(await notify(tz, { kind: "quiz", title: "A: Fractions 80%", body: "", url: "/admin/today" }, noon)).toBe("pending");
    expect(await notify(tz, { kind: "project", title: "A saved a project", body: "", url: "/admin/projects", dedupeKey: "p1" }, night)).toBe("pending");
    expect((await call("/api/admin/notify/prefs", { method: "PUT", body: { modes: { project: "off" } } })).status).toBe(200);
    expect(await notify(tz, { kind: "project", title: "B saved a project", body: "", url: "/admin/projects", dedupeKey: "p2" }, noon)).toBe("skipped");
    const prefs = await json<{ kinds: { kind: string; mode: string }[]; quietHours: boolean }>(await call("/api/admin/notify/prefs"));
    expect(prefs.kinds.find((k) => k.kind === "project")?.mode).toBe("off");
    expect(prefs.kinds.find((k) => k.kind === "quiz")?.mode).toBe("digest");
    expect(prefs.quietHours).toBe(true);
    expect(await flushPending(tz, night)).toBe(0); // still quiet
    expect(await flushPending(tz, noon)).toBe(2);
    expect(await flushPending(tz, noon)).toBe(0);
  });

  it("stores and removes a push subscription, and refuses a plain http endpoint", async () => {
    const key = await json<{ publicKey: string }>(await call("/api/admin/push/key"));
    expect(b64uDecode(key.publicKey).length).toBe(65);
    const keys = { p256dh: "B".repeat(87), auth: "a".repeat(22) };
    expect((await call("/api/admin/push/subscribe", { body: { endpoint: "http://x.test/1", keys } })).status).toBe(400);
    expect((await call("/api/admin/push/subscribe", { body: { endpoint: "https://push.example/1", keys, label: "Pixel" } })).status).toBe(201);
    expect((await json<{ devices: unknown[] }>(await call("/api/admin/push/devices"))).devices).toHaveLength(1);
    await call("/api/admin/push/unsubscribe", { body: { endpoint: "https://push.example/1" } });
    expect((await json<{ devices: unknown[] }>(await call("/api/admin/push/devices"))).devices).toHaveLength(0);
  });
});

describe("inbox, widget and app links", () => {
  it("lists what needs the parent and hides a dismissed card", async () => {
    await env.DB.prepare("INSERT INTO users (id, role, username, display_name) VALUES ('kid1', 'student', 'kid1', 'Zainab Bukhari')").run();
    await env.DB.prepare("INSERT INTO projects (id, user_id, title) VALUES ('pr1', 'kid1', 'Bridge')").run();
    const inbox = await json<{ items: { key: string; kind: string; title: string }[] }>(await call("/api/admin/inbox"));
    const project = inbox.items.find((i) => i.key === "project:pr1");
    expect(project?.title).toBe("Zainab saved a project");
    expect(inbox.items.some((i) => i.kind === "backup")).toBe(true);
    await call("/api/admin/inbox/dismiss", { body: { key: "project:pr1" } });
    await call("/api/admin/inbox/dismiss", { body: { key: "backup:none", snoozeDays: 3 } });
    const after = await json<{ items: { key: string }[] }>(await call("/api/admin/inbox"));
    expect(after.items.some((i) => i.key === "project:pr1" || i.key === "backup:none")).toBe(false);
  });

  it("gives the widget first names and counts only, and stops when the token is revoked", async () => {
    expect((await call("/api/widget/summary")).status).toBe(401);
    expect((await call("/api/widget/summary", { headers: { Authorization: "Bearer lmsw_nope" } })).status).toBe(401);
    const made = await json<{ id: string; token: string }>(await call("/api/admin/widget/tokens", { body: {} }));
    const ok = await call("/api/widget/summary", { headers: { Authorization: `Bearer ${made.token}` } });
    expect(ok.status).toBe(200);
    const body = await json<{ children: { name: string; goal: number }[]; stuck: number }>(ok);
    expect(JSON.stringify(body)).not.toContain("Bukhari");
    expect(body.stuck).toBe(0);
    await call(`/api/admin/widget/tokens/${made.id}`, { method: "DELETE" });
    expect((await call("/api/widget/summary", { headers: { Authorization: `Bearer ${made.token}` } })).status).toBe(401);
  });

  it("offers the newest APK only when one was published", async () => {
    expect((await call("/api/admin/android/apk")).status).toBe(404);
    expect(await json(await call("/api/admin/android/latest"))).toEqual({ version: null });
    await env.ASSETS_BUCKET.put("android/releases/1.0.0/LA-Admin.apk", new Uint8Array([80, 75, 3, 4]));
    await env.ASSETS_BUCKET.put("android/latest.json", JSON.stringify({ version: "1.0.0", key: "android/releases/1.0.0/LA-Admin.apk", notes: "First" }));
    expect((await json<{ version: string }>(await call("/api/admin/android/latest"))).version).toBe("1.0.0");
    const apk = await call("/api/admin/android/apk");
    expect(apk.status).toBe(200);
    expect(apk.headers.get("content-type")).toBe("application/vnd.android.package-archive");
    expect((await apk.arrayBuffer()).byteLength).toBe(4);
  });

  it("serves assetlinks.json from the configured fingerprint", async () => {
    expect(await json(await call("/.well-known/assetlinks.json"))).toEqual([]);
    const withKey = { ...env, ANDROID_CERT_SHA256: "aa:bb" } as Bindings;
    const r = await json<{ target: { package_name: string; sha256_cert_fingerprints: string[] } }[]>(await app.request("/.well-known/assetlinks.json", {}, withKey));
    expect(r[0]!.target).toEqual({ namespace: "android_app", package_name: "trade.sipwise.laadmin", sha256_cert_fingerprints: ["AA:BB"] });
  });
});
