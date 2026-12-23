// Mini quizzes, speaking, practice sessions and the progress page. Every answer is recorded in adult_answers.
import { Hono } from "hono";
import { z } from "zod";
import {
  ARABIC_SKILLS, OTHER_SKILLS, SAY_PASS, hash, isCorrect, lessonGrade, letterGrade, mastery, publicQuestion, sayScore, solution,
  type Course, type Lesson, type Mark, type Question, type Skill,
} from "@lms/schema/adult";
import { canSpend } from "../lib/budget";
import { fail, parseBody } from "../lib/http";
import { recordUsage } from "../lib/usage";
import { todayIn } from "../lib/visibility";
import { takeDailyAllowance } from "../lib/ai";
import type { AdultEnv, AdultUser } from "./auth";
import { getCourse } from "./store";
import { answerSchema, find, outline, progressFor, refuse, touch } from "./study";

export const practiceRoutes = new Hono<AdultEnv>();

const skillsOf = (course: Course): Skill[] => (course.language === "ar" ? ARABIC_SKILLS : OTHER_SKILLS);
const sourceSchema = z.enum(["mini", "practice"]);
export const questionOf = (lesson: Lesson, id: string): Question | undefined => lesson.drills.find((q) => q.id === id) ?? lesson.questions.find((q) => q.id === id);

type Row = { lesson: string; question: string; skill: Skill; source: string; correct: number; item: string | null; seconds: number; day: string };
const HISTORY = 6000;

/** This learner's answers in one course, newest first. */
export async function answersIn(db: D1Database, userId: string, course: string): Promise<Row[]> {
  return (await db.prepare(`SELECT lesson, question, skill, source, correct, item, seconds, day FROM adult_answers WHERE user_id = ? AND course = ? ORDER BY id DESC LIMIT ${HISTORY}`).bind(userId, course).all<Row>()).results;
}

export function recordAnswer(db: D1Database, a: { userId: string; course: string; lesson: string; q: Question; source: "mini" | "practice" | "quiz"; correct: boolean; score?: number; seconds?: number; day: string }) {
  return db
    .prepare("INSERT INTO adult_answers (user_id, course, lesson, question, skill, source, correct, score, item, seconds, day, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
    .bind(a.userId, a.course, a.lesson, a.q.id, a.q.skill ?? "concepts", a.source, a.correct ? 1 : 0, a.score ?? null, a.q.item?.ar ?? null, Math.min(180, Math.max(0, Math.round(a.seconds ?? 0))), a.day, new Date().toISOString());
}

/** For each question the learner has met, whether the latest answer was right. */
export const latest = (rows: { question: string; correct: number }[]): Map<string, boolean> => {
  const out = new Map<string, boolean>();
  for (const r of rows) if (!out.has(r.question)) out.set(r.question, !!r.correct);
  return out;
};
export function practiceMark(lesson: Lesson, last: Map<string, boolean>) {
  const ids = [...new Set(lesson.stops.flatMap((s) => s.questions))];
  return { right: ids.filter((id) => last.get(id)).length, tried: ids.filter((id) => last.has(id)).length, total: ids.length };
}

/** Marks one answer in a mini quiz or practice session and records it. `self` is used when a recording could not be checked by machine. */
practiceRoutes.post("/courses/:course/lessons/:lesson/answer", async (c) => {
  const user = c.get("adult");
  const { id, answer, self, source, seconds } = await parseBody(c, z.object({ id: z.string().max(24), answer: answerSchema.optional(), self: z.boolean().optional(), source: sourceSchema, seconds: z.number().min(0).max(1e6).default(0) }));
  const r = await find(c.env.DB, user, c.req.param("course"), c.req.param("lesson"));
  if ("error" in r) return refuse(c, r.error!);
  const q = questionOf(r.lesson, id);
  if (!q) return fail(c, 404, "not_found");
  const correct = q.type === "speak" ? self === true : isCorrect(q, answer);
  const day = todayIn(c.env.TIMEZONE);
  await recordAnswer(c.env.DB, { userId: user.id, course: r.course.slug, lesson: r.lesson.id, q, source, correct, seconds, day }).run();
  if (correct && r.lesson.questions.includes(q)) await c.env.DB.prepare("DELETE FROM adult_missed WHERE user_id = ? AND course = ? AND lesson = ? AND question = ?").bind(user.id, r.course.slug, r.lesson.id, id).run();
  await touch(c.env.DB, user.id, day);
  return c.json({ id, correct, ...solution(q) });
});

export const SAY_MODEL = "@cf/openai/whisper-large-v3-turbo";
const SAY_PER_DAY = 150;
const MAX_AUDIO = 700_000; // about 20 seconds of 16 kHz speech

function base64(bytes: Uint8Array): string {
  let s = "";
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s);
}

