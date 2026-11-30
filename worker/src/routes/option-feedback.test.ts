import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { app } from "../index";
import type { Bindings } from "../env";
import { createTestEnv } from "../../test/db";
import { lessonFixture } from "../../test/fixtures";
import { pickedFeedback } from "../lib/quiz";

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
const opts = JSON.stringify({ options: [{ id: "a", text: "5", feedback: "Right" }, { id: "b", text: "52", feedback: "52 is the whole number. Look at the first digit only." }, { id: "c", text: "2" }] });

describe("pickedFeedback", () => {
  it("returns the reason written for the wrong option she picked", () => {
    expect(pickedFeedback(opts, ["b"], false)).toBe("52 is the whole number. Look at the first digit only.");
  });
  it("returns nothing for a right answer, no written reason, or a multi-pick", () => {
    expect(pickedFeedback(opts, ["a"], true)).toBeNull();
    expect(pickedFeedback(opts, ["c"], false)).toBeNull();
    expect(pickedFeedback(opts, ["a", "b"], false)).toBeNull();
    expect(pickedFeedback(null, ["b"], false)).toBeNull();
  });
});

describe("per-option feedback in a quiz", () => {
  it("is kept out of the quiz while she answers, and shown in the review", async () => {
    const base = lessonFixture({ slug: "maths-feedback-a", curriculum: { course: "maths-topics", semester: 1, topic: 1 } }) as any;
    const mc = (prompt: string) => ({ type: "multiple_choice", prompt, options: [{ id: "a", text: "Right" }, { id: "b", text: "Wrong" }], answer: ["a"] });
    const sub = (id: string, kind: string) => ({ id, kind, title: `Part ${id}`, blocks: [{ type: "heading", text: id }, { type: "summary", points: ["ok"] }], mini_quiz: [mc("a"), mc("b"), mc("c")] });
    const question = { ref: "q1", sub_lesson: "one", depth: "recall", type: "multiple_choice", prompt: "How many tens are in 52?", options: [{ id: "a", text: "5", feedback: "That is the number of tens, so it is right." }, { id: "b", text: "52", feedback: "52 is the whole number. Look at the first digit only." }, { id: "c", text: "2" }], answer: ["a"], hint: "Look at the first digit.", explanation: "52 is 5 tens and 2 ones." };
    const file = { ...base, schema_version: "3.0", lesson: { ...base.lesson, success_criteria: ["I can count"], standards: [{ framework: "cambridge", code: "2Ni.02" }], real_life: "Counting" }, sub_lessons: [sub("one", "learn"), sub("two", "try")], quiz: { pass_percent: 70, questions: [question, { ...mc("q2"), ref: "q2", sub_lesson: "two", depth: "recall" }] } };
    const classId = (await json<{ class: { id: string } }>(await call("/api/admin/classes", { body: { name: "Feedback club" } }))).class.id;
    const r = await json<{ lesson: { lessonId: string; courseId: string } }>(await call("/api/admin/lessons/import", { body: { publish: true, file } }));
    if (!r.lesson) throw new Error(JSON.stringify(r));
    await call("/api/admin/assignments", { body: { courseId: r.lesson.courseId, classId } });
    await call(`/api/admin/classes/${classId}`, { method: "PATCH", body: { unlockMode: "path" } });
    const creds = (await json<{ credentials: { username: string; password: string } }>(await call("/api/admin/students", { body: { displayName: "Lina", classIds: [classId] } }))).credentials;
    const cookie = ((await call("/api/login", { body: { username: creds.username, password: creds.password } })).headers.get("set-cookie") ?? "").split(";")[0] ?? "";
    for (const sid of ["one", "two"]) await call(`/api/lessons/${r.lesson.lessonId}/parts/${sid}`, { method: "PUT", body: { viewed: true }, cookie });
    const start = await json(await call(`/api/lessons/${r.lesson.lessonId}/quiz/start`, { method: "POST", body: {}, cookie }));
    expect(JSON.stringify(start.questions)).not.toContain("whole number");
    expect(JSON.stringify(start.questions)).not.toContain("feedback");
    const first = (start.questions as { id: string; prompt: string }[]).find((q) => q.prompt.startsWith("How many tens"))!;
    const qid = first.id;
    const done = await json(await call(`/api/quiz/attempts/${start.attemptId}/submit`, { body: { answers: { [qid]: ["b"] } }, cookie }));
    const mine = (done.review as { questionId: string; feedback?: string | null }[]).find((x) => x.questionId === qid)!;
    expect(mine.feedback).toBe("52 is the whole number. Look at the first digit only.");
    const again = await json(await call(`/api/quiz/attempts/${start.attemptId}`, { cookie }));
    expect((again.review as { questionId: string; feedback?: string | null }[]).find((x) => x.questionId === qid)!.feedback).toBe("52 is the whole number. Look at the first digit only.");
  });
});
