import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { app } from "../index";
import type { Bindings } from "../env";
import { createTestEnv } from "../../test/db";
import { lessonFixture } from "../../test/fixtures";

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

function topicFile(slug: string) {
  const base = lessonFixture({ slug, curriculum: { course: "maths-topics", semester: 1, topic: 1 } }) as any;
  const sub = (id: string, kind: string) => ({ id, kind, title: `Part ${id}`, blocks: [{ type: "heading", text: id }, { type: "summary", points: ["ok"] }], mini_quiz: [mc("a"), mc("b"), mc("c")] });
  const qs = (subId: string) => [1, 2, 3].map((n) => ({ ...mc(`${subId}-${n}`), ref: `${subId}${n}`, sub_lesson: subId, depth: "recall" }));
  return { ...base, schema_version: "3.0", lesson: { ...base.lesson, success_criteria: ["I can count on"], standards: [{ framework: "cambridge", code: "2Ni.02" }], real_life: "Counting coins" }, sub_lessons: [sub("one", "learn"), sub("two", "try")], quiz: { pass_percent: 70, questions: [...qs("one"), ...qs("two")] } };
}

describe("skill mastery and the Collection book", () => {
  let lessonId = "";
  let cookie = "";
  beforeAll(async () => {
    const classId = (await json<{ class: { id: string } }>(await call("/api/admin/classes", { body: { name: "Mastery club" } }))).class.id;
    const r = await json<{ lesson: { lessonId: string; courseId: string } }>(await call("/api/admin/lessons/import", { body: { publish: true, file: topicFile("maths-mastery-a") } }));
    lessonId = r.lesson.lessonId;
    await call("/api/admin/assignments", { body: { courseId: r.lesson.courseId, classId } });
    await call(`/api/admin/classes/${classId}`, { method: "PATCH", body: { unlockMode: "path" } });
    const creds = (await json<{ credentials: { username: string; password: string } }>(await call("/api/admin/students", { body: { displayName: "Mia", classIds: [classId] } }))).credentials;
    cookie = ((await call("/api/login", { body: { username: creds.username, password: creds.password } })).headers.get("set-cookie") ?? "").split(";")[0] ?? "";
    for (const sid of ["one", "two"]) await call(`/api/lessons/${lessonId}/parts/${sid}`, { method: "PUT", body: { viewed: true }, cookie });
  });

  /** One big quiz with every answer right, stamped `daysAgo` days ago so sessions have an order. */
  async function session(daysAgo: number) {
    const start = await json(await call(`/api/lessons/${lessonId}/quiz/start`, { method: "POST", body: {}, cookie }));
    const answers: Record<string, unknown> = {};
    for (const q of start.questions as { id: string }[]) answers[q.id] = ["a"];
    expect((await call(`/api/quiz/attempts/${start.attemptId}/submit`, { body: { answers }, cookie })).status).toBe(200);
    await env.DB.prepare("UPDATE quiz_attempts SET submitted_at = datetime('now', ?) WHERE id = ?").bind(`-${daysAgo} days`, start.attemptId).run();
  }
  const levels = async () => (await json(await call(`/api/lessons/${lessonId}`, { cookie }))).topic.subLessons.map((s: any) => s.skill.label);

  it("starts every part as New", async () => {
    expect(await levels()).toEqual(["New", "New"]);
    const book = await json(await call("/api/collection", { cookie }));
    expect(book.collected).toEqual([]);
  });

  it("climbs one step per session, then needs a review a week later", async () => {
    await session(20);
    expect(await levels()).toEqual(["Trying", "Trying"]);
    await session(19);
    expect(await levels()).toEqual(["Getting there", "Getting there"]);
    await session(18);
    expect(await levels()).toEqual(["Got it", "Got it"]);
    const waiting = await json(await call("/api/collection", { cookie }));
    expect(waiting.collected).toHaveLength(0);
    expect(waiting.almost).toHaveLength(2);
    expect(waiting.counts.gotIt).toBe(2);
  });

  it("collects a keepsake for each Mastered part", async () => {
    await session(0);
    expect(await levels()).toEqual(["Mastered", "Mastered"]);
    const book = await json(await call("/api/collection", { cookie }));
    expect(book.collected).toHaveLength(2);
    expect(book.collected[0]).toMatchObject({ lessonId, isNew: true });
    expect(new Set(book.collected.map((c: any) => c.emoji)).size).toBe(2); // different keepsakes within one topic
    expect(book.almost).toHaveLength(0);
  });

  it("shows a parent each part with its level in plain words", async () => {
    const me = await json(await call("/api/me", { cookie }));
    const res = await call(`/api/admin/students/${me.user.id}/mastery`);
    expect(res.status).toBe(200);
    const { skills } = await json(res);
    expect(skills.map((s: any) => [s.title, s.label])).toEqual([["Part one", "Mastered"], ["Part two", "Mastered"]]);
    expect(skills[0]).toMatchObject({ answered: 12, correct: 12 });
  });

  it("is only for signed-in children", async () => {
    expect((await call("/api/collection")).status).toBe(401);
  });
});
