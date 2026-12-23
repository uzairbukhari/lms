import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { app } from "../index";
import type { Bindings } from "../env";
import { createTestEnv } from "../../test/db";

type Question = { id: string; lesson: string; type: string; skill: string; item?: { ar: string }; options?: string[] };
type Progress = { answers: number; right: number; grade: number | null; letter: string | null; skills: { skill: string; level: number; answers: number }[]; weak: { item: string }[]; days: { right: number; wrong: number }[]; stages: { lessons: { id: string; practice: { right: number; tried: number; total: number }; grade: number | null; cells: unknown[] }[] }[] };

let env: Bindings, dispose: () => Promise<void>, cookie = "", other = "";
const call = (path: string, body?: unknown, ck = cookie) =>
  app.request(`/api/adult${path}`, { method: body === undefined ? "GET" : "POST", headers: { "Content-Type": "application/json", Cookie: ck }, body: body === undefined ? undefined : JSON.stringify(body) }, env);
const json = async <T,>(r: Response | Promise<Response>) => (await (await r).json()) as T;
const L = "/courses/arabic/lessons/past-tense-one";
const say = (id: string, bytes = 40_000, ck = cookie) => app.request(`/api/adult${L}/say/${id}`, { method: "POST", headers: { "Content-Type": "audio/wav", Cookie: ck }, body: new Uint8Array(bytes) }, env);
const account = async (username: string) => {
  const r = await app.request("/api/admin/adults", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ displayName: username, username }) }, env);
  const { credentials } = await json<{ credentials: { password: string } }>(r);
  const ck = (await call("/login", { username, password: credentials.password }, "")).headers.get("set-cookie")!.split(";")[0]!;
  await app.request("/api/adult/me/settings", { method: "PATCH", headers: { "Content-Type": "application/json", Cookie: ck }, body: '{"unlockAll":true}' }, env);
  return ck;
};
let drills: Question[] = [];

beforeAll(async () => {
  ({ env, dispose } = await createTestEnv());
  cookie = await account("learner"); other = await account("second");
  drills = (await json<{ stops: { questions: Question[] }[] }>(call(L))).stops.flatMap((s) => s.questions);
});
afterAll(async () => dispose());

describe("practice", () => {
  it("is closed without signing in", async () => {
    for (const p of ["/courses/arabic/practice", "/courses/arabic/progress"]) expect((await call(p, undefined, "")).status).toBe(401);
    expect((await call(`${L}/answer`, { id: "q1", source: "mini" }, "")).status).toBe(401);
    expect((await say("x", 40_000, "")).status).toBe(401);
  });
  it("marks an answer, explains it, and records it for this person only", async () => {
    const q = drills.find((x) => x.type === "single")!;
    const first = await json<{ options: { text: string; correct: boolean }[] }>(call(`${L}/answer`, { id: q.id, answer: "nonsense", source: "mini", seconds: 4 }));
    expect(first).toMatchObject({ id: q.id, correct: false });
    const right = first.options.find((o) => o.correct)!.text;
    expect(await json(call(`${L}/answer`, { id: q.id, answer: right, source: "mini", seconds: 4 }))).toMatchObject({ correct: true });
    expect(await json<Progress>(call("/courses/arabic/progress"))).toMatchObject({ answers: 2, right: 1 });
    expect(await json<Progress>(call("/courses/arabic/progress", undefined, other))).toMatchObject({ answers: 0, right: 0 });
  });
  it("refuses unknown questions and sources", async () => {
    expect((await call(`${L}/answer`, { id: "nope", source: "mini" })).status).toBe(404);
    expect((await call(`${L}/answer`, { id: "q1", source: "quiz" })).status).toBe(400);
  });
  it("listens, scores the words, and does not count silence", async () => {
    const q = drills.find((x) => x.type === "speak" && x.item!.ar.split(" ").length >= 3)!;
    let heard = q.item!.ar;
    const asked: Record<string, unknown>[] = [];
    env.AI = { run: async (_: string, input: Record<string, unknown>) => { asked.push(input); return { text: heard }; } } as never;
    expect(await json(say(q.id))).toMatchObject({ correct: true, score: 100 });
    expect(asked[0]).toMatchObject({ language: "ar" });
    expect(typeof asked[0]!.audio).toBe("string");
    heard = "شيء آخر تماما";
    expect(await json(say(q.id))).toMatchObject({ correct: false });
    const before = (await json<Progress>(call("/courses/arabic/progress"))).answers;
    heard = "Thank you.";
    expect((await say(q.id)).status).toBe(422);
    expect((await say(q.id, 100)).status).toBe(422);
    expect((await say(q.id, 800_000)).status).toBe(400);
    expect((await json<Progress>(call("/courses/arabic/progress"))).answers).toBe(before);
  });
  it("lets the learner mark themselves when nothing can listen", async () => {
    const q = drills.find((x) => x.type === "speak")!;
    env.AI = undefined as never;
    const r = await say(q.id);
    expect(r.status).toBe(503);
    expect(await json(call(`${L}/answer`, { id: q.id, self: true, source: "mini" }))).toMatchObject({ correct: true });
  });
  it("makes a session of ten different exercises, or of one skill, without answers", async () => {
    await call(`${L}/open`, {});
    const r = await (await call("/courses/arabic/practice")).text();
    expect(r).not.toContain('"correct"');
    const { questions } = JSON.parse(r) as { questions: Question[] };
    expect(questions).toHaveLength(10);
    expect(new Set(questions.map((q) => q.id)).size).toBe(10);
    expect(new Set(questions.map((q) => q.skill)).size).toBeGreaterThanOrEqual(3);
    const speaking = (await json<{ questions: Question[] }>(call("/courses/arabic/practice?skill=speaking"))).questions;
    expect(speaking.length).toBeGreaterThan(0);
    expect(speaking.every((q) => q.skill === "speaking")).toBe(true);
  });
  it("grades a lesson once its quiz is taken, and fills the grid", async () => {
    const lessonIn = (p: Progress) => p.stages.flatMap((s) => s.lessons).find((l) => l.id === "past-tense-one")!;
    expect(lessonIn(await json<Progress>(call("/courses/arabic/progress"))).grade).toBeNull();
    const quiz = await json<{ grade: number | null }>(call(`${L}/quiz`, { answers: {} }));
    expect(quiz.grade).not.toBeNull();
    const p = await json<Progress>(call("/courses/arabic/progress"));
    expect(lessonIn(p).grade).toBe(quiz.grade);
    expect(p.letter).toBe("E");
    expect(lessonIn(p).cells).toHaveLength(5);
    expect(p.days).toHaveLength(28);
    expect(p.days.at(-1)!.right + p.days.at(-1)!.wrong).toBe(p.answers);
  });
});
