import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { app } from "../index";
import type { Bindings } from "../env";
import { createTestEnv } from "../../test/db";

let env: Bindings;
let dispose: () => Promise<void>;
beforeAll(async () => { ({ env, dispose } = await createTestEnv()); });
afterAll(async () => dispose());

describe("parent progress routes", () => {
  it("returns the digest, the heatmap and reports email as not set up", async () => {
    await app.request("/api/admin/students", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ displayName: "Mia" }) }, env);
    const d = (await (await app.request("/api/admin/digest", {}, env)).json()) as any;
    expect(d.email.configured).toBe(false);
    expect(Array.isArray(d.students)).toBe(true);
    const m = (await (await app.request("/api/admin/mastery-map", {}, env)).json()) as any;
    expect(m.topics).toEqual([]);
    const s = (await (await app.request("/api/admin/digest/send", { method: "POST" }, env)).json()) as any;
    expect(s).toEqual({ sent: false, reason: "not_configured" });
  });

  it("only lists students who are assigned to a class", async () => {
    const id = "unassigned-1";
    await env.DB.prepare("INSERT INTO users (id, role, username, display_name, is_active) VALUES (?, 'student', 'unassigned1', 'Loose Leaf', 1)").bind(id).run();
    const names = async () => ((await (await app.request("/api/admin/digest", {}, env)).json()) as any).students.map((x: any) => x.name);
    expect(await names()).not.toContain("Loose Leaf");
    await env.DB.prepare("INSERT INTO classes (id, name) VALUES ('c-prog', 'Prog class')").run();
    await env.DB.prepare("INSERT INTO class_members (class_id, user_id) VALUES ('c-prog', ?)").bind(id).run();
    expect(await names()).toContain("Loose Leaf");
  });

  it("shows today's activity per student, only for students in a class", async () => {
    const t = (await (await app.request("/api/admin/today", {}, env)).json()) as any;
    const mine = t.students.find((x: any) => x.name === "Loose Leaf");
    expect(mine).toBeTruthy();
    expect(mine).toMatchObject({ partsToday: [], quizzesToday: [], rememberDone: false, nextLocked: null });
    expect(t.students.map((x: any) => x.name)).not.toContain("Mia");
  });
});

describe("rewrite queue", () => {
  it("lists nothing pending, and decide returns 404 for an unknown id", async () => {
    const list = await app.request("/api/admin/insights/rewrites", {}, env);
    expect(list.status).toBe(200);
    expect(((await list.json()) as { rewrites: unknown[] }).rewrites).toEqual([]);
    const res = await app.request("/api/admin/insights/rewrites/nope/decide", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ approve: true }) }, env);
    expect(res.status).toBe(404);
  });
});