/** Listens to a recording and compares it with the sentence. The recording is not kept. */
practiceRoutes.post("/courses/:course/lessons/:lesson/say/:id", async (c) => {
  const user = c.get("adult");
  const r = await find(c.env.DB, user, c.req.param("course"), c.req.param("lesson"));
  if ("error" in r) return refuse(c, r.error!);
  const q = questionOf(r.lesson, c.req.param("id"));
  if (!q?.item || q.type !== "speak") return fail(c, 404, "not_found");
  const source = sourceSchema.catch("mini").parse(c.req.query("source"));
  const audio = new Uint8Array(await c.req.arrayBuffer());
  if (audio.byteLength > MAX_AUDIO) return fail(c, 400, "too_long", "That was too long. Say just the sentence.");
  if (audio.byteLength < 6000) return fail(c, 422, "nothing_heard", "Nothing was heard. Try again, a little louder.");
  const day = todayIn(c.env.TIMEZONE);
  const seconds = Math.max(1, Math.round(audio.byteLength / 32_000));
  // Without the recogniser the learner compares the two recordings and marks themselves.
  if (!c.env.AI || !(await canSpend(c.env.DB, seconds)) || !(await takeDailyAllowance(c.env.SESSIONS, `adult-say:${user.id}`, day, SAY_PER_DAY))) return fail(c, 503, "listen_off", "Automatic checking is not available just now. Compare your recording and mark it yourself.");
  let heard = "";
  try {
    const out = (await c.env.AI.run(SAY_MODEL as never, { audio: base64(audio), language: "ar", task: "transcribe" } as never)) as { text?: unknown };
    await recordUsage(c.env.DB, { kind: "listen", model: SAY_MODEL, characters: seconds });
    heard = typeof out?.text === "string" ? out.text.trim().slice(0, 300) : "";
  } catch (e) {
    console.error("speech recognition failed", e);
    return fail(c, 503, "listen_off", "Automatic checking did not work this time. Compare your recording and mark it yourself.");
  }
  if (!/[\u0621-\u064A\d]/.test(heard)) return fail(c, 422, "nothing_heard", "No Arabic was heard. Try again, a little louder and closer to the microphone.");
  const { score, words } = sayScore(q.item.ar, heard);
  const correct = score >= SAY_PASS;
  await recordAnswer(c.env.DB, { userId: user.id, course: r.course.slug, lesson: r.lesson.id, q, source, correct, score, seconds, day }).run();
  await touch(c.env.DB, user.id, day);
  return c.json({ id: q.id, correct, score, heard, words, ...solution(q) });
});

const SESSION = 10;
const MIX: Partial<Record<Skill, number>> = { listening: 3, speaking: 2, reading: 2, vocabulary: 2, grammar: 1, concepts: 6, applied: 4 };

/** Ten questions chosen from lessons already begun: what went wrong last time, then what is new, then what is oldest. */
practiceRoutes.get("/courses/:course/practice", async (c) => {
  const user = c.get("adult");
  const course = await getCourse(c.env.DB, c.req.param("course"));
  if (!course) return fail(c, 404, "not_found");
  const want = c.req.query("skill") as Skill | undefined, only = c.req.query("lesson");
  const progress = await progressFor(c.env.DB, user.id, course.slug);
  const open = outline(course, progress, user).flatMap((s) => s.lessons).filter((l) => l.open);
  const begun = open.filter((l) => l.status);
  const chosen = only ? open.filter((l) => l.id === only) : begun.length ? begun : open.slice(0, 1);
  const rows = await answersIn(c.env.DB, user.id, course.slug);
  const seen = new Map<string, Row>();
  for (const r of rows) if (!seen.has(`${r.lesson}/${r.question}`)) seen.set(`${r.lesson}/${r.question}`, r);
  const today = Date.parse(`${todayIn(c.env.TIMEZONE)}T00:00:00Z`);
  const salt = crypto.randomUUID();
  const ranked = chosen.flatMap((l) => {
    const lesson = course.lessons[l.id]!;
    // A checkpoint is an exam, so its questions are not given away in practice until it is passed.
    const qs = [...lesson.drills, ...(lesson.kind === "lesson" || l.status === "done" ? lesson.questions : [])];
    return qs.filter((q) => !want || q.skill === want).map((q) => {
      const last = seen.get(`${l.id}/${q.id}`);
      const need = !last ? 1.4 : !last.correct ? 3 : Math.min(2, (today - Date.parse(`${last.day}T00:00:00Z`)) / 86_400_000 / 4);
      return { q, l, rank: need + (parseInt(hash(`${salt}${l.id}${q.id}`).slice(-4), 36) / 36 ** 4) * 1.2 };
    });
  }).sort((a, b) => b.rank - a.rank);
  const out: typeof ranked = [];
  const items = new Set<string>(), count: Partial<Record<Skill, number>> = {};
  for (const strict of [true, false]) for (const x of ranked) {
    if (out.length >= SESSION) break;
    const skill = x.q.skill ?? "concepts", item = x.q.item?.ar ?? x.q.id;
    if (out.includes(x) || items.has(item) || (strict && !want && (count[skill] ?? 0) >= (MIX[skill] ?? 2))) continue;
    items.add(item); count[skill] = (count[skill] ?? 0) + 1; out.push(x);
  }
  // Speaking last, so the microphone comes out once.
  out.sort((a, b) => Number(a.q.type === "speak") - Number(b.q.type === "speak"));
  return c.json({ course: { slug: course.slug, title: course.title, language: course.language ?? null }, questions: out.map(({ q, l }) => ({ lesson: l.id, lessonTitle: l.title, ...publicQuestion(q) })) });
});

