import type { Lesson, LessonKind, Level, PublicQuestion, Skill, Solution, Talk } from "@lms/schema/adult";

export type Settings = { theme: "light" | "sepia" | "dark" | "system"; textSize: number; arabicSize: number; harakat: boolean; translit: boolean; unlockAll: boolean; fullText: boolean; course: string; goal: number };
export type AdultUser = { id: string; username: string; displayName: string; canManage: boolean; settings: Settings };

export type OutlineLesson = { id: string; title: string; summary: string; kind: LessonKind; minutes: number; status: "started" | "done" | null; best: number | null; open: boolean };
export type OutlineStage = { id: string; title: string; summary: string; open: boolean; lessons: OutlineLesson[] };
export type CourseView = {
  course: { slug: string; title: string; subtitle: string; description: string; language: "ar" | null; accent: string | null; gating: "sequential" | "open" };
  stages: OutlineStage[]; total: number; done: number; next: OutlineLesson | null;
};
export type LessonRef = { id: string; title: string; open: boolean } | null;
export type LessonView = {
  course: { slug: string; title: string; language: "ar" | null; accent: string | null };
  stage: string;
  lesson: Omit<Lesson, "questions" | "drills" | "stops">;
  questions: PublicQuestion[];
  stops: { after: number; questions: (PublicQuestion & { last: boolean | null })[] }[];
  practice: { right: number; tried: number; total: number }; grade: number | null;
  missed: string[];
  note: string; bookmarked: boolean; status: "started" | "done" | null; best: number | null;
  prev: LessonRef; next: LessonRef;
  outline: { id: string; title: string; status: "started" | "done" | null; kind: LessonKind; open: boolean }[];
};
export type SkillLevel = { skill: Skill; level: Level; percent: number | null; answers: number };
export type Checked = { id: string; correct: boolean } & Solution;
export type Named = { course: string; lesson: string; courseTitle: string; title: string };
export type Dashboard = {
  today: string; streak: number; week: { day: string; active: boolean }[]; due: number; answeredToday: number; accuracy: number | null; answered: number;
  courses: { slug: string; title: string; subtitle: string; accent: string | null; language: "ar" | null; total: number; done: number; accuracy: number | null; stages: { title: string; total: number; done: number; open: boolean }[]; next: OutlineLesson | null; lastActivity: string | null; skills: SkillLevel[] }[];
  recent: (Named & { correct: number; total: number; mode: "full" | "missed"; at: string })[];
  missed: (Named & { count: number })[];
  bookmarks: Named[];
};
export type Tally = { right: number; total: number; percent: number | null };
export type SoundState = { id: string; hard: string; easy: string; title: string; tip: string; hear: Tally; say: Tally; status: "new" | "weak" | "shaky" | "good"; met: boolean };
export type Spot = { kind: "sound" | "words" | "topic" | "skill"; focus: string; title: string; detail: string; percent: number | null };
export type Weak = {
  sounds: SoundState[]; spots: Spot[];
  items: { item: string; lesson: string; title: string; meaning: string; arabic: boolean; skills: Skill[]; right: number; wrong: number }[];
  topics: { lesson: string; title: string; percent: number; answers: number }[];
};
export type Part = { id: string; title: string; count: number };
export type SessionQuestion = PublicQuestion & { part: string; where: "lessons" | "talks" | "ear"; owner: string; from: string };
export type SessionData = { course: { slug: string; title: string; language: "ar" | null }; focus: string | null; count: number; minutes: number; parts: Part[]; questions: SessionQuestion[] };
export type TalkCard = { id: string; kind: "story" | "scene"; stage: string; title: string; summary: string; lines: number; status: "started" | "done" | null; best: number | null; heard: boolean };
export type Talks = { stages: { id: string; title: string }[]; talks: TalkCard[]; next: { story: TalkCard | null; scene: TalkCard | null }; sounds: SoundState[] };
export type TalkView = { course: { slug: string; title: string }; talk: Omit<Talk, "questions" | "drills">; status: "started" | "done" | null; best: number | null; questions: PublicQuestion[]; say: (string | null)[] };
export type Day = { day: string; listening: number; speaking: number; other: number };
export type Coach = { session: { count: number; minutes: number; parts: Part[] }; done: number; days: Day[]; spots: Spot[]; begun: number; next: Talks["next"] | null };
export type { PublicQuestion, Solution };
/** `short` is the name the course menu shows. */
export type CourseCard = { slug: string; title: string; short: string; subtitle: string; description: string; language: "ar" | null; total: number; done: number };
