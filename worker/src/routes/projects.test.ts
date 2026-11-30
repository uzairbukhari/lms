import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { app } from "../index";
import type { Bindings } from "../env";
import { createTestEnv } from "../../test/db";

let env: Bindings;
let dispose: () => Promise<void>;
beforeAll(async () => { ({ env, dispose } = await createTestEnv()); });
afterAll(async () => dispose());

const call = (path: string, o: { method?: string; body?: BodyInit | object; cookie?: string; type?: string } = {}) => {
  const raw = o.body instanceof Uint8Array || typeof o.body === "string";
  return app.request(path, {
    method: o.method ?? (o.body !== undefined ? "POST" : "GET"),
    headers: { ...(o.cookie ? { Cookie: o.cookie } : {}), ...(o.body !== undefined ? { "Content-Type": o.type ?? "application/json" } : {}) },
    body: o.body === undefined ? undefined : raw ? (o.body as BodyInit) : JSON.stringify(o.body),
  }, env);
};
const json = async <T = Record<string, any>>(r: Response) => (await r.json()) as T;

describe("project studio", () => {
  it("keeps a child's projects and photos private to her and visible to the admin", async () => {
    const creds = (await json<{ credentials: { username: string; password: string } }>(await call("/api/admin/students", { body: { displayName: "Pia" } }))).credentials;
    const cookie = ((await call("/api/login", { body: creds })).headers.get("set-cookie") ?? "").split(";")[0] ?? "";
    const made = await json<{ id: string }>(await call("/api/projects", { body: { title: "My bridge", made: "Lollipop sticks", learnt: "Triangles are strong" }, cookie }));
    expect((await call("/api/projects", { body: { title: "" }, cookie })).status).toBe(400);
    expect((await call(`/api/projects/${made.id}/photo`, { method: "PUT", body: new Uint8Array(10), type: "text/plain", cookie })).status).toBe(400);
    expect((await call(`/api/projects/${made.id}/photo`, { method: "PUT", body: new Uint8Array(2000), type: "image/png", cookie })).status).toBe(200);
    const list = await json<{ projects: { title: string; hasPhoto: boolean }[] }>(await call("/api/projects", { cookie }));
    expect(list.projects).toMatchObject([{ title: "My bridge", hasPhoto: true }]);
    expect((await call(`/api/projects/${made.id}/photo`, { cookie })).status).toBe(200);
    expect((await call("/api/projects")).status).toBe(401);
    const admin = await json<{ projects: { name: string }[] }>(await call("/api/admin/projects"));
    expect(admin.projects[0]?.name).toBe("Pia");
    expect((await call(`/api/admin/projects/${made.id}/photo`)).status).toBe(200);
    expect((await call(`/api/projects/${made.id}`, { method: "DELETE", cookie })).status).toBe(200);
  });
});
