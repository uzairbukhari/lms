import { existsSync, readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import audio from "./audio.json";
import { isCorrect, publicQuestion } from "./grade";
import { misreadings } from "./drills";
import { lessonGrade, letterGrade, mastery } from "./mastery";
import { parseCourse } from "./parse";
import { SAY_PASS, sayScore } from "./say";
import { audioKey, recordingOf } from "./voice";
import type { Course, Question } from "./types";

const root = new URL("../../../../content/adult/", import.meta.url);
const load = (slug: string): Course => {
  const dir = new URL(`${slug}/`, root);
  const files = Object.fromEntries(readdirSync(dir).filter((f) => f.endsWith(".md")).map((f) => [f.slice(0, -3), readFileSync(new URL(f, dir), "utf8")]));
  return parseCourse(JSON.parse(readFileSync(new URL("course.json", dir), "utf8")), files).course!;
};
const courses = readdirSync(root).map((slug) => [slug, load(slug)] as const);
const arabic = courses.find(([s]) => s === "arabic")![1];

describe.each(courses)("%s mini quizzes", (_, course) => {
  const lessons = Object.values(course.lessons);
  it("has one in every ordinary lesson, placed after a block that exists", () => {
    expect(lessons.filter((l) => l.kind === "lesson" && !l.stops.length).map((l) => l.id)).toEqual([]);
    for (const l of lessons) for (const s of l.stops) {
      expect(l.blocks[s.after], l.id).toBeDefined();
      for (const id of s.questions) expect(l.drills.some((q) => q.id === id), `${l.id} ${id}`).toBe(true);
    }
  });
  it("gives each exercise its own id, a skill, and one right answer among different ones", () => {
    for (const l of lessons) {
      const ids = [...l.drills, ...l.questions].map((q) => q.id);
      expect(new Set(ids).size, l.id).toBe(ids.length);
      for (const q of l.drills) {
        expect(q.skill, `${l.id} ${q.id}`).toBeTruthy();
        if (q.type !== "single") continue;
        expect(q.options!.filter((o) => o.correct)).toHaveLength(1);
        expect(new Set(q.options!.map((o) => o.text)).size, `${l.id} ${q.id}`).toBe(q.options!.length);
      }
    }
  });
  it("sends no answer with the question", () => {
    for (const q of lessons.flatMap((l) => l.drills)) {
      const sent = publicQuestion(q);
      expect(sent).not.toHaveProperty("answers");
      expect(JSON.stringify(sent)).not.toContain('"correct"');
      // A speaking exercise shows its sentence and meaning. For every other kind they would give the answer away.
      if (q.type !== "speak") { expect(sent).not.toHaveProperty("item"); expect(sent).not.toHaveProperty("explanation"); }
    }
  });
  it("does not make the right answer of a written question the longest", () => {
    const singles = lessons.flatMap((l) => l.drills).filter((q) => /^c\d+$/.test(q.id) && q.type === "single");
    const longest = singles.filter((q) => { const right = q.options!.find((o) => o.correct)!.text.length; return q.options!.every((o) => o.correct || o.text.length < right); });
    if (singles.length) expect(longest.length / singles.length).toBeLessThan(0.45);
  });
});

describe("Arabic exercises", () => {
  it("are the same every time, so recorded answers keep their meaning", () => {
    const again = load("arabic");
    for (const l of Object.values(arabic.lessons)) expect(again.lessons[l.id]!.drills).toEqual(l.drills);
  });
  it("cover reading, listening and speaking in every stage", () => {
    for (const s of arabic.stages) {
      const skills = new Set(s.lessons.flatMap((id) => arabic.lessons[id]!.drills.map((q) => q.skill)));
      expect([...skills], s.title).toEqual(expect.arrayContaining(["reading", "listening", "speaking"]));
    }
  });
  it("mark their own answer right", () => {
    const answer = (q: Question) => (q.type === "single" ? q.options!.find((o) => o.correct)!.text : q.type === "order" ? q.words : q.type === "type" ? q.answers![0] : Object.fromEntries(q.pairs!));
    for (const q of Object.values(arabic.lessons).flatMap((l) => l.drills)) if (q.type !== "speak" && q.type !== "match") expect(isCorrect(q, answer(q) as never), q.id).toBe(true);
  });
  it("offer no two meanings that contain one another", () => {
    const plain = (t: string) => ` ${t.toLowerCase().replace(/\([^)]*\)/g, "").replace(/\b(a|an|the|to)\b/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim()} `;
    for (const q of Object.values(arabic.lessons).flatMap((l) => l.drills)) if (/^(lm|rm)-/.test(q.id)) {
      const o = q.options!.map((x) => plain(x.text));
      expect(o.some((x, i) => o.some((y, k) => i !== k && y.includes(x))), `${q.id} ${o.join("/")}`).toBe(false);
    }
  });
  it("never offer the correct reading among the misreadings", () => {
    for (const w of ["kitāb", "ḥaqība", "al-bayt"]) expect(misreadings(w, "x")).not.toContain(w);
  });
  it("do not ask anyone to recite, or a synthetic voice to read, a verse", () => {
    const l = arabic.lessons["two-classical-texts"]!;
    const verses = l.blocks.filter((b) => b.type === "breakdown").map((b) => b.arabic);
    expect(verses.length).toBeGreaterThan(0);
    for (const v of verses) { expect(v.silent).toBe(true); expect(l.drills.some((q) => q.item?.ar === v.ar)).toBe(false); expect(recordingOf(v.ar)).toBeUndefined(); }
  });
});

describe("recordings", () => {
  it("all exist, and every exercise that plays one names one that exists", () => {
    const dir = new URL("../../../../apps/web/public/adult-audio/", import.meta.url);
    expect((audio as string[]).filter((k) => !existsSync(new URL(`${k}.mp3`, dir)))).toEqual([]);
    const known = new Set(audio as string[]);
    expect(Object.values(arabic.lessons).flatMap((l) => l.drills).filter((q) => q.audio && !known.has(q.audio))).toEqual([]);
  });
  it("differ by voice", () => expect(audioKey("بَيْتٌ", "m")).not.toBe(audioKey("بَيْتٌ", "f")));
});

describe("mastery and grades", () => {
  const marks = (s: string, day = "2026-12-23") => [...s].map((c) => ({ correct: c === "1", day }));
  it("moves up with right answers and down with recent mistakes", () => {
    expect(mastery([]).level).toBe(0);
    expect(mastery(marks("000")).level).toBe(1);
    expect(mastery(marks("11")).level).toBe(2);
    expect(mastery(marks("111")).level).toBe(3);
    expect(mastery(marks("0001111")).percent!).toBeLessThan(mastery(marks("1111000")).percent!);
  });
  it("needs two days for mastery", () => {
    expect(mastery(marks("111111")).level).toBe(3);
    expect(mastery([...marks("111"), ...marks("111", "2026-12-20")]).level).toBe(4);
  });
  it("weighs the quiz at 60% and the mini quizzes at 40%", () => {
    expect(lessonGrade(null, { right: 5, total: 5 })).toBeNull();
    expect(lessonGrade(80, { right: 5, total: 10 })).toBe(68);
    expect(lessonGrade(80, { right: 0, total: 0 })).toBe(80);
    expect([95, 85, 75, 65, 20].map(letterGrade).join("")).toBe("ABCDE");
  });
});

describe("speaking score", () => {
  const s = "سَكَنْتُ فِي لَنْدَنَ";
  it("accepts the sentence as speech recognition writes it", () => {
    for (const heard of ["سكنت في لندن", "سكنتُ في لندن.", "سكنت فى لندن"]) expect(sayScore(s, heard).score).toBeGreaterThanOrEqual(90);
    expect(sayScore("كِتَابٌ", "كتابون").score).toBeGreaterThanOrEqual(SAY_PASS);
  });
  it("marks the words that were missing, and refuses something else", () => {
    const r = sayScore(s, "سكنت لندن");
    expect(r.words.map((w) => w.ok)).toEqual([true, false, true]);
    expect(sayScore(s, "شربت القهوة").score).toBeLessThan(SAY_PASS);
    expect(sayScore(s, "").score).toBe(0);
  });
});
