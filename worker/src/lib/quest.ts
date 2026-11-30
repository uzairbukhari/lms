import { activeStudents } from "./digest";
import { DAY_MS, REVIEW_GAP_DAYS, skillsFor, type SkillKey } from "./mastery";
import { loadQuestions, pickForAttempt, type AttemptRow, type QuizRow } from "./quiz";

// The daily quest: a short "Remember" round (3 questions on one part she has not seen for a week) before the next part.
// Remember rounds are ordinary practice attempts, so they feed skill mastery like any other answers.

export const REMEMBER_SIZE = 3;
export const rememberScope = (lessonId: string, subId: string) => `remember:${lessonId}:${subId}`;

const ms = (iso: string) => Date.parse(iso.includes("T") ? iso : `${iso.replace(" ", "T")}Z`);

export type DueSkill = { lessonId: string; subId: string; topic: string; part: string; daysAway: number };

/** UTC instant of local midnight today, as a D1 timestamp ("YYYY-MM-DD HH:MM:SS"). */
export function localDayStart(now: Date, timeZone: string): string {
  const wall = new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" }).format(now).replace(", ", "T");
  const offset = Date.parse(`${wall}Z`) - now.getTime();
  const midnightWall = Date.parse(`${wall.slice(0, 10)}T00:00:00Z`);
  return new Date(midnightWall - offset).toISOString().slice(0, 19).replace("T", " ");
}

/** Parts she has practised before and not touched for a week, most overdue first. Skills in the topics she can open only. */
export async function dueSkills(db: D1Database, userId: string, now: Date, openLessonIds: string[]): Promise<DueSkill[]> {
  if (openLessonIds.length === 0) return [];
  const skills = await skillsFor(db, userId, now.toISOString(), openLessonIds);
  const due: { key: SkillKey; days: number }[] = [];
  for (const [key, s] of skills) {
    if (s.earned < 1 || !s.lastSeen) continue;
    const days = (now.getTime() - ms(s.lastSeen)) / DAY_MS;
    if (days >= REVIEW_GAP_DAYS) due.push({ key, days });
  }
  due.sort((a, b) => b.days - a.days);
  const out: DueSkill[] = [];
  for (const d of due) {
    const [lessonId, subId] = d.key.split("::") as [string, string];
    const row = await db.prepare("SELECT title, source_json FROM lessons WHERE id = ?").bind(lessonId).first<{ title: string; source_json: string }>();
    if (!row) continue;
    let part = subId;
    try { part = (JSON.parse(row.source_json) as { sub_lessons?: { id: string; title: string }[] }).sub_lessons?.find((s) => s.id === subId)?.title ?? subId; } catch { /* keep id */ }
    out.push({ lessonId, subId, topic: row.title, part, daysAway: Math.floor(d.days) });
  }
  return out;
}

export async function rememberDoneToday(db: D1Database, userId: string, since: string): Promise<boolean> {
  const r = await db.prepare("SELECT 1 FROM quiz_attempts WHERE user_id = ? AND scope_key LIKE 'remember:%' AND status = 'submitted' AND submitted_at >= ? LIMIT 1").bind(userId, since).first();
  return !!r;
}

export async function learnedToday(db: D1Database, userId: string, since: string): Promise<boolean> {
  const a = await db.prepare("SELECT 1 FROM quiz_attempts WHERE user_id = ? AND status = 'submitted' AND submitted_at >= ? LIMIT 1").bind(userId, since).first();
  if (a) return true;
  const p = await db.prepare("SELECT 1 FROM sub_lesson_progress WHERE user_id = ? AND viewed = 1 AND updated_at >= ? LIMIT 1").bind(userId, since).first();
  return !!p;
}

const DEPTH_ORDER: Record<string, number> = { recall: 0, apply: 1, reason: 2 };

/**
 * Keep practice in her sweet spot (roughly 75-85% right): a strong run on a part moves her to apply/reason questions,
 * a shaky run goes back to recall, and anything in between keeps the authored order. Stable, so ties keep their order.
 */
export function chooseByLevel<T extends { depth?: string | null }>(questions: T[], accuracy: number | null): T[] {
  if (accuracy === null || (accuracy >= 0.6 && accuracy < 0.85)) return questions;
  const rank = (q: T) => DEPTH_ORDER[q.depth ?? "apply"] ?? 1;
  const dir = accuracy >= 0.85 ? -1 : 1;
  return questions.map((q, i) => ({ q, i })).sort((a, b) => dir * (rank(a.q) - rank(b.q)) || a.i - b.i).map((x) => x.q);
}

export type RememberStart = { ok: true; attempt: AttemptRow; quiz: QuizRow; resumed: boolean } | { ok: false; reason: "no_questions" };

