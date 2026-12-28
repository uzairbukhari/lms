// What is remembered, item by item. Every answer moves the item it was about: right answers push its next appearance
// further away, a wrong one brings it back straight away.
import { schedule, type CardState } from "./srs";
import type { Question } from "./types";

export type Memory = CardState & { right: number; wrong: number };
export const NEW_MEMORY: Memory = { intervalDays: 0, ease: 2.5, reps: 0, lapses: 0, right: 0, wrong: 0 };

/** The name under which an answer is remembered: the Arabic itself, or the question where there is none. */
export const memoryKey = (lesson: string, q: Pick<Question, "id" | "item">) => q.item?.ar ?? `${lesson}/${q.id}`;

/**
 * The state after an answer. Getting something right again before it is due shows nothing new about memory, so only the
 * tally changes. Speech that only just passed counts as hard.
 */
export function remember(m: Memory, a: { correct: boolean; due: boolean; score?: number }): Memory {
  const tally = { right: m.right + (a.correct ? 1 : 0), wrong: m.wrong + (a.correct ? 0 : 1) };
  if (a.correct && !a.due) return { ...m, ...tally };
  return { ...schedule(m, !a.correct ? "again" : a.score !== undefined && a.score < 85 ? "hard" : "good"), ...tally };
}

/** Something keeps going wrong: missed at least twice, and not yet right often enough since to trust it. */
export const isLeech = (m: Pick<Memory, "right" | "wrong" | "reps">) => m.wrong >= 2 && m.reps < 3 && m.wrong * 2 >= m.right;
