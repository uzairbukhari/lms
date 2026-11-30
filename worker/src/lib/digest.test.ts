import { describe, expect, it } from "vitest";
import { buildAlerts, type PartSession } from "./digest";
import { buildMime, digestText, sendDigest } from "./digestEmail";

const NOW = "2026-11-15T10:00:00.000Z";
const sess = (o: Partial<PartSession>): PartSession => ({ at: "2026-11-14T10:00:00.000Z", lessonId: "l1", subId: "s1", partTitle: "Tens", topicTitle: "Place value", answered: 5, correct: 5, hints: 0, ...o });
const base = { name: "Zainab", stuck: [], lastActive: NOW };

describe("alerts", () => {
  it("flags a hard part", () => {
    const a = buildAlerts({ ...base, sessions: [sess({ correct: 1 })] }, NOW);
    expect(a.map((x) => x.kind)).toEqual(["struggling"]);
  });
  it("uses only the latest session of a part", () => {
    const a = buildAlerts({ ...base, sessions: [sess({ at: "2026-11-10T10:00:00.000Z", correct: 0 }), sess({ correct: 5 })] }, NOW);
    expect(a).toEqual([]);
  });
  it("flags heavy hints when she still got there", () => {
    expect(buildAlerts({ ...base, sessions: [sess({ hints: 3, correct: 4 })] }, NOW)[0]!.kind).toBe("hints");
  });
  it("flags stuck presses and quiet days", () => {
    const a = buildAlerts({ name: "Fatima", sessions: [], stuck: [{ lessonTitle: "Fractions", n: 2 }], lastActive: "2026-11-09T10:00:00.000Z" }, NOW);
    expect(a.map((x) => x.kind)).toEqual(["stuck", "quiet"]);
  });
  it("says nothing for a quiet child with no history", () => {
    expect(buildAlerts({ name: "A", sessions: [], stuck: [], lastActive: null }, NOW)).toEqual([]);
  });
});

describe("digest email", () => {
  const students = [{ id: "u", name: "Zainab", partsFinished: 2, quizzes: 1, averagePercent: 80, newKeepsakes: ["Tens"], mastery: { mastered: 1, gotIt: 0, gettingThere: 1, trying: 0 }, alerts: [] }];
  it("writes plain text", () => expect(digestText(students, "15 November 2026")).toContain("2 parts finished, 1 quiz (average 80%)"));
  it("builds a MIME message", () => expect(buildMime({ from: "a@b.c", to: "d@e.f", subject: "Hi", text: "t", html: "<p>h</p>", id: "x", date: new Date(NOW) })).toContain("multipart/alternative"));
  it("does nothing when not configured", async () => expect(await sendDigest({}, students, new Date(NOW))).toEqual({ sent: false, reason: "not_configured" }));
  it("sends through the binding", async () => {
    let got: unknown;
    const r = await sendDigest({ DIGEST_EMAIL: { send: async (m) => { got = m; } }, DIGEST_TO: "d@e.f", DIGEST_FROM: "a@b.c" }, students, new Date(NOW), (_f, _t, raw) => raw);
    expect(r).toEqual({ sent: true });
    expect(String(got)).toContain("To: d@e.f");
  });
});
