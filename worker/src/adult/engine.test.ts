import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { app } from "../index";
import type { Bindings } from "../env";
import { createTestEnv } from "../../test/db";
import { streakFrom } from "./study";

let env: Bindings;
let dispose: () => Promise<void>;
let cookie = "";
const call = (path: string, body?: unknown, method = body === undefined ? "GET" : "POST", ck = cookie) =>
  app.request(path, { method, headers: { "Content-Type": "application/json", Cookie: ck }, body: body === undefined ? undefined : JSON.stringify(body) }, env);
const json = async <T,>(r: Response | Promise<Response>) => (await (await r).json()) as T;
const account = async (username: string, canManage: boolean) => {
  const { credentials } = await json<{ credentials: { password: string } }>(call("/api/admin/adults", { displayName: username, username, canManage }));
  const r = await call("/api/adult/login", { username, password: credentials.password });
  return r.headers.get("set-cookie")!.split(";")[0]!;
};

const lesson = (title: string, kind = "lesson") => `---\ntitle: ${title}\nkind: ${kind}\n---\n\nText.\n\n:::words\nبَيْتٌ | house ${title}\n:::\n\n@quiz\n? single: One?\n- [x] yes :: Right because.\n- [ ] no :: Wrong because.\n? type: Two?\n= house\n> It is a house.\n? order: Three?\n= a | b | c\n> Alphabetical.\n`;
const bundle = {
  manifest: { slug: "demo", title: "Demo course", description: "For tests", language: "ar", gating: "sequential", stages: [{ id: "one", title: "One", lessons: ["l1", "check1"] }, { id: "two", title: "Two", lessons: ["l2"] }] },
  files: { l1: lesson("First"), check1: lesson("Check", "checkpoint"), l2: lesson("Second") },
};
const right = { q1: "yes", q2: "House", q3: ["a", "b", "c"] };

beforeAll(async () => { ({ env, dispose } = await createTestEnv()); cookie = await account("author", true); });
afterAll(async () => dispose());

describe("adding a course", () => {
  it("rejects a broken course with line numbers and saves nothing", async () => {
    const r = await call("/api/adult/manage/courses", { ...bundle, files: { ...bundle.files, l1: "---\ntitle: x\n---\n{{بيت}}\n@quiz\n? single: x\n- [ ] a\n- [ ] b" } });
    expect(r.status).toBe(422);
    expect((await json<{ problems: { file: string; line: number }[] }>(r)).problems[0]).toMatchObject({ file: "l1.md", line: 4 });
    expect((await call("/api/adult/courses/demo")).status).toBe(404);
  });
  it("saves a draft, publishes it, then exports the same files", async () => {
    expect((await call("/api/adult/manage/courses", bundle)).status).toBe(201);
    expect((await call("/api/adult/courses/demo")).status).toBe(404);
    expect((await call("/api/adult/manage/courses/demo/publish", {})).status).toBe(200);
    expect((await call("/api/adult/courses/demo")).status).toBe(200);
    expect(await json(call("/api/adult/manage/courses/demo"))).toMatchObject({ ...bundle, source: "custom" });
  });
  it("is closed to an account without the permission", async () => {
    const other = await account("reader", false);
    expect((await call("/api/adult/manage/courses", undefined, "GET", other)).status).toBe(403);
    expect((await call("/api/adult/courses/demo", undefined, "GET", other)).status).toBe(200);
  });
  it("edits a built-in course as an override and can go back", async () => {
    const original = await json<{ files: Record<string, string> }>(call("/api/adult/manage/courses/arabic"));
    const id = Object.keys(original.files)[0]!;
    const changed = original.files[id]!.replace(/^title: .*$/m, "title: Edited title");
    expect((await call(`/api/adult/manage/courses/arabic/lessons/${id}`, { body: changed }, "PUT")).status).toBe(200);
    const title = async () => (await json<{ stages: { lessons: { title: string }[] }[] }>(call("/api/adult/courses/arabic"))).stages[0]!.lessons[0]!.title;
    expect(await title()).toBe("Edited title");
    expect((await call("/api/adult/manage/courses/arabic", undefined, "DELETE")).status).toBe(200);
    expect(await title()).not.toBe("Edited title");
  });
});

describe("studying", () => {
  const L = "/api/adult/courses/demo/lessons";
  it("locks later stages on the server but never a checkpoint", async () => {
    expect((await call(`${L}/l2`)).status).toBe(403);
    expect((await call(`${L}/check1`)).status).toBe(200);
  });
  it("sends no answers with the lesson, and explains after a check", async () => {
    const text = await (await call(`${L}/l1`)).text();
    expect(text).not.toMatch(/because|"correct"|It is a house/);
    expect(await json(call(`${L}/l1/check`, { id: "q1", answer: "no" }))).toMatchObject({ correct: false, options: [{ correct: true, why: "Right because." }, { why: "Wrong because." }] });
  });
  it("keeps scores, queues flashcards, and retries only missed questions", async () => {
    expect(await json(call(`${L}/l1/quiz`, { answers: { q1: "yes" } }))).toMatchObject({ correct: 1, total: 3, percent: 33, passed: false });
    expect(await json(call(`${L}/l1`))).toMatchObject({ missed: ["q2", "q3"], best: 33, status: "started" });
    expect(await json(call(`${L}/l1/quiz`, { mode: "missed", answers: right }))).toMatchObject({ correct: 2, total: 2, passed: false });
    expect((await call(`${L}/l1/quiz`, { mode: "missed", answers: right })).status).toBe(409);
    expect(await json(call(`${L}/l1/quiz`, { answers: right }))).toMatchObject({ percent: 100, passed: true });
    expect(await json(call(`${L}/l1`))).toMatchObject({ missed: [], best: 100, status: "done" });
    const review = await json<{ cards: { key: string; front: string }[]; due: number }>(call("/api/adult/review?course=demo"));
    expect(review.due).toBe(1);
    expect(await json(call("/api/adult/review", { course: "demo", key: review.cards[0]!.key, rating: "good" }))).toMatchObject({ intervalDays: 1 });
    expect((await json<{ due: number }>(call("/api/adult/review?course=demo"))).due).toBe(0);
  });
  it("opens the next stage when the checkpoint is passed", async () => {
    await call(`${L}/check1/quiz`, { answers: right });
    expect((await call(`${L}/l2`)).status).toBe(200);
  });
  it("opens everything when the learner asks for it", async () => {
    const other = await account("explorer", false);
    expect((await call(`${L}/l2`, undefined, "GET", other)).status).toBe(403);
    await call("/api/adult/me/settings", { unlockAll: true }, "PATCH", other);
    expect((await call(`${L}/l2`, undefined, "GET", other)).status).toBe(200);
  });
  it("sends someone who tests out of a stage on to the next one", async () => {
    const other = await account("skipper", false);
    const next = async () => (await json<{ next: { id: string } }>(call("/api/adult/courses/demo", undefined, "GET", other))).next.id;
    expect(await next()).toBe("l1");
    await call(`${L}/l1/open`, {}, "POST", other);
    await call(`${L}/check1/quiz`, { answers: right }, "POST", other);
    expect(await next()).toBe("l2");
  });
  it("counts a streak across days", () => {
    expect(streakFrom(["2026-12-20", "2026-12-21", "2026-12-22"], "2026-12-22")).toBe(3);
    expect(streakFrom(["2026-12-20", "2026-12-21"], "2026-12-22")).toBe(2);
    expect(streakFrom(["2026-12-19"], "2026-12-22")).toBe(0);
  });
});