/** Begin (or resume) the Remember round for one part: up to three of its questions, rotating to a variant each time. */
export async function startRemember(db: D1Database, userId: string, lessonId: string, subId: string): Promise<RememberStart> {
  const quiz = await db.prepare("SELECT id, kind, pass_percent, shuffle_questions, shuffle_options, max_attempts FROM quizzes WHERE lesson_id = ? AND is_current = 1").bind(lessonId).first<QuizRow>();
  if (!quiz) return { ok: false, reason: "no_questions" };
  const scope = rememberScope(lessonId, subId);
  const open = await db.prepare("SELECT * FROM quiz_attempts WHERE user_id = ? AND scope_key = ? AND status = 'in_progress' AND quiz_id = ? ORDER BY attempt_number DESC LIMIT 1").bind(userId, scope, quiz.id).first<AttemptRow>();
  if (open) return { ok: true, attempt: open, quiz, resumed: true };
  const last = await db.prepare("SELECT COALESCE(MAX(attempt_number), 0) AS n FROM quiz_attempts WHERE user_id = ? AND scope_key = ?").bind(userId, scope).first<{ n: number }>();
  const number = (last?.n ?? 0) + 1;
  const bank = (await loadQuestions(db, quiz.id)).filter((q) => q.sub_lesson === subId);
  const recent = await db.prepare("SELECT aa.is_correct AS ok FROM attempt_answers aa JOIN quiz_attempts a ON a.id = aa.attempt_id JOIN questions q ON q.id = aa.question_id WHERE a.user_id = ? AND a.lesson_id = ? AND q.sub_lesson = ? ORDER BY a.started_at DESC LIMIT 12").bind(userId, lessonId, subId).all<{ ok: number }>();
  const accuracy = recent.results.length >= 4 ? recent.results.filter((r) => r.ok === 1).length / recent.results.length : null;
  const picked = chooseByLevel(pickForAttempt(bank, number + 1), accuracy).slice(0, REMEMBER_SIZE);
  if (picked.length === 0) return { ok: false, reason: "no_questions" };
  const order = picked.map((q) => q.id);
  const id = crypto.randomUUID();
  await db.prepare("INSERT INTO quiz_attempts (id, user_id, quiz_id, lesson_id, scope_key, attempt_number, mode, question_order) VALUES (?, ?, ?, ?, ?, ?, 'practice', ?)").bind(id, userId, quiz.id, lessonId, scope, number, JSON.stringify(order)).run();
  const attempt = await db.prepare("SELECT * FROM quiz_attempts WHERE id = ?").bind(id).first<AttemptRow>();
  return { ok: true, attempt: attempt as AttemptRow, quiz, resumed: false };
}

// Together challenge: one weekly goal that every child in the family adds to. It is a single shared bar, never a ranking.
export const TOGETHER_PER_CHILD = 10;
export type Together = { done: number; target: number; reached: boolean; children: number };

/** UTC instant of local Monday 00:00 this week, as a D1 timestamp. */
export function localWeekStart(now: Date, timeZone: string): string {
  const day = new Intl.DateTimeFormat("en-US", { timeZone, weekday: "short" }).format(now);
  const back = ({ Mon: 0, Tue: 1, Wed: 2, Thu: 3, Fri: 4, Sat: 5, Sun: 6 } as Record<string, number>)[day] ?? 0;
  return localDayStart(new Date(now.getTime() - back * DAY_MS), timeZone);
}

/** Parts learned plus quizzes finished this week by all children in a class. Null when there is only one child (nobody to team up with). */
export async function togetherFor(db: D1Database, now: Date, timeZone: string): Promise<Together | null> {
  const kids = await activeStudents(db);
  if (kids.length < 2) return null;
  const since = localWeekStart(now, timeZone);
  const marks = kids.map(() => "?").join(",");
  const ids = kids.map((k) => k.id);
  const [parts, quizzes] = await Promise.all([
    db.prepare(`SELECT COUNT(*) AS n FROM sub_lesson_progress WHERE viewed = 1 AND updated_at >= ? AND user_id IN (${marks})`).bind(since, ...ids).first<{ n: number }>(),
    db.prepare(`SELECT COUNT(*) AS n FROM quiz_attempts WHERE status = 'submitted' AND submitted_at >= ? AND user_id IN (${marks})`).bind(since, ...ids).first<{ n: number }>(),
  ]);
  const done = (parts?.n ?? 0) + (quizzes?.n ?? 0);
  const target = TOGETHER_PER_CHILD * kids.length;
  return { done, target, reached: done >= target, children: kids.length };
}