/** Skill levels for a whole course, from its answers. */
export function skillLevels(course: Course, rows: { skill: Skill; correct: number; day: string }[]) {
  return skillsOf(course).map((skill) => ({ skill, ...mastery(rows.filter((r) => r.skill === skill).map((r): Mark => ({ correct: !!r.correct, day: r.day }))) }));
}

practiceRoutes.get("/courses/:course/progress", async (c) => {
  const user = c.get("adult");
  const course = await getCourse(c.env.DB, c.req.param("course"));
  if (!course) return fail(c, 404, "not_found");
  const [progress, rows] = await Promise.all([progressFor(c.env.DB, user.id, course.slug), answersIn(c.env.DB, user.id, course.slug)]);
  const skills = skillsOf(course);
  const stages = outline(course, progress, user).map((s) => ({
    title: s.title,
    lessons: s.lessons.map((l) => {
      const lesson = course.lessons[l.id]!;
      const mine = rows.filter((r) => r.lesson === l.id);
      const practice = practiceMark(lesson, latest(mine));
      const have = new Set([...lesson.drills, ...lesson.questions].map((q) => q.skill));
      return {
        id: l.id, title: l.title, kind: l.kind, open: l.open, status: l.status, quiz: l.best, practice, grade: lessonGrade(l.best, practice),
        cells: skills.map((skill) => (have.has(skill) ? mastery(mine.filter((r) => r.skill === skill).map((r) => ({ correct: !!r.correct, day: r.day }))) : null)),
      };
    }),
  }));
  const graded = stages.flatMap((s) => s.lessons).filter((l) => l.grade !== null);
  const grade = graded.length ? Math.round(graded.reduce((n, l) => n + l.grade!, 0) / graded.length) : null;
  const today = todayIn(c.env.TIMEZONE);
  const byDay = new Map<string, { right: number; wrong: number }>();
  for (const r of rows) { const d = byDay.get(r.day) ?? { right: 0, wrong: 0 }; if (r.correct) d.right++; else d.wrong++; byDay.set(r.day, d); }
  const last = new Map<string, Row & { misses: number }>();
  for (const r of rows) if (r.item) { const k = `${r.lesson}/${r.item}`; const x = last.get(k); if (!x) last.set(k, { ...r, misses: r.correct ? 0 : 1 }); else if (!r.correct) x.misses++; }
  const meaning = (r: Row) => course.lessons[r.lesson]?.drills.find((q) => q.item?.ar === r.item && q.explanation)?.explanation ?? "";
  return c.json({
    course: { slug: course.slug, title: course.title, language: course.language ?? null },
    skills: skillLevels(course, rows), stages,
    grade, letter: grade === null ? null : letterGrade(grade), graded: graded.length,
    answers: rows.length, right: rows.filter((r) => r.correct).length, minutes: Math.round(rows.reduce((n, r) => n + r.seconds, 0) / 60),
    days: Array.from({ length: 28 }, (_, i) => { const day = new Date(Date.parse(`${today}T00:00:00Z`) - (27 - i) * 86_400_000).toISOString().slice(0, 10); return { day, ...(byDay.get(day) ?? { right: 0, wrong: 0 }) }; }),
    weak: [...last.values()].filter((r) => !r.correct && course.lessons[r.lesson]).sort((a, b) => b.misses - a.misses).slice(0, 12).map((r) => ({ lesson: r.lesson, title: course.lessons[r.lesson]!.title, item: r.item!, skill: r.skill, misses: r.misses, meaning: meaning(r) })),
  });
});
