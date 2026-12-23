import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { app } from "../index";
import type { Bindings } from "../env";
import { createTestEnv } from "../../test/db";
import { automationMayCall, teacherMayCall } from "../middleware/auth";

let env: Bindings;
let dispose: () => Promise<void>;
beforeAll(async () => { ({ env, dispose } = await createTestEnv()); });
afterAll(async () => dispose());

const call = (path: string, o: { method?: string; body?: unknown; cookie?: string; ip?: string } = {}) =>
  app.request(path, {
    method: o.method ?? (o.body !== undefined ? "POST" : "GET"),
    headers: { ...(o.body !== undefined ? { "Content-Type": "application/json" } : {}), ...(o.cookie ? { Cookie: o.cookie } : {}), ...(o.ip ? { "CF-Connecting-IP": o.ip } : {}) },
    body: o.body !== undefined ? JSON.stringify(o.body) : undefined,
  }, env);
const json = async <T,>(r: Response | Promise<Response>) => (await (await r).json()) as T;
const cookieOf = (r: Response) => (r.headers.get("set-cookie") ?? "").split(";")[0]!;

type Creds = { credentials: { id: string; username: string; password: string } };
const child = async (name: string, password: string) => (await json<Creds>(call("/api/admin/students", { body: { displayName: name, password } }))).credentials;
const adult = async (name: string, username: string) => (await json<Creds>(call("/api/admin/adults", { body: { displayName: name, username } }))).credentials;
const signIn = async (path: string, username: string, password: string) => {
  const r = await call(path, { body: { username, password } });
  return { status: r.status, cookie: cookieOf(r), header: r.headers.get("set-cookie") ?? "" };
};

