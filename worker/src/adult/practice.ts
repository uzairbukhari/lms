// Marking answers and listening to speech, wherever an exercise comes from, and the progress page.
import { Hono, type Context } from "hono";
import { z } from "zod";
import {
  ARABIC_RANGE, ARABIC_SKILLS, NEW_MEMORY, OTHER_SKILLS, SAY_PASS, hash, isCorrect, lessonGrade, letterGrade, mastery, memoryKey, mixedUp, normaliseAnswer, remember, sayScore, solution, soundById, soundDrills, soundsIn,
  type Answer, type Course, type Lesson, type Mark, type Memory, type Question, type Skill,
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

export type Row = { lesson: string; question: string; skill: Skill; source: string; correct: number; item: string | null; seconds: number; day: string };
const HISTORY = 6000;

/** This learner's answers in one course, newest first. */
export async function answersIn(db: D1Database, userId: string, course: string): Promise<Row[]> {
  return (await db.prepare(`SELECT lesson, question, skill, source, correct, item, seconds, day FROM adult_answers WHERE user_id = ? AND course = ? ORDER BY id DESC LIMIT ${HISTORY}`).bind(userId, course).all<Row>()).results;
}

export type Answered = { owner: string; q: Question; source: "mini" | "practice" | "quiz"; correct: boolean; answer?: Answer; heard?: string; score?: number; seconds?: number; sound?: string };

/** What an answer says about single sounds: which were told apart or said clearly, and which were not. */
export function soundsOf(a: Pick<Answered, "q" | "correct" | "answer" | "heard" | "sound">): { sound: string; mode: "hear" | "say"; right: boolean }[] {
  const { q } = a, want = q.item?.ar;
  if (!want) return [];
  if (q.type === "speak") {
    if (a.heard === undefined) return a.sound ? [{ sound: a.sound, mode: "say", right: a.correct }] : [];
    const said = a.heard.split(/\s+/), bare = said.map(normaliseAnswer), out = new Map<string, boolean>();
    for (const w of want.split(/\s+/)) {
      if (bare.includes(normaliseAnswer(w))) { for (const s of soundsIn(w)) if (!out.has(s)) out.set(s, true); }
      else for (const s of new Set(said.flatMap((x) => mixedUp(w, x)))) out.set(s, false);
    }
    return [...out].map(([sound, right]) => ({ sound, mode: "say", right }));
  }
  if (q.skill !== "listening") return [];
  if (a.sound) return [{ sound: a.sound, mode: "hear", right: a.correct }];
  const text = (s: string) => s.replace(/[{}~]/g, "");
  const wrong = (q.options ?? []).filter((o) => !o.correct && ARABIC_RANGE.test(o.text)).map((o) => text(o.text));
  const given = typeof a.answer === "string" ? text(a.answer) : "";
  const sounds = a.correct ? (q.type === "type" ? soundsIn(want).filter((s) => s !== "double") : wrong.flatMap((w) => mixedUp(want, w))) : ARABIC_RANGE.test(given) ? mixedUp(want, given) : [];
  return [...new Set(sounds)].map((sound) => ({ sound, mode: "hear", right: a.correct }));
}

const later = (day: string, days: number) => new Date(Date.parse(`${day}T00:00:00Z`) + days * 86_400_000).toISOString().slice(0, 10);

/** The statements that record some answers: the answers themselves, when each thing should come back, and the sounds. */
export async function recordAnswers(db: D1Database, userId: string, course: string, day: string, answers: Answered[]): Promise<D1PreparedStatement[]> {
  const at = new Date().toISOString();
  const keyed = answers.map((a) => ({ ...a, key: memoryKey(a.owner, a.q), skill: a.q.skill ?? ("concepts" as Skill) }));
  const known = new Map<string, Memory & { due: string }>();
  const keys = [...new Set(keyed.map((a) => a.key))];
  for (let i = 0; i < keys.length; i += 80) {
    const part = keys.slice(i, i + 80);
    const { results } = await db.prepare(`SELECT item, skill, due_on, interval_days, ease, reps, lapses, right, wrong FROM adult_memory WHERE user_id = ? AND course = ? AND item IN (${part.map(() => "?").join(",")})`).bind(userId, course, ...part)
      .all<{ item: string; skill: string; due_on: string; interval_days: number; ease: number; reps: number; lapses: number; right: number; wrong: number }>();
    for (const r of results) known.set(`${r.skill} ${r.item}`, { intervalDays: r.interval_days, ease: r.ease, reps: r.reps, lapses: r.lapses, right: r.right, wrong: r.wrong, due: r.due_on });
  }
  const out: D1PreparedStatement[] = [];
  for (const a of keyed) {
    const k = `${a.skill} ${a.key}`, before = known.get(k);
    const m = remember(before ?? NEW_MEMORY, { correct: a.correct, due: !before || before.due <= day, score: a.score });
    const due = a.correct && before && before.due > day ? before.due : later(day, m.intervalDays);
    known.set(k, { ...m, due });
    out.push(
      db.prepare("INSERT INTO adult_answers (user_id, course, lesson, question, skill, source, correct, score, item, seconds, day, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
        .bind(userId, course, a.owner, a.q.id, a.skill, a.source, a.correct ? 1 : 0, a.score ?? null, a.q.item?.ar ?? null, Math.min(180, Math.max(0, Math.round(a.seconds ?? 0))), day, at),
      db.prepare(`INSERT INTO adult_memory (user_id, course, item, skill, lesson, due_on, interval_days, ease, reps, lapses, right, wrong, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT (user_id, course, item, skill) DO UPDATE SET lesson = excluded.lesson, due_on = excluded.due_on, interval_days = excluded.interval_days, ease = excluded.ease, reps = excluded.reps, lapses = excluded.lapses, right = excluded.right, wrong = excluded.wrong, updated_at = excluded.updated_at`)
        .bind(userId, course, a.key, a.skill, a.owner, due, m.intervalDays, m.ease, m.reps, m.lapses, m.right, m.wrong, at),
      ...soundsOf(a).map((s) =>
        db.prepare("INSERT INTO adult_sounds (user_id, course, sound, mode, day, right, wrong) VALUES (?, ?, ?, ?, ?, ?, ?) ON CONFLICT (user_id, course, sound, mode, day) DO UPDATE SET right = right + excluded.right, wrong = wrong + excluded.wrong")
          .bind(userId, course, s.sound, s.mode, day, s.right ? 1 : 0, s.right ? 0 : 1)),
    );
  }
  return out;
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

/** Where an exercise lives: in a lesson, in a story or scene, or in the ear training for one sound. */
async function exercise(c: Context<AdultEnv>, id: string) {
  const { course: slug = "", where = "", owner = "" } = c.req.param() as Record<string, string>;
  const user = c.get("adult");
  if (where === "lessons") {
    const r = await find(c.env.DB, user, slug, owner);
    if ("error" in r) return { refused: refuse(c, r.error!) };
    const q = questionOf(r.lesson, id);
    return q ? { course: r.course, owner, q, lesson: r.lesson, sound: undefined } : { refused: fail(c, 404, "not_found") };
  }
  const course = await getCourse(c.env.DB, slug), talk = course?.talks[owner], sound = where === "ear" && course?.language === "ar" ? soundById(owner) : undefined;
  const q = where === "talks" ? [...(talk?.questions ?? []), ...(talk?.drills ?? [])].find((x) => x.id === id) : sound && soundDrills(sound).find((x) => x.id === id);
  return course && q ? { course, owner: sound ? `ear:${sound.id}` : owner, q, lesson: undefined, sound: sound?.id } : { refused: fail(c, 404, "not_found") };
}

const WHERE = ":where{lessons|talks|ear}";
/** Marks one answer and records it. `self` is used when a recording could not be checked by machine. */
practiceRoutes.post(`/courses/:course/${WHERE}/:owner/answer`, async (c) => {
  const user = c.get("adult");
  const { id, answer, self, source, seconds } = await parseBody(c, z.object({ id: z.string().max(24), answer: answerSchema.optional(), self: z.boolean().optional(), source: sourceSchema, seconds: z.number().min(0).max(1e6).default(0) }));
  const r = await exercise(c, id);
  if ("refused" in r) return r.refused!;
  const { q, course, owner } = r;
  const correct = q.type === "speak" ? self === true : isCorrect(q, answer);
  const day = todayIn(c.env.TIMEZONE);
  await c.env.DB.batch(await recordAnswers(c.env.DB, user.id, course.slug, day, [{ owner, q, source, correct, answer, seconds, sound: r.sound }]));
  if (correct && r.lesson?.questions.includes(q)) await c.env.DB.prepare("DELETE FROM adult_missed WHERE user_id = ? AND course = ? AND lesson = ? AND question = ?").bind(user.id, course.slug, owner, id).run();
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

/** Listens to a recording and writes down what was said. The recording is not kept. */
async function transcribe(c: Context<AdultEnv>): Promise<{ heard: string; seconds: number; day: string } | { refused: Response }> {
  const user = c.get("adult");
  const audio = new Uint8Array(await c.req.arrayBuffer());
  if (audio.byteLength > MAX_AUDIO) return { refused: fail(c, 400, "too_long", "That was too long. Say just the sentence.") };
  if (audio.byteLength < 6000) return { refused: fail(c, 422, "nothing_heard", "Nothing was heard. Try again, a little louder.") };
  const day = todayIn(c.env.TIMEZONE);
  const seconds = Math.max(1, Math.round(audio.byteLength / 32_000));
  // Without the recogniser the learner compares the two recordings and marks themselves.
  if (!c.env.AI || !(await canSpend(c.env.DB, seconds)) || !(await takeDailyAllowance(c.env.SESSIONS, `adult-say:${user.id}`, day, SAY_PER_DAY))) return { refused: fail(c, 503, "listen_off", "Automatic checking is not available just now. Compare your recording and mark it yourself.") };
  let heard = "";
  try {
    const out = (await c.env.AI.run(SAY_MODEL as never, { audio: base64(audio), language: "ar", task: "transcribe" } as never)) as { text?: unknown };
    await recordUsage(c.env.DB, { kind: "listen", model: SAY_MODEL, characters: seconds });
    heard = typeof out?.text === "string" ? out.text.trim().slice(0, 300) : "";
  } catch (e) {
    console.error("speech recognition failed", e);
    return { refused: fail(c, 503, "listen_off", "Automatic checking did not work this time. Compare your recording and mark it yourself.") };
  }
  if (!/[\u0621-\u064A\d]/.test(heard)) return { refused: fail(c, 422, "nothing_heard", "No Arabic was heard. Try again, a little louder and closer to the microphone.") };
  return { heard, seconds, day };
}

/** Compares a recording with the sentence it should be. */
practiceRoutes.post(`/courses/:course/${WHERE}/:owner/say/:id`, async (c) => {
  const user = c.get("adult");
  const r = await exercise(c, c.req.param("id"));
  if ("refused" in r) return r.refused!;
  const { q, course, owner } = r;
  if (!q.item || q.type !== "speak") return fail(c, 404, "not_found");
  const t = await transcribe(c);
  if ("refused" in t) return t.refused;
  const { score, words } = sayScore(q.item.ar, t.heard);
  const correct = score >= SAY_PASS;
  await c.env.DB.batch(await recordAnswers(c.env.DB, user.id, course.slug, t.day, [{ owner, q, source: sourceSchema.catch("mini").parse(c.req.query("source")), correct, score, heard: t.heard, seconds: t.seconds, sound: r.sound }]));
  await touch(c.env.DB, user.id, t.day);
  return c.json({ id: q.id, correct, score, heard: t.heard, words, ...solution(q) });
});

/** In a scene there may be more than one good reply: whichever is closest to what was said decides how it goes on. */
practiceRoutes.post("/courses/:course/talks/:talk/reply/:turn", async (c) => {
  const user = c.get("adult");
  const course = await getCourse(c.env.DB, c.req.param("course")), talk = course?.talks[c.req.param("talk")];
  const turn = talk?.turns.find((x) => x.id === c.req.param("turn"));
  if (!course || !talk || !turn) return fail(c, 404, "not_found");
  const t = await transcribe(c);
  if ("refused" in t) return t.refused;
  const best = turn.replies.map((r, reply) => ({ reply, ...sayScore(r.arabic.ar, t.heard) })).sort((a, b) => b.score - a.score)[0]!;
  const correct = best.score >= SAY_PASS, { arabic, meaning } = turn.replies[best.reply]!;
  const q: Question = { id: `sr-${hash(arabic.ar)}`, type: "speak", skill: "speaking", prompt: "", item: arabic, explanation: meaning };
  await c.env.DB.batch(await recordAnswers(c.env.DB, user.id, course.slug, t.day, [{ owner: talk.id, q, source: "practice", correct, score: best.score, heard: t.heard, seconds: t.seconds }]));
  await touch(c.env.DB, user.id, t.day);
  return c.json({ correct, heard: t.heard, ...best });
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
  return c.json({
    course: { slug: course.slug, title: course.title, language: course.language ?? null },
    skills: skillLevels(course, rows), stages,
    grade, letter: grade === null ? null : letterGrade(grade), graded: graded.length,
    answers: rows.length, right: rows.filter((r) => r.correct).length, minutes: Math.round(rows.reduce((n, r) => n + r.seconds, 0) / 60),
    days: Array.from({ length: 28 }, (_, i) => { const day = new Date(Date.parse(`${today}T00:00:00Z`) - (27 - i) * 86_400_000).toISOString().slice(0, 10); return { day, ...(byDay.get(day) ?? { right: 0, wrong: 0 }) }; }),
  });
});
