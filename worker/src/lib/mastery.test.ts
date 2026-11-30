import { describe, expect, it } from "vitest";
import { skillFrom, type Session } from "./mastery";

const day = (n: number) => new Date(Date.UTC(2026, 10, 1) + n * 86_400_000).toISOString();
const s = (d: number, answered: number, correct: number): Session => ({ at: day(d), answered, correct });
const NOW = day(2);

describe("skill mastery levels", () => {
  it("starts New with no evidence", () => {
    const k = skillFrom([], null, NOW);
    expect(k.level).toBe(0);
    expect(k.label).toBe("New");
  });

  it("becomes Trying after any answers", () => {
    expect(skillFrom([s(0, 4, 1)], null, NOW).level).toBe(1);
  });

  it("moves up only one step per session", () => {
    // A perfect first session still only reaches Getting there.
    expect(skillFrom([s(0, 5, 5)], null, NOW).level).toBe(1);
    expect(skillFrom([s(0, 5, 5), s(1, 5, 5)], null, NOW).level).toBe(2);
    expect(skillFrom([s(0, 5, 5), s(1, 5, 5), s(1.5, 5, 5)], null, NOW).level).toBe(3);
  });

  it("needs a strong session a week after Got it to be Mastered", () => {
    const upToGotIt = [s(0, 5, 5), s(0.2, 5, 5), s(0.4, 5, 5)];
    expect(skillFrom([...upToGotIt, s(3, 5, 5)], null, day(4)).level).toBe(3); // too soon
    const mastered = skillFrom([...upToGotIt, s(8, 5, 5)], null, day(9));
    expect(mastered.level).toBe(4);
    expect(mastered.label).toBe("Mastered");
    expect(mastered.masteredAt).toBe(day(8));
  });

  it("a weak session drops one level, Mastered falls to Got it only", () => {
    const mastered = [s(0, 5, 5), s(0.2, 5, 5), s(0.4, 5, 5), s(8, 5, 5)];
    expect(skillFrom([...mastered, s(9, 4, 1)], null, day(10)).level).toBe(3);
    expect(skillFrom([s(0, 5, 5), s(1, 4, 0)], null, day(2)).level).toBe(1);
    // Trying never drops below Trying.
    expect(skillFrom([s(0, 4, 0), s(1, 4, 0)], null, day(2)).level).toBe(1);
  });

  it("ignores a single-question session when judging a weak result", () => {
    expect(skillFrom([s(0, 5, 5), s(1, 5, 5), s(2, 1, 0)], null, day(3)).level).toBe(2);
  });

  it("fades one level after 30 days unseen but keeps what was earned", () => {
    const k = skillFrom([s(0, 5, 5), s(1, 5, 5), s(2, 5, 5)], null, day(40));
    expect(k.earned).toBe(3);
    expect(k.level).toBe(2);
  });

  it("counts a mini quiz up to Getting there and no further", () => {
    expect(skillFrom([], { best: 100, at: day(0) }, NOW).level).toBe(2);
    expect(skillFrom([], { best: 40, at: day(0) }, NOW).level).toBe(1);
    expect(skillFrom([s(0, 5, 5), s(1, 5, 5), s(2, 5, 5)], { best: 100, at: day(0) }, day(3)).level).toBe(3);
  });

  it("reports totals and last seen", () => {
    const k = skillFrom([s(0, 4, 3), s(2, 5, 4)], null, NOW);
    expect(k.answered).toBe(9);
    expect(k.correct).toBe(7);
    expect(k.lastSeen).toBe(day(2));
  });
});
