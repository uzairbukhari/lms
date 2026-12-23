import { describe, expect, it } from "vitest";
import { isCorrect, publicQuestion } from "./grade";
import { parseCourse } from "./parse";
import { schedule, NEW_CARD } from "./srs";

const manifest = { slug: "demo", title: "Demo", description: "d", language: "ar", stages: [{ id: "s1", title: "S", lessons: ["one"] }] };
const good = `---
title: One
---
@objectives
- Read {{بَيْتٌ}}

## Heading
Text with {{كِتَابٌ}}.

:::words Words
بَيْتٌ | house | ب ي ت
:::

:::note
- a list
:::

@quiz
? single: Which?
- [x] house :: yes
- [ ] book :: no
? type: Type house
= بَيْت | house
> Because.
? match: Match
- a => 1
- b => 2
> Because.
? order: Build
= هَٰذَا | بَيْتٌ
+ قَلَمٌ
> Because.
@cards
front | back
`;

describe("course files", () => {
  it("parses a lesson with vocabulary, questions and cards", () => {
    const { course, problems } = parseCourse(manifest, { one: good });
    expect(problems).toEqual([]);
    const l = course!.lessons.one!;
    expect(l.blocks.map((b) => b.type)).toEqual(["heading", "p", "words", "callout"]);
    expect(l.cards).toHaveLength(2);
    expect(l.questions.map((q) => q.type)).toEqual(["single", "type", "match", "order"]);
  });
  it("reads mini quizzes, speakers and texts that are not to be voiced", () => {
    const file = good.replace("@quiz", ":::ex Talk\nf: بَيْتٌ | A house\nm: كِتَابٌ | A book\n:::\n\n:::check\n? single: Which?\n- [x] house\n- [ ] book\n> Because.\n:::\n\n@quiz");
    const { course, problems } = parseCourse(manifest, { one: file });
    expect(problems).toEqual([]);
    const l = course!.lessons.one!;
    expect(l.stops.some((s) => s.after === l.blocks.length - 1 && s.questions.includes("c1"))).toBe(true);
    expect(l.drills[0]).toMatchObject({ id: "c1", type: "single" });
    expect(l.blocks.at(-1)).toMatchObject({ type: "examples", items: [{ arabic: { who: "f" } }, { arabic: { who: "m" } }] });
  });
  it("reports missing vowels and bad questions with a line number", () => {
    const { problems } = parseCourse(manifest, { one: "---\ntitle: T\n---\n{{كتاب}}\n@quiz\n? single: x\n- [ ] a\n- [ ] b\n" });
    expect(problems.some((p) => p.message.includes("vowel") && p.line === 4)).toBe(true);
    expect(problems.some((p) => p.message.includes("exactly one"))).toBe(true);
  });
  it("reports missing and unlisted files", () => {
    const { problems } = parseCourse(manifest, { two: good });
    expect(problems.map((p) => p.message).join()).toMatch(/no file one\.md.*not listed/);
  });
});

describe("grading", () => {
  const { course } = parseCourse(manifest, { one: good });
  const [single, typed, match, order] = course!.lessons.one!.questions;
  it("grades each type", () => {
    expect(isCorrect(single!, "house")).toBe(true);
    expect(isCorrect(single!, "book")).toBe(false);
    expect(isCorrect(typed!, "بيت")).toBe(true);
    expect(isCorrect(typed!, " House. ")).toBe(true);
    expect(isCorrect(match!, ["1", "2"])).toBe(true);
    expect(isCorrect(match!, ["2", "1"])).toBe(false);
    expect(isCorrect(order!, ["هَٰذَا", "بَيْتٌ"])).toBe(true);
    expect(isCorrect(order!, undefined)).toBe(false);
  });
  it("sends no answers before grading", () => {
    expect(JSON.stringify(course!.lessons.one!.questions.map((q) => publicQuestion(q)))).not.toMatch(/correct|why|Because/);
  });
});

describe("review schedule", () => {
  it("spaces out good answers and resets on a lapse", () => {
    const a = schedule(NEW_CARD, "good"), b = schedule(a, "good"), c = schedule(b, "good");
    expect([a.intervalDays, b.intervalDays, c.intervalDays]).toEqual([1, 4, 10]);
    expect(schedule(c, "again")).toMatchObject({ intervalDays: 0, reps: 0, lapses: 1 });
  });
});
