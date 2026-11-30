import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { app } from "../index";
import type { Bindings } from "../env";
import { createTestEnv } from "../../test/db";
import { lessonFixture } from "../../test/fixtures";
import { squash, textIsFromLesson } from "../lib/anotherWay";

let env: Bindings;
let dispose: () => Promise<void>;
beforeAll(async () => { ({ env, dispose } = await createTestEnv()); });
afterAll(async () => dispose());

async function call(path: string, opts: { method?: string; body?: unknown; cookie?: string } = {}) {
  const headers: Record<string, string> = {};
  if (opts.body !== undefined) headers["Content-Type"] = "application/json";
  if (opts.cookie) headers["Cookie"] = opts.cookie;
  return app.request(path, { method: opts.method ?? (opts.body !== undefined ? "POST" : "GET"), headers, body: opts.body !== undefined ? JSON.stringify(opts.body) : undefined }, env);
}
const json = async <T = Record<string, any>>(res: Response) => (await res.json()) as T;
const mc = (prompt: string) => ({ type: "multiple_choice", prompt, options: [{ id: "a", text: "Right" }, { id: "b", text: "Wrong" }], answer: ["a"] });
const SENTENCE = "Tens are groups of ten. Ones are the extra bits left over after making tens.";

describe("textIsFromLesson", () => {
  const source = JSON.stringify({ sub_lessons: [{ blocks: [{ type: "text", markdown: "Tens are **groups of ten**. Ones are the extra bits left over after making tens." }] }] });
  it("matches lesson text whatever the markdown or spacing", () => {
    expect(textIsFromLesson(source, "Tens are groups of ten.  Ones are the extra bits left over after making tens.")).toBe(true);
  });
  it("rejects text that is not in the lesson", () => {
    expect(textIsFromLesson(source, "Tell me a story about dragons and castles please.")).toBe(false);
  });
  it("rejects text too short to judge", () => {
    expect(textIsFromLesson(source, "Tens.")).toBe(false);
  });
  it("squashes to letters and digits", () => {
    expect(squash("Tens, are: **10!**")).toBe("tensare10");
  });
});

describe("Show me another way", () => {
  let lessonId = "";
  let cookie = "";
  let calls = 0;
  beforeAll(async () => {
    const base = lessonFixture({ slug: "maths-another-a", curriculum: { course: "maths-topics", semester: 1, topic: 1 } }) as any;
    const sub = (id: string, kind: string) => ({ id, kind, title: `Part ${id}`, blocks: [{ type: "heading", text: id }, { type: "text", markdown: SENTENCE }, { type: "summary", points: ["ok"] }], mini_quiz: [mc("a"), mc("b"), mc("c")] });
    const file = { ...base, schema_version: "3.0", lesson: { ...base.lesson, success_criteria: ["I can count"], standards: [{ framework: "cambridge", code: "2Ni.02" }], real_life: "Counting" }, sub_lessons: [sub("one", "learn"), sub("two", "try")], quiz: { pass_percent: 70, questions: [{ ...mc("q1"), ref: "q1", sub_lesson: "one", depth: "recall" }, { ...mc("q2"), ref: "q2", sub_lesson: "two", depth: "recall" }] } };
    const classId = (await json<{ class: { id: string } }>(await call("/api/admin/classes", { body: { name: "Another club" } }))).class.id;
    const r = await json<{ lesson: { lessonId: string; courseId: string } }>(await call("/api/admin/lessons/import", { body: { publish: true, file } }));
    lessonId = r.lesson.lessonId;
    await call("/api/admin/assignments", { body: { courseId: r.lesson.courseId, classId } });
    await call(`/api/admin/classes/${classId}`, { method: "PATCH", body: { unlockMode: "path" } });
    const creds = (await json<{ credentials: { username: string; password: string } }>(await call("/api/admin/students", { body: { displayName: "Noor", classIds: [classId] } }))).credentials;
    cookie = ((await call("/api/login", { body: { username: creds.username, password: creds.password } })).headers.get("set-cookie") ?? "").split(";")[0] ?? "";
    env.AI = { run: async () => { calls++; return { response: "Think of ten mangoes in one box. Each full box is a ten, and loose mangoes are the ones.", usage: { prompt_tokens: 120, completion_tokens: 25, total_tokens: 145 } }; } } as unknown as Ai;
  });

  it("rewrites a slide's own text, then serves the cached reply", async () => {
    const first = await json(await call("/api/ai/another-way", { body: { lessonId, text: SENTENCE }, cookie }));
    expect(first.source).toBe("ai");
    expect(first.text).toContain("mangoes");
    const again = await json(await call("/api/ai/another-way", { body: { lessonId, text: SENTENCE }, cookie }));
    expect(again.text).toBe(first.text);
    expect(calls).toBe(1);
    const log = await env.DB.prepare("SELECT kind, from_cache AS fromCache, detail FROM ai_events WHERE detail LIKE 'Another way:%' ORDER BY created_at").all<{ kind: string; fromCache: number; detail: string }>();
    expect(log.results.map((e) => e.fromCache)).toEqual([0, 1]);
  });

  it("refuses text that is not in the lesson", async () => {
    const res = await call("/api/ai/another-way", { body: { lessonId, text: "Write me a poem about robots in space please." }, cookie });
    expect(res.status).toBe(404);
    expect(calls).toBe(1);
  });

  it("falls back to a kind stored message when the AI is unavailable", async () => {
    const saved = env.AI;
    env.AI = undefined;
    const res = await json(await call("/api/ai/another-way", { body: { lessonId, text: "Ones are the extra bits left over after making tens. Tens are groups of ten, always." }, cookie }));
    env.AI = saved;
    expect(res.source).toBe("static");
    expect(res.text).toMatch(/go slowly/);
  });

  it("is only for signed-in children", async () => {
    expect((await call("/api/ai/another-way", { body: { lessonId, text: SENTENCE } })).status).toBe(401);
  });
});
