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
});
