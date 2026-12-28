/** Adult course engine: what a course is once parsed. See docs/ADULT_COURSES.md for the authoring format. */

import type { Who } from "./voice";

/** A piece of Arabic with its generated transliteration (absent for deliberately unvowelled text). */
/** `who` is the speaker in a conversation; `silent` marks text that is never voiced or drilled (scripture). */
export type Arabic = { ar: string; tr?: string; who?: Who; silent?: boolean };

export type Skill = "reading" | "listening" | "speaking" | "vocabulary" | "grammar" | "concepts" | "applied";
/** A mini quiz inside a lesson: it comes after the block with this index. */
export type Stop = { after: number; questions: string[] };

export type Block =
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "p"; text: string }
  | { type: "list"; ordered: boolean; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "code"; lang: string; code: string }
  | { type: "callout"; kind: "note" | "pitfall" | "anchor" | "key" | "beyond"; title?: string; blocks: Block[] }
  | { type: "examples"; title?: string; /** Who opens the conversation this is part of. */ first?: Who; items: { arabic: Arabic; meaning: string; literal?: string }[] }
  | { type: "words"; title?: string; items: { arabic: Arabic; meaning: string; root?: string; note?: string }[] }
  | { type: "letters"; title?: string; items: { letter: string; name: Arabic; sound: string; tip: string }[] }
  | { type: "breakdown"; arabic: Arabic; meaning: string; words: { arabic: Arabic; gloss: string; analysis?: string }[] }
  | { type: "conj"; title?: string; rows: { label: string; arabic: Arabic; meaning: string }[] }
  | { type: "reveal"; prompt: string; blocks: Block[] };

export type QuestionType = "single" | "multi" | "type" | "match" | "order" | "speak";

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
  skill?: Skill;
  /** The recording to play, by key. */
  audio?: string;
  /** Arabic shown large above the answers. */
  show?: string;
  /** speak: the Arabic is hidden until it has been said, so it has to come from memory. */
  recall?: boolean;
  /** The Arabic being practised, shown (and voiced) with the result. For "speak" it is what to say. */
  item?: Arabic;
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
  /** Mini quizzes, and every question they can draw on. */
  stops: Stop[];
  drills: Question[];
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
  /** Listening stories and speaking scenes, each a file of its own that belongs to a stage. */
  library?: string[];
};

export type Line = { arabic: Arabic; meaning: string };
/** One turn of a conversation: what the other person says, and what the learner may answer. */
export type Turn = { id: string; line: Line; replies: (Line & { to: string })[] };
/** Something to listen to or to act out. Conversations inside lessons are offered as stories too. */
export type Talk = {
  id: string;
  kind: "story" | "scene";
  stage: string;
  title: string;
  summary: string;
  /** The lesson it comes from, when it is part of one. */
  lesson?: string;
  lines: Line[];
  turns: Turn[];
  questions: Question[];
  /** Exercises made from its lines. */
  drills: Question[];
};

export type Course = Manifest & { lessons: Record<string, Lesson>; talks: Record<string, Talk> };

export const PASS_PERCENT = 70;
