import type { Skill } from "./types";

export const ARABIC_SKILLS: Skill[] = ["reading", "listening", "speaking", "vocabulary", "grammar"];
export const OTHER_SKILLS: Skill[] = ["concepts", "applied"];
export const SKILL_NAMES: Record<Skill, string> = { reading: "Reading", listening: "Listening", speaking: "Speaking", vocabulary: "Vocabulary", grammar: "Grammar", concepts: "Concepts", applied: "Applying it" };

export type Level = 0 | 1 | 2 | 3 | 4;
export const LEVEL_NAMES = ["Not started", "Beginning", "Developing", "Secure", "Mastered"] as const;

export type Mark = { correct: boolean; day: string };
/**
 * How well one skill is known, from its answers, newest first. Recent answers count for more, so a level can fall as well
 * as rise. "Mastered" needs success on two different days: getting it right twice in one sitting is not yet knowing it.
 */
export function mastery(marks: Mark[]): { level: Level; percent: number | null; answers: number } {
  if (!marks.length) return { level: 0, percent: null, answers: 0 };
  let sum = 0, weight = 0;
  marks.slice(0, 12).forEach((m, i) => { const w = 0.85 ** i; weight += w; if (m.correct) sum += w; });
  const percent = Math.round((100 * sum) / weight);
  const days = new Set(marks.filter((m) => m.correct).map((m) => m.day)).size;
  const level: Level = percent < 50 ? 1 : percent < 80 || marks.length < 3 ? 2 : percent >= 90 && marks.length >= 5 && days >= 2 ? 4 : 3;
  return { level, percent, answers: marks.length };
}

export const PRACTICE_WEIGHT = 0.4;
/** A lesson's mark out of 100: 60% the best full quiz, 40% the mini quizzes (each question by its latest answer). */
export function lessonGrade(quizBest: number | null, practice: { right: number; total: number }): number | null {
  if (quizBest === null) return null;
  if (!practice.total) return quizBest;
  return Math.round((1 - PRACTICE_WEIGHT) * quizBest + PRACTICE_WEIGHT * ((100 * practice.right) / practice.total));
}
export const letterGrade = (n: number) => (n >= 90 ? "A" : n >= 80 ? "B" : n >= 70 ? "C" : n >= 60 ? "D" : "E");
