import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { app } from "../index";
import type { Bindings } from "../env";
import { createTestEnv } from "../../test/db";

type Q = { id: string; type: string; skill: string; part: string; where: string; owner: string; options?: string[]; item?: { ar: string } };
type Session = { count: number; parts: { id: string }[]; questions: Q[] };
type Weak = { sounds: { id: string; hear: { right: number; total: number }; say: { total: number }; status: string }[]; items: { item: string }[]; spots: { focus: string }[] };

let env: Bindings, dispose: () => Promise<void>, cookie = "", other = "", heard = "";
const call = (path: string, body?: unknown, ck = cookie) =>
  app.request(`/api/adult${path}`, { method: body === undefined ? "GET" : "POST", headers: { "Content-Type": "application/json", Cookie: ck }, body: body === undefined ? undefined : JSON.stringify(body) }, env);
const json = async <T,>(r: Response | Promise<Response>) => (await (await r).json()) as T;
const speak = (path: string, ck = cookie) => app.request(`/api/adult${path}`, { method: "POST", headers: { "Content-Type": "audio/wav", Cookie: ck }, body: new Uint8Array(40_000) }, env);
const account = async (username: string) => {
  const { credentials } = await json<{ credentials: { password: string } }>(app.request("/api/admin/adults", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ displayName: username, username }) }, env));
  return (await call("/login", { username, password: credentials.password }, "")).headers.get("set-cookie")!.split(";")[0]!;
};
const A = "/courses/arabic";

beforeAll(async () => {
  ({ env, dispose } = await createTestEnv());
  cookie = await account("learner"); other = await account("second");
  env.AI = { run: async () => ({ text: heard }) } as never;
});
afterAll(async () => dispose());

describe("coach", () => {
  it("builds a session without giving answers away", async () => {
    await call(`${A}/lessons/how-the-script-works/open`, {});
    const r = await (await call(`${A}/session?minutes=8`)).text();
    expect(r).not.toContain('"correct"');
    expect(r).not.toContain('"answers"');
    const s = JSON.parse(r) as Session;
    expect(s.questions.length).toBeGreaterThanOrEqual(8);
    expect(s.count).toBe(s.questions.length);
    // Only what has been begun is asked.
    expect(new Set(s.questions.filter((q) => q.where === "lessons").map((q) => q.owner))).toEqual(new Set(["how-the-script-works"]));
  });
  it("practises one skill or one sound when asked, and refuses a closed lesson", async () => {
    const skill = await json<Session>(call(`${A}/session?focus=skill:listening`));
    expect(skill.questions.length).toBeGreaterThan(0);
    expect(skill.questions.every((q) => q.skill === "listening")).toBe(true);
    const sound = await json<Session>(call(`${A}/session?focus=sound:qaf`));
    expect(sound.questions.length).toBeGreaterThan(6);
    expect(sound.questions.every((q) => q.where === "ear" && q.owner === "qaf")).toBe(true);
    expect((await call(`${A}/session?focus=topic:past-tense-one`)).status).toBe(404);
  });
  it("finds the sound that goes wrong, for this person only, and offers it", async () => {
    const { questions } = await json<Session>(call(`${A}/session?focus=sound:qaf&minutes=10`));
    for (const q of questions.filter((x) => x.type === "single").slice(0, 6)) await call(`${A}/ear/qaf/answer`, { id: q.id, answer: "nonsense", source: "practice" });
    const w = await json<Weak>(call(`${A}/weak`));
    expect(w.sounds.find((s) => s.id === "qaf")).toMatchObject({ hear: { right: 0, total: 6 }, status: "weak" });
    expect(w.spots.map((s) => s.focus)).toContain("sound:qaf");
    expect((await json<Weak>(call(`${A}/weak`, undefined, other))).sounds.every((s) => s.hear.total === 0)).toBe(true);
  });
  it("brings a missed item back in the next session", async () => {
    const L = `${A}/lessons/how-the-script-works`;
    const { stops } = await json<{ stops: { questions: Q[] }[] }>(call(L));
    const q = stops.flatMap((s) => s.questions).find((x) => x.type === "single")!;
    await call(`${L}/answer`, { id: q.id, answer: "nonsense", source: "mini" });
    const s = await json<Session>(call(`${A}/session?minutes=20`));
    expect(s.parts.map((p) => p.id)).toContain("review");
  });
  it("takes a spoken reply in a conversation, whichever of the replies it is", async () => {
    const v = await json<{ talk: { turns: { id: string; replies: { arabic: { ar: string } }[] }[] } }>(call(`${A}/talks/scene-cafe`));
    const turn = v.talk.turns.find((t) => t.replies.length > 1)!;
    heard = turn.replies[1]!.arabic.ar;
    expect(await json(speak(`${A}/talks/scene-cafe/reply/${turn.id}`))).toMatchObject({ correct: true, reply: 1 });
    heard = "شيء آخر تماما لا يشبه";
    expect(await json(speak(`${A}/talks/scene-cafe/reply/${turn.id}`))).toMatchObject({ correct: false });
    expect((await speak(`${A}/talks/scene-cafe/reply/nowhere`)).status).toBe(404);
    expect((await speak(`${A}/talks/scene-cafe/reply/${turn.id}`, "")).status).toBe(401);
  });
  it("hides a story's answers, checks its lines, and keeps its result", async () => {
    const r = await (await call(`${A}/talks/story-the-key`)).text();
    expect(r).not.toContain('"correct"');
    const v = JSON.parse(r) as { talk: { lines: { arabic: { ar: string } }[] }; say: (string | null)[]; questions: Q[] };
    expect(v.say.every(Boolean)).toBe(true);
    expect(v.questions.length).toBeGreaterThanOrEqual(3);
    heard = v.talk.lines[0]!.arabic.ar;
    expect(await json(speak(`${A}/talks/story-the-key/say/${v.say[0]}?source=practice`))).toMatchObject({ correct: true });
    await call(`${A}/talks/story-the-key/progress`, { done: true, percent: 75 });
    const { talks } = await json<{ talks: { id: string; status: string | null; best: number | null }[] }>(call(`${A}/talks`));
    expect(talks.find((t) => t.id === "story-the-key")).toMatchObject({ status: "done", best: 75 });
    expect((await call(`${A}/talks/nothing`)).status).toBe(404);
  });
  it("adds up study time by kind, and rejects impossible amounts", async () => {
    await call(`${A}/time`, { kind: "listening", seconds: 30 });
    await call(`${A}/time`, { kind: "listening", seconds: 30 });
    await call(`${A}/time`, { kind: "speaking", seconds: 20 });
    expect((await call(`${A}/time`, { kind: "speaking", seconds: 5000 })).status).toBe(400);
    expect((await call(`${A}/time`, { kind: "speaking", seconds: 30 }, "")).status).toBe(401);
    await call(`${A}/session/done`, {});
    const t = await json<{ done: number; days: unknown[] }>(call(`${A}/today`));
    expect(t.done).toBe(1);
    expect(t.days.at(-1)).toMatchObject({ listening: 60, speaking: 20, other: 0 });
    expect(await json(call(`${A}/today`, undefined, other))).toMatchObject({ done: 0 });
  });
  it("works for a course without sounds or stories", async () => {
    await call("/courses/claude-architect/lessons/how-the-exam-works/open", {});
    const s = await json<Session>(call("/courses/claude-architect/session"));
    expect(s.questions.length).toBeGreaterThan(0);
    expect(await json(call("/courses/claude-architect/today"))).toMatchObject({ next: null });
  });
});
