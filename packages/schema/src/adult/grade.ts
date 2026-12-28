import { ARABIC_RANGE, stripHarakat } from "./translit";
import type { Question } from "./types";

/** What the browser sends for one question: option texts, a typed string, pairs as right-hand sides, or words in order. */
export type Answer = string | string[] | undefined;

/** Forgiving comparison for typed answers: case, punctuation, spacing, Latin diacritics and Arabic vowels are ignored. */
export function normaliseAnswer(s: string): string {
  return stripHarakat(s.normalize("NFC"))
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[ʾʿ'’`ʼ]/g, "")
    .replace(/[-‐–—]/g, " ")
    .replace(/[.,!?;:"“”()؟،؛]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

const sameSet = (a: string[], b: string[]) => a.length === b.length && [...a].sort().join("\u0000") === [...b].sort().join("\u0000");

export function isCorrect(q: Question, answer: Answer): boolean {
  if (answer === undefined) return false;
  const list = Array.isArray(answer) ? answer : [answer];
  switch (q.type) {
    case "single":
    case "multi":
      return sameSet(list, q.options!.filter((o) => o.correct).map((o) => o.text));
    case "type": {
      const given = normaliseAnswer(list[0] ?? "");
      return !!given && q.answers!.some((a) => normaliseAnswer(a) === given);
    }
    case "match":
      return list.length === q.pairs!.length && q.pairs!.every((p, i) => list[i] === p[1]);
    case "order":
      return list.join(" ") === q.words!.join(" ");
    case "speak":
      return false; // graded from the recording, see say.ts
  }
}

/** The question as sent before answering: nothing that gives the answer away. Order is shuffled by `pick`. */
export function publicQuestion(q: Question, pick: () => number = Math.random) {
  const shuffle = <T,>(xs: T[]) => xs.map((x) => [pick(), x] as const).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  return {
    id: q.id,
    type: q.type,
    prompt: q.prompt,
    ...(q.context ? { context: q.context } : {}),
    ...(q.skill ? { skill: q.skill } : {}),
    ...(q.audio ? { audio: q.audio } : {}),
    ...(q.show ? { show: q.show } : {}),
    ...(q.type === "speak" ? { item: q.item, explanation: q.explanation } : {}),
    ...(q.recall ? { recall: true } : {}),
    // Shows the on-screen Arabic keyboard.
    ...(q.answers && ARABIC_RANGE.test(q.answers[0]!) ? { arabic: true } : {}),
    ...(q.options ? { options: shuffle(q.options.map((o) => o.text)) } : {}),
    ...(q.pairs ? { left: q.pairs.map((p) => p[0]), right: shuffle(q.pairs.map((p) => p[1])) } : {}),
    ...(q.words ? { words: shuffle([...q.words, ...(q.extra ?? [])]) } : {}),
  };
}
export type PublicQuestion = ReturnType<typeof publicQuestion>;

/** The answer and the reasons, sent after grading. */
export function solution(q: Question) {
  return {
    ...(q.options ? { options: q.options } : {}),
    ...(q.answers ? { answers: q.answers } : {}),
    ...(q.pairs ? { pairs: q.pairs } : {}),
    ...(q.words ? { words: q.words } : {}),
    ...(q.explanation ? { explanation: q.explanation } : {}),
    ...(q.item ? { item: q.item } : {}),
  };
}
export type Solution = ReturnType<typeof solution>;
