// Adult sign-in. Nothing here is shared with the children's sign-in except the password hashing: a different account
// table, cookie, cookie path, session prefix and rate-limit counters.
import { Hono, type Context, type MiddlewareHandler } from "hono";
import { deleteCookie, getCookie, setCookie } from "hono/cookie";
import { z } from "zod";
import { changePasswordSchema, loginSchema } from "@lms/schema";
import type { AppEnv } from "../env";
import { fail, parseBody } from "../lib/http";
import { burnPasswordCheck, hashPassword, verifyPassword } from "../lib/password";
import { isRateLimited, recordFailure } from "../lib/session";

export const ADULT_COOKIE = "lms_adult_session";
const COOKIE_PATH = "/api/adult";
const TTL = 30 * 24 * 60 * 60;
const key = (id: string) => `asess:${id}`;

export type AdultUser = { id: string; username: string; displayName: string; canManage: boolean; settings: Settings };
export type AdultEnv = { Bindings: AppEnv["Bindings"]; Variables: { adult: AdultUser } };

export const settingsSchema = z.object({
  theme: z.enum(["light", "sepia", "dark", "system"]).default("system"),
  textSize: z.number().int().min(14).max(24).default(17),
  arabicSize: z.number().int().min(22).max(48).default(30),
  harakat: z.boolean().default(true),
  translit: z.boolean().default(true),
  unlockAll: z.boolean().default(false),
  fullText: z.boolean().default(false),
  /** The course the portal is showing, and the minutes of study to aim for each day. */
  course: z.string().max(60).default("arabic"),
  goal: z.number().int().min(5).max(120).default(15),
});
export type Settings = z.infer<typeof settingsSchema>;

export function parseSettings(json: string): Settings {
  try {
    const r = settingsSchema.safeParse(JSON.parse(json));
    if (r.success) return r.data;
  } catch {
    // fall through to the defaults
  }
  return settingsSchema.parse({});
}

type Row = { id: string; username: string; display_name: string; password_hash: string; can_manage: number; is_active: number; settings_json: string };

const toUser = (r: Row): AdultUser => ({ id: r.id, username: r.username, displayName: r.display_name, canManage: r.can_manage === 1, settings: parseSettings(r.settings_json) });

/** Sessions remember a fingerprint of the password, so resetting it signs every device out. */
const fingerprint = (r: Row) => r.password_hash.slice(-16);

async function startSession(c: Context<AdultEnv>, row: Row) {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  const id = btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  await c.env.SESSIONS.put(key(id), JSON.stringify({ userId: row.id, fp: fingerprint(row) }), { expirationTtl: TTL });
  setCookie(c, ADULT_COOKIE, id, { httpOnly: true, secure: new URL(c.req.url).protocol === "https:", sameSite: "Strict", path: COOKIE_PATH, maxAge: TTL });
}

async function currentUser(c: Context<AdultEnv>): Promise<Row | null> {
  const id = getCookie(c, ADULT_COOKIE);
  if (!id) return null;
  const raw = await c.env.SESSIONS.get(key(id));
  if (!raw) return null;
  const session = JSON.parse(raw) as { userId: string; fp: string };
  const row = await c.env.DB.prepare("SELECT * FROM adult_users WHERE id = ?").bind(session.userId).first<Row>();
  return row && row.is_active === 1 && fingerprint(row) === session.fp ? row : null;
}

export const requireAdult: MiddlewareHandler<AdultEnv> = async (c, next) => {
  const row = await currentUser(c);
  if (!row) return fail(c, 401, "not_signed_in");
  c.set("adult", toUser(row));
  await next();
};

export const adultAuthRoutes = new Hono<AdultEnv>();

adultAuthRoutes.post("/login", async (c) => {
  const { username, password } = await parseBody(c, loginSchema);
  const ip = c.req.header("CF-Connecting-IP") ?? "unknown";
  const keys = [`arl:user:${username}`, `arl:ip:${ip}`];
  if (await isRateLimited(c.env.SESSIONS, keys)) return fail(c, 429, "too_many_attempts", "Too many tries. Please wait a few minutes and try again.");
  const row = await c.env.DB.prepare("SELECT * FROM adult_users WHERE username = ?").bind(username).first<Row>();
  const ok = row && row.is_active === 1 ? await verifyPassword(password, row.password_hash) : (await burnPasswordCheck(password), false);
  if (!ok || !row) {
    await recordFailure(c.env.SESSIONS, keys);
    return fail(c, 401, "bad_login", "That username or password is not right.");
  }
  await c.env.SESSIONS.delete(keys[0]!);
  await startSession(c, row);
  return c.json({ user: toUser(row) });
});

adultAuthRoutes.post("/logout", async (c) => {
  const id = getCookie(c, ADULT_COOKIE);
  if (id) await c.env.SESSIONS.delete(key(id));
  deleteCookie(c, ADULT_COOKIE, { path: COOKIE_PATH });
  return c.json({ ok: true });
});

adultAuthRoutes.get("/me", async (c) => {
  const row = await currentUser(c);
  return c.json({ user: row ? toUser(row) : null });
});

adultAuthRoutes.patch("/me/settings", requireAdult, async (c) => {
  const patch = await parseBody(c, settingsSchema.partial());
  const user = c.get("adult");
  // .partial() keeps the defaults, so only take the keys that were actually sent.
  const sent = (await c.req.json()) as Record<string, unknown>;
  const settings = { ...user.settings, ...Object.fromEntries(Object.entries(patch).filter(([k]) => k in sent)) };
  await c.env.DB.prepare("UPDATE adult_users SET settings_json = ? WHERE id = ?").bind(JSON.stringify(settings), user.id).run();
  return c.json({ user: { ...user, settings } });
});

adultAuthRoutes.post("/me/password", requireAdult, async (c) => {
  const { currentPassword, newPassword } = await parseBody(c, changePasswordSchema);
  const row = (await currentUser(c))!;
  if (!(await verifyPassword(currentPassword, row.password_hash))) return fail(c, 400, "wrong_password", "That is not your current password.");
  const password_hash = await hashPassword(newPassword);
  await c.env.DB.prepare("UPDATE adult_users SET password_hash = ? WHERE id = ?").bind(password_hash, row.id).run();
  await startSession(c, { ...row, password_hash });
  return c.json({ ok: true });
});
