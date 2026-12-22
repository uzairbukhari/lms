/** Adult course engine: what a course is once parsed. See docs/ADULT_COURSES.md for the authoring format. */

/** A piece of Arabic with its generated transliteration (absent for deliberately unvowelled text). */
export type Arabic = { ar: string; tr?: string };

export type Block =
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "p"; text: string }
  | { type: "list"; ordered: boolean; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "code"; lang: string; code: string }
  | { type: "callout"; kind: "note" | "pitfall" | "anchor" | "key" | "beyond"; title?: string; blocks: Block[] }
  | { type: "examples"; title?: string; items: { arabic: Arabic; meaning: string; literal?: string }[] }
  | { type: "words"; title?: string; items: { arabic: Arabic; meaning: string; root?: string; note?: string }[] }
  | { type: "letters"; title?: string; items: { letter: string; name: Arabic; sound: string; tip: string }[] }
  | { type: "breakdown"; arabic: Arabic; meaning: string; words: { arabic: Arabic; gloss: string; analysis?: string }[] }
  | { type: "conj"; title?: string; rows: { label: string; arabic: Arabic; meaning: string }[] }
  | { type: "reveal"; prompt: string; blocks: Block[] };

export type QuestionType = "single" | "multi" | "type" | "match" | "order";

export type Question = {
  id: string;
  type: QuestionType;
  prompt: string;
  /** The case a scenario question is about. */
  context?: string;
  options?: { text: string; correct: boolean; why?: string }[];
  /** type: any of these is accepted. */
  answers?: string[];
  pairs?: [string, string][];
  /** order: the words in the right order, plus wrong words to mix in. */
  words?: string[];
  extra?: string[];
  explanation?: string;
};

export type Card = { front: string; back: string };

export type LessonKind = "lesson" | "checkpoint" | "capstone";

export type Lesson = {
  id: string;
  kind: LessonKind;
  title: string;
  summary: string;
  minutes: number;
  objectives: string[];
  blocks: Block[];
  questions: Question[];
  cards: Card[];
};

export type Stage = { id: string; title: string; summary: string; lessons: string[] };

export type Manifest = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  /** "ar" turns on the Arabic reading tools. */
  language?: "ar";
  /** sequential: a stage opens when the previous stage's checkpoint is passed. */
  gating: "sequential" | "open";
  accent?: string;
  stages: Stage[];
};

export type Course = Manifest & { lessons: Record<string, Lesson> };

export const PASS_PERCENT = 70;
