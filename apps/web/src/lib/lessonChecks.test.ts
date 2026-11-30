import { describe, expect, it } from "vitest";
import { lessonChecks } from "./lessonChecks";

describe("lessonChecks", () => {
  it("flags missing hints, explanations and variants", () => {
    const file = { lesson: {}, quiz: { questions: [{ ref: "q1", hint: "h" }, { ref: "q2", hint: "h", explanation: "e" }, { ref: "q2v", variant_of: "q2" }] } };
    const warns = lessonChecks(file).filter((c) => c.level === "warn").map((c) => c.text);
    expect(warns.some((t) => t.includes("Only 2 quiz questions"))).toBe(true);
    expect(warns.some((t) => t.includes("1 question has no explanation"))).toBe(true);
    expect(warns.some((t) => t.includes("1 question has no retake variant"))).toBe(true);
    expect(warns.some((t) => t.includes("no hint"))).toBe(false);
  });
  it("is happy with a complete lesson", () => {
    const qs = Array.from({ length: 10 }, (_, i) => ({ ref: `q${i}`, hint: "h", explanation: "e", depth: i < 3 ? "reason" : "recall" })).flatMap((q) => [q, { variant_of: q.ref }]);
    const file = { lesson: { success_criteria: ["I can"] }, sub_lessons: [1, 2, 3], quiz: { questions: qs } };
    expect(lessonChecks(file).every((c) => c.level === "ok")).toBe(true);
  });

  it("flags long text blocks for young learners only", () => {
    const long = { type: "text", markdown: "one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen" };
    const short = { type: "text", markdown: "Tens are groups of ten." };
    const young = lessonChecks({ lesson: { age_band: "7-8" }, sub_lessons: [{ blocks: [long, short] }], quiz: { questions: [] } });
    expect(young.some((c) => c.level === "warn" && c.text.includes("1 text block has more than 15 words"))).toBe(true);
    const older = lessonChecks({ lesson: { age_band: "9-10" }, sub_lessons: [{ blocks: [long] }], quiz: { questions: [] } });
    expect(older.some((c) => c.text.includes("text block"))).toBe(false);
    const fine = lessonChecks({ lesson: { age_band: "7-8" }, sub_lessons: [{ blocks: [short] }], quiz: { questions: [] } });
    expect(fine.some((c) => c.level === "ok" && c.text.includes("short enough"))).toBe(true);
  });
});
