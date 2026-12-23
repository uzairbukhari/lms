/// <reference types="node" />
// Every built-in course must parse without a single problem and meet a floor for depth. The authoring floor is what
// keeps a stub from being merged by accident; it says nothing about quality by itself (see ARABIC_COURSE_AUDIT.md).
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseCourse } from "./parse";
import type { Block, Question } from "./types";

const root = new URL("../../../../content/adult/", import.meta.url);
const courses = readdirSync(root, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => {
  const dir = new URL(`${d.name}/`, root);
  const files = Object.fromEntries(readdirSync(dir).filter((f) => f.endsWith(".md")).map((f) => [f.slice(0, -3), readFileSync(new URL(f, dir), "utf8")]));
  return { slug: d.name, files, manifest: JSON.parse(readFileSync(new URL("course.json", dir), "utf8")) as unknown };
});

const flat = (bs: Block[]): Block[] => bs.flatMap((b) => ("blocks" in b ? [b, ...flat(b.blocks)] : [b]));
const words = (s: string) => s.split(/\s+/).filter(Boolean).length;
const optionsExplained = (q: Question) => !q.options || q.options.every((o) => o.why || q.explanation);

describe.each(courses)("$slug", ({ slug, files, manifest }) => {
  const { course, problems } = parseCourse(manifest, files);
  it("has no format or vowelling problems", () => expect(problems.map((p) => `${p.file}:${p.line} ${p.message}`)).toEqual([]));
  if (!course) return;
  const lessons = Object.values(course.lessons);
  const arabic = course.language === "ar";

  it("is written for its folder", () => expect(course.slug).toBe(slug));
  it("holds no unfinished text", () => {
    for (const [id, text] of Object.entries(files)) expect(text, id).not.toMatch(/\b(TODO|TBD|FIXME|lorem ipsum|coming soon)\b|—/i);
  });
  it.each(lessons.map((l) => [l.id, l] as const))("%s is deep enough", (id, l) => {
    expect(l.questions.length).toBeGreaterThanOrEqual(l.kind === "lesson" ? 8 : l.kind === "checkpoint" ? 12 : 18);
    expect(l.questions.every(optionsExplained)).toBe(true);
    if (l.kind !== "lesson") return;
    expect(l.objectives.length).toBeGreaterThanOrEqual(3);
    expect(l.summary.length).toBeGreaterThan(20);
    expect(words(files[id]!)).toBeGreaterThan(900);
    const kinds = new Set(flat(l.blocks).map((b) => (b.type === "callout" ? b.kind : b.type)));
    expect(kinds.has("reveal"), "a worked question with a hidden answer").toBe(true);
    expect(kinds.has("pitfall"), "a common mistake").toBe(true);
    expect(l.cards.length).toBeGreaterThanOrEqual(5);
    if (arabic) expect(kinds.has("anchor") && kinds.has("breakdown"), "a memory anchor and a word-by-word breakdown").toBe(true);
  });
  it("has no emphasis marks that would show as asterisks", () => {
    // The same tokens as Rich in apps/web/src/adult/Text.tsx.
    const token = /(\{\{[^}]*\}\}|\*\*[^*]+\*\*|`[^`]+`|\*(?!\s)(?:[^*]|\*\*[^*]+\*\*)+\*|\[[^\]]+\]\([^)\s]+\))/g;
    const strings = (x: unknown, key = ""): string[] => (key === "code" ? [] : typeof x === "string" ? [x] : x && typeof x === "object" ? Object.entries(x).flatMap(([k, v]) => strings(v, k)) : []);
    expect(strings(lessons).filter((s) => /\*|\{\{|\}\}/.test(s.replace(token, "")))).toEqual([]);
  });
  it("uses more than one kind of question", () => expect(new Set(lessons.flatMap((l) => l.questions.map((q) => q.type))).size).toBeGreaterThanOrEqual(arabic ? 5 : 3));
  it("has no repeated options", () => {
    // Options are shuffled and answered by their text, so two alike would be ambiguous.
    for (const l of lessons) for (const q of l.questions) if (q.options) expect(new Set(q.options.map((o) => o.text)).size, `${l.id} ${q.id}`).toBe(q.options.length);
  });
});

it("the generated list of files is up to date", async () => {
  const script = new URL("../../../../scripts/index-adult-content.mjs", import.meta.url);
  expect(existsSync(script)).toBe(true);
  const { render } = (await import(/* @vite-ignore */ script.pathname)) as { render: () => string };
  expect(readFileSync(new URL("../../../../worker/src/adult/builtin.ts", import.meta.url), "utf8")).toBe(render());
});

/** Length must not give the answer away: the right option may be the single longest one only about as often as chance allows. */
describe.each(courses)("$slug answer length", ({ files, manifest }) => {
  const { course } = parseCourse(manifest, files);
  it("does not make the right answer the longest", () => {
    const singles = Object.values(course!.lessons).flatMap((l) => l.questions).filter((q) => q.type === "single");
    const longest = singles.filter((q) => {
      const right = q.options!.find((o) => o.correct)!.text.length;
      return q.options!.every((o) => o.correct || o.text.length < right);
    });
    expect(longest.length / singles.length).toBeLessThan(0.45);
  });
});