describe("the adult portal is separate from the children's LMS", () => {
  it("keeps accounts, cookies and sessions apart, even with the same username", async () => {
    const kid = await child("Sam", "kid-pass-1");
    const grown = await adult("Sam Senior", "sam");
    const kidIn = await signIn("/api/login", "sam", "kid-pass-1");
    const adultIn = await signIn("/api/adult/login", "sam", grown.password);
    expect([kidIn.status, adultIn.status]).toEqual([200, 200]);
    expect(adultIn.header).toMatch(/^lms_adult_session=.*Path=\/api\/adult/i);

    // Neither password opens the other portal.
    expect((await signIn("/api/adult/login", "sam", "kid-pass-1")).status).toBe(401);
    expect((await signIn("/api/login", "sam", grown.password)).status).toBe(401);

    // Neither cookie is accepted by the other side, and nor is a session id moved into the other cookie's name.
    expect(await json(call("/api/me", { cookie: adultIn.cookie }))).toEqual({ user: null });
    expect(await json(call("/api/adult/me", { cookie: kidIn.cookie }))).toEqual({ user: null });
    expect(await json(call("/api/me", { cookie: adultIn.cookie.replace("lms_adult_session", "lms_session") }))).toEqual({ user: null });
    expect(await json(call("/api/adult/me", { cookie: kidIn.cookie.replace("lms_session", "lms_adult_session") }))).toEqual({ user: null });
    for (const p of ["/dashboard", "/courses", "/courses/arabic", "/review", "/notebook", "/manage/courses"]) expect((await call(`/api/adult${p}`, { cookie: kidIn.cookie })).status).toBe(401);
    expect((await call("/api/home", { cookie: adultIn.cookie })).status).toBe(401);

    // The parent's list of children does not contain adults.
    const list = await json<{ students: { id: string }[] }>(call("/api/admin/students"));
    expect(list.students.map((s) => s.id)).toEqual([kid.id]);
  });

  it("does not lock a child out when an adult mistypes a password from the same address", async () => {
    await child("Lina", "kid-pass-2");
    for (let i = 0; i < 10; i++) await call("/api/adult/login", { body: { username: "lina", password: "bad" }, ip: "7.7.7.7" });
    expect((await call("/api/adult/login", { body: { username: "lina", password: "bad" }, ip: "7.7.7.7" })).status).toBe(429);
    expect((await call("/api/login", { body: { username: "lina", password: "kid-pass-2" }, ip: "7.7.7.7" })).status).toBe(200);
  });

  it("has no foreign key between adult and children's tables", async () => {
    const { results } = await env.DB.prepare("SELECT name, sql FROM sqlite_master WHERE type = 'table' AND sql IS NOT NULL").all<{ name: string; sql: string }>();
    expect(results.filter((t) => t.name.startsWith("adult_")).length).toBe(11);
    for (const t of results) for (const [, ref] of t.sql.matchAll(/REFERENCES\s+"?(\w+)/gi)) expect(ref!.startsWith("adult_"), `${t.name} -> ${ref}`).toBe(t.name.startsWith("adult_"));
  });

  it("never names a children's table in adult code", () => {
    const dir = fileURLToPath(new URL("./", import.meta.url).href);
    for (const f of readdirSync(dir).filter((x) => x.endsWith(".ts") && !x.endsWith(".test.ts") && x !== "builtin.ts"))
      for (const [, table] of readFileSync(dir + f, "utf8").matchAll(/\b(?:FROM|INTO|UPDATE|JOIN)\s+([a-z_]+)/g)) expect(table, f).toMatch(/^adult_/);
  });

  it("keeps account management for the parent only", () => {
    expect(teacherMayCall("GET", "/api/admin/adults")).toBe(false);
    expect(automationMayCall("GET", "/api/admin/adults")).toBe(false);
    expect(automationMayCall("POST", "/api/admin/adults")).toBe(false);
  });
});

describe("two adults", () => {
  it("have independent progress, notes, bookmarks, reviews, streaks and settings", async () => {
    const h = await adult("Husband", "husband"), w = await adult("Wife", "wife");
    const hc = (await signIn("/api/adult/login", "husband", h.password)).cookie;
    const wc = (await signIn("/api/adult/login", "wife", w.password)).cookie;
    const first = (await json<{ stages: { lessons: { id: string }[] }[] }>(call("/api/adult/courses/arabic", { cookie: hc }))).stages[0]!.lessons[0]!.id;
    const base = `/api/adult/courses/arabic/lessons/${first}`;
    await call(`${base}/quiz`, { body: { answers: {} }, cookie: hc });
    await call(`${base}/note`, { method: "PUT", body: { body: "mine" }, cookie: hc });
    await call(`${base}/bookmark`, { method: "PUT", body: { on: true }, cookie: hc });
    await call("/api/adult/me/settings", { method: "PATCH", body: { theme: "dark" }, cookie: hc });

    type Dash = { streak: number; due: number; answered: number; bookmarks: unknown[]; missed: unknown[] };
    const hd = await json<Dash>(call("/api/adult/dashboard", { cookie: hc })), wd = await json<Dash>(call("/api/adult/dashboard", { cookie: wc }));
    expect(hd.streak).toBe(1);
    expect(hd.due).toBeGreaterThan(0);
    expect(hd.bookmarks).toHaveLength(1);
    expect(wd).toMatchObject({ streak: 0, due: 0, answered: 0, bookmarks: [], missed: [] });
    expect(await json(call(base, { cookie: wc }))).toMatchObject({ note: "", bookmarked: false, status: null });
    expect((await json<{ user: { settings: { theme: string } } }>(call("/api/adult/me", { cookie: wc }))).user.settings.theme).toBe("system");

    // A reset password signs that adult out everywhere and leaves the other alone. Deleting one keeps the other.
    await call(`/api/admin/adults/${h.id}/reset-password`, { method: "POST" });
    expect(await json(call("/api/adult/me", { cookie: hc }))).toEqual({ user: null });
    expect((await call(`/api/admin/adults/${h.id}`, { method: "DELETE" })).status).toBe(200);
    expect((await json<{ user: { username: string } }>(call("/api/adult/me", { cookie: wc }))).user.username).toBe("wife");
  });
});
