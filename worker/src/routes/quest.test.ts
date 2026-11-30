import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { app } from "../index";
import type { Bindings } from "../env";
import { localDayStart, chooseByLevel, localWeekStart, togetherFor } from "../lib/quest";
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

describe("localDayStart", () => {
  it("gives the UTC time of local midnight", () => {
    expect(localDayStart(new Date("2026-12-01T10:00:00Z"), "Asia/Karachi")).toBe("2026-11-30 19:00:00");
    expect(localDayStart(new Date("2026-12-01T20:00:00Z"), "Asia/Karachi")).toBe("2026-12-01 19:00:00");
    expect(localDayStart(new Date("2026-12-01T10:00:00Z"), "UTC")).toBe("2026-12-01 00:00:00");
  });
});

describe("daily quest", () => {
  it("offers a Remember round for a part not seen for a week, and marks it done after", async () => {
    const base = lessonFixture({ slug: "maths-quest-a", curriculum: { course: "maths-topics", semester: 1, topic: 1 } }) as any;
    const mc = (prompt: string) => ({ type: "multiple_choice", prompt, options: [{ id: "a", text: "Right" }, { id: "b", text: "Wrong" }], answer: ["a"] });
    const sub = (id: string, kind: string) => ({ id, kind, title: `Part ${id}`, blocks: [{ type: "heading", text: id }, { type: "summary", points: ["ok"] }], mini_quiz: [mc("a"), mc("b"), mc("c")] });
    const qs = ["q1", "q2", "q3", "q4"].map((ref, i) => ({ ...mc(`Question ${ref}`), ref, sub_lesson: i < 3 ? "one" : "two", depth: "recall" }));
    const file = { ...base, schema_version: "3.0", lesson: { ...base.lesson, success_criteria: ["I can count"], standards: [{ framework: "cambridge", code: "2Ni.02" }], real_life: "Counting" }, sub_lessons: [sub("one", "learn"), sub("two", "try")], quiz: { pass_percent: 70, questions: qs } };
    const classId = (await json<{ class: { id: string } }>(await call("/api/admin/classes", { body: { name: "Quest club" } }))).class.id;
    const r = await json<{ lesson: { lessonId: string; courseId: string } }>(await call("/api/admin/lessons/import", { body: { publish: true, file } }));
    await call("/api/admin/assignments", { body: { courseId: r.lesson.courseId, classId } });
    await call(`/api/admin/classes/${classId}`, { method: "PATCH", body: { unlockMode: "path" } });
    const creds = (await json<{ credentials: { username: string; password: string } }>(await call("/api/admin/students", { body: { displayName: "Quin", classIds: [classId] } }))).credentials;
    const cookie = ((await call("/api/login", { body: { username: creds.username, password: creds.password } })).headers.get("set-cookie") ?? "").split(";")[0] ?? "";
    const id = r.lesson.lessonId;
    for (const sid of ["one", "two"]) await call(`/api/lessons/${id}/parts/${sid}`, { method: "PUT", body: { viewed: true }, cookie });

    // Nothing is due on day one.
    const fresh = await json(await call("/api/quest", { cookie }));
    expect(fresh.remember).toBeNull();

    // She answers the topic quiz; that was 10 days ago.
    const start = await json(await call(`/api/lessons/${id}/quiz/start`, { method: "POST", body: {}, cookie }));
    await call(`/api/quiz/attempts/${start.attemptId}/submit`, { body: { answers: {} }, cookie });
    await env.DB.prepare("UPDATE quiz_attempts SET submitted_at = datetime('now', '-10 days') WHERE id = ?").bind(start.attemptId).run();

    const q = await json(await call("/api/quest", { cookie }));
    expect(q.remember).toMatchObject({ lessonId: id, subId: "one", part: "Part one" });
    expect(q.complete).toBe(false);

    const round = await json(await call("/api/quest/remember/start", { body: { lessonId: id, subId: "one" }, cookie }));
    expect(round.questions).toHaveLength(3);
    expect(JSON.stringify(round.questions)).not.toContain("Question q4");
    const again = await json(await call("/api/quest/remember/start", { body: { lessonId: id, subId: "one" }, cookie }));
    expect(again.attemptId).toBe(round.attemptId);
    await call(`/api/quiz/attempts/${round.attemptId}/submit`, { body: { answers: {} }, cookie });

    const after = await json(await call("/api/quest", { cookie }));
    expect(after.remember).toBeNull();
    expect(after.rememberDone).toBe(true);
    expect(after.complete).toBe(true);
  });
});

describe("team goal", () => {
  it("starts the week on Monday in local time", () => {
    // Wednesday 2 Dec 2026 in Karachi -> Monday 30 Nov 00:00 local = 29 Nov 19:00 UTC
    expect(localWeekStart(new Date("2026-12-02T10:00:00Z"), "Asia/Karachi")).toBe("2026-11-29 19:00:00");
    expect(localWeekStart(new Date("2026-12-06T10:00:00Z"), "UTC")).toBe("2026-11-30 00:00:00");
  });
  it("needs at least two children in classes", async () => {
    await env.DB.prepare("DELETE FROM class_members").run();
    expect(await togetherFor(env.DB, new Date(), "UTC")).toBeNull();
  });
});

describe("practice level", () => {
  const qs = [{ id: "a", depth: "recall" }, { id: "b", depth: "reason" }, { id: "c", depth: "apply" }];
  it("keeps order in the sweet spot or with no history", () => {
    expect(chooseByLevel(qs, null).map((q) => q.id)).toEqual(["a", "b", "c"]);
    expect(chooseByLevel(qs, 0.7).map((q) => q.id)).toEqual(["a", "b", "c"]);
  });
  it("moves up after a strong run and back down after a shaky one", () => {
    expect(chooseByLevel(qs, 0.9).map((q) => q.id)).toEqual(["b", "c", "a"]);
    expect(chooseByLevel(qs, 0.4).map((q) => q.id)).toEqual(["a", "c", "b"]);
  });
});
