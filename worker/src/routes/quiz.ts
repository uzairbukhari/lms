import { classExamScopeKey, classExamsFor } from "../lib/classExams";
import { Hono } from "hono";
import { z } from "zod";
import type { AppEnv } from "../env";
import { assignedCourseIds, examsForCourses, openExamSemesters } from "../lib/exams";
import { dueSkills, learnedToday, localDayStart, rememberDoneToday, startRemember, togetherFor } from "../lib/quest";
import { allTopicsPassed, blueprintIsCourse, grandScopeKey } from "../lib/grand";
import { fail, parseBody } from "../lib/http";
import { attemptDraft, attemptQuestions, attemptReview, saveDraft, startAttempt, submitAttempt, type AttemptRow, type QuizRow } from "../lib/quiz";
import { todayIn, visibleLessonsFor } from "../lib/visibility";
import { requireStudent } from "../middleware/auth";
import { defer } from "../lib/defer";
import { notify } from "../lib/notify";

/** Quizzes and exams for a signed-in child. The browser never receives answers until an attempt is submitted. */
export const quizRoutes = new Hono<AppEnv>();
for (const path of ["/quest", "/quest/*", "/lessons/:id/quiz/*", "/lessons/:id/attempts", "/quiz/*", "/exams", "/exams/*"]) quizRoutes.use(path, requireStudent);

const QUIZ_COLUMNS = "id, kind, pass_percent, shuffle_questions, shuffle_options, max_attempts";

function startedBody(attempt: AttemptRow, quiz: QuizRow, questions: unknown[], resumed: boolean, ageBand: string | null) {
  return { attemptId: attempt.id, attemptNumber: attempt.attempt_number, mode: attempt.mode, resumed, passPercent: quiz.pass_percent, questions, draft: attemptDraft(attempt), ageBand };
}

/** The age band ("7-8" or "9-10") of the lesson, or of the course for a grand quiz, so the app can size the quiz rounds. */
async function ageBandFor(db: D1Database, attempt: AttemptRow): Promise<string | null> {
  const row = attempt.lesson_id
    ? await db.prepare("SELECT age_band AS band FROM lessons WHERE id = ?").bind(attempt.lesson_id).first<{ band: string }>()
    : attempt.scope_key.startsWith("grand:")
      ? await db.prepare("SELECT l.age_band AS band FROM course_lessons cl JOIN lessons l ON l.id = cl.lesson_id WHERE cl.course_id = ? ORDER BY cl.position LIMIT 1").bind(attempt.scope_key.slice("grand:".length)).first<{ band: string }>()
      : null;
  return row?.band ?? null;
}

/**
 * A topic's big quiz stays locked until every part has been viewed (the same rule the topic page shows). Lessons
 * without parts are never locked, and a child who already passed can always retake it.
 */
async function partsUnfinished(db: D1Database, userId: string, lessonId: string): Promise<boolean> {
  const row = await db
    .prepare("SELECT COALESCE(json_array_length(source_json, '$.sub_lessons'), 0) AS total FROM lessons WHERE id = ?")
    .bind(lessonId)
    .first<{ total: number }>();
  const total = row?.total ?? 0;
  if (total === 0) return false;
  const passed = await db.prepare("SELECT 1 FROM quiz_attempts WHERE user_id = ? AND lesson_id = ? AND status = 'submitted' AND passed = 1 LIMIT 1").bind(userId, lessonId).first();
  if (passed) return false;
  const viewed = await db.prepare("SELECT COUNT(*) AS n FROM sub_lesson_progress WHERE user_id = ? AND lesson_id = ? AND viewed = 1").bind(userId, lessonId).first<{ n: number }>();
  return (viewed?.n ?? 0) < total;
}

/**
 * Start (or resume) the quiz for a lesson the child may open. During the lesson's own week it is a graded attempt;
 * from any later week it is a practice attempt. Both are recorded, and a quiz can be retaken as often as the child likes.
 */
quizRoutes.post("/lessons/:id/quiz/start", async (c) => {
  const user = c.get("user");
  const lessonId = c.req.param("id");
  const vis = await visibleLessonsFor(c.env.DB, user.id, todayIn(c.env.TIMEZONE));
  const v = vis.lessons.find((l) => l.lessonId === lessonId);
  if (!v) return fail(c, 404, "not_found");
  const quiz = await c.env.DB.prepare(`SELECT ${QUIZ_COLUMNS} FROM quizzes WHERE lesson_id = ? AND is_current = 1`).bind(lessonId).first<QuizRow>();
  if (!quiz) return fail(c, 404, "not_found");
  const locked = await partsUnfinished(c.env.DB, user.id, lessonId);
  if (locked) return fail(c, 403, "parts_not_finished", "Finish all the parts of this topic first.");
  const mode = v.phase === "current" || v.phase === "early" ? "graded" : "practice";
  const started = await startAttempt(c.env.DB, { userId: user.id, quiz, lessonId, scopeKey: `lesson:${lessonId}`, mode, gradedUntilPassed: v.path === true });
  if (!started.ok) return fail(c, 403, started.reason, started.reason === "no_attempts_left" ? "You have used all your tries." : "This quiz has no questions yet.");
  return c.json(startedBody(started.attempt, quiz, await attemptQuestions(c.env.DB, started.attempt, quiz), started.resumed, await ageBandFor(c.env.DB, started.attempt)));
});

quizRoutes.get("/lessons/:id/attempts", async (c) => {
  const user = c.get("user");
  const lessonId = c.req.param("id");
  const vis = await visibleLessonsFor(c.env.DB, user.id, todayIn(c.env.TIMEZONE));
  if (!vis.lessons.some((l) => l.lessonId === lessonId)) return fail(c, 404, "not_found");
  const { results } = await c.env.DB
    .prepare("SELECT id, attempt_number AS attemptNumber, mode, percent, passed, submitted_at AS submittedAt FROM quiz_attempts WHERE user_id = ? AND scope_key = ? AND status = 'submitted' ORDER BY attempt_number DESC")
    .bind(user.id, `lesson:${lessonId}`)
    .all();
  return c.json({ attempts: results });
});

async function ownAttempt(c: { env: AppEnv["Bindings"]; get: (k: "user") => { id: string } }, id: string) {
  const attempt = await c.env.DB.prepare("SELECT * FROM quiz_attempts WHERE id = ? AND user_id = ?").bind(id, c.get("user").id).first<AttemptRow>();
  if (!attempt) return null;
  const quiz = await c.env.DB.prepare(`SELECT ${QUIZ_COLUMNS} FROM quizzes WHERE id = ?`).bind(attempt.quiz_id).first<QuizRow>();
  return quiz ? { attempt, quiz } : null;
}

const submitSchema = z.object({
  answers: z.record(z.string(), z.unknown()),
  hintsUsed: z.array(z.string()).max(60).optional(),
  durationSec: z.number().int().min(0).max(6 * 3600).optional(),
});

quizRoutes.post("/quiz/attempts/:id/submit", async (c) => {
  const own = await ownAttempt(c, c.req.param("id"));
  if (!own) return fail(c, 404, "not_found");
  if (own.attempt.status !== "in_progress") return fail(c, 409, "already_submitted", "This quiz was already handed in.");
  const body = await parseBody(c, submitSchema);
  const result = await submitAttempt(c.env.DB, own.attempt, own.quiz, body.answers as never, { hintsUsed: body.hintsUsed, durationSec: body.durationSec });
  const user = c.get("user");
  if (!user.isTest) defer(c, notifyQuiz(c.env, user.displayName ?? "A child", own.attempt, result));
  return c.json({ attemptId: own.attempt.id, mode: own.attempt.mode, attemptNumber: own.attempt.attempt_number, ...result });
});

const progressSchema = z.object({
  answers: z.record(z.string(), z.unknown()),
  hintsUsed: z.array(z.string()).max(60).default([]),
  index: z.number().int().min(0).max(200).default(0),
});

/** Autosave: the answers so far, so a dropped connection or a failed hand-in never loses them. */
quizRoutes.put("/quiz/attempts/:id/progress", async (c) => {
  const own = await ownAttempt(c, c.req.param("id"));
  if (!own) return fail(c, 404, "not_found");
  if (own.attempt.status !== "in_progress") return fail(c, 409, "already_submitted", "This quiz was already handed in.");
  const body = await parseBody(c, progressSchema);
  if (JSON.stringify(body.answers).length > 60_000) return fail(c, 422, "too_large");
  await saveDraft(c.env.DB, own.attempt.id, body);
  return c.json({ saved: true });
});

/** An attempt in progress (to resume) or the recorded result of a finished one. */
quizRoutes.get("/quiz/attempts/:id", async (c) => {
  const own = await ownAttempt(c, c.req.param("id"));
  if (!own) return fail(c, 404, "not_found");
  if (own.attempt.status === "submitted") {
    return c.json({ attemptId: own.attempt.id, status: "submitted", mode: own.attempt.mode, attemptNumber: own.attempt.attempt_number, ...(await attemptReview(c.env.DB, own.attempt)) });
  }
  return c.json({ status: own.attempt.status, ...startedBody(own.attempt, own.quiz, await attemptQuestions(c.env.DB, own.attempt, own.quiz), true, await ageBandFor(c.env.DB, own.attempt)) });
});

/** The static hint for one question of an attempt in progress. (AI hints are layered on top in the AI routes.) */
quizRoutes.post("/quiz/attempts/:id/hint", async (c) => {
  const own = await ownAttempt(c, c.req.param("id"));
  if (!own || own.attempt.status !== "in_progress") return fail(c, 404, "not_found");
  const { questionId } = await parseBody(c, z.object({ questionId: z.string() }));
  const row = await c.env.DB.prepare("SELECT hint FROM questions WHERE id = ? AND quiz_id = ?").bind(questionId, own.attempt.quiz_id).first<{ hint: string | null }>();
  if (!row) return fail(c, 404, "not_found");
  return c.json({ hint: row.hint ?? "Read the question again, slowly. Take your time!" });
});

// --- Semester exams ---------------------------------------------------------------------------------------

/** The exams this child can sit now, with how many tries they have used. */
const classExamBlueprint = (json: string | null) => { try { return (JSON.parse(json ?? "null") as { scope?: string } | null)?.scope === "class"; } catch { return false; } };

quizRoutes.get("/exams", async (c) => {
  const user = c.get("user");
  const db = c.env.DB;
  const classIds = (await db.prepare("SELECT c.id FROM class_members m JOIN classes c ON c.id = m.class_id WHERE m.user_id = ? AND c.is_active = 1").bind(user.id).all<{ id: string }>()).results.map((r) => r.id);
  const courses = await assignedCourseIds(db, user.id, classIds);
  const open = await openExamSemesters(db, user.id, todayIn(c.env.TIMEZONE));
  const exams = (await examsForCourses(db, courses)).filter((e) => open.has(`${e.courseId}:${e.semester}`));
  const out = [];
  for (const e of exams) {
    const stats = await db
      .prepare("SELECT COUNT(*) AS used, MAX(percent) AS best, MAX(passed) AS passed FROM quiz_attempts WHERE user_id = ? AND quiz_id = ? AND status = 'submitted'")
      .bind(user.id, e.id)
      .first<{ used: number; best: number | null; passed: number | null }>();
    out.push({ ...e, attemptsUsed: stats?.used ?? 0, bestPercent: stats?.best ?? null, passed: stats?.passed === 1 });
  }
  // Exams a teacher built for the class: visible from the day they open.
  const today = todayIn(c.env.TIMEZONE);
  for (const e of await classExamsFor(db, classIds)) {
    if (!e.opensOn || e.opensOn > today) continue;
    const stats = await db
      .prepare("SELECT COUNT(*) AS used, MAX(percent) AS best, MAX(passed) AS passed FROM quiz_attempts WHERE user_id = ? AND quiz_id = ? AND status = 'submitted'")
      .bind(user.id, e.id)
      .first<{ used: number; best: number | null; passed: number | null }>();
    out.push({ id: e.id, courseId: "", title: e.title, subject: null, semester: 0, questionCount: e.questionCount, maxAttempts: e.maxAttempts, passPercent: e.passPercent, attemptsUsed: stats?.used ?? 0, bestPercent: stats?.best ?? null, passed: stats?.passed === 1 });
  }
  return c.json({ exams: out });
});

quizRoutes.post("/exams/:id/start", async (c) => {
  const user = c.get("user");
  const db = c.env.DB;
  const quiz = await db.prepare(`SELECT ${QUIZ_COLUMNS}, course_id, semester, blueprint_json FROM quizzes WHERE id = ? AND kind = 'exam' AND is_current = 1`).bind(c.req.param("id")).first<QuizRow & { course_id: string; semester: number | null; blueprint_json: string | null }>();
  if (!quiz) return fail(c, 404, "not_found");
  if (quiz.semester === null && classExamBlueprint(quiz.blueprint_json)) {
    const classIds = (await db.prepare("SELECT c.id FROM class_members m JOIN classes c ON c.id = m.class_id WHERE m.user_id = ? AND c.is_active = 1").bind(user.id).all<{ id: string }>()).results.map((r) => r.id);
    const mine = (await classExamsFor(db, classIds)).find((e) => e.id === quiz.id);
    if (!mine || !mine.opensOn || mine.opensOn > todayIn(c.env.TIMEZONE)) return fail(c, 404, "not_found");
    const started = await startAttempt(db, { userId: user.id, quiz, lessonId: null, scopeKey: classExamScopeKey(quiz.id), mode: "graded" });
    if (!started.ok) return fail(c, 403, started.reason, started.reason === "no_attempts_left" ? "You have used all your tries for this exam." : "This exam has no questions yet.");
    return c.json(startedBody(started.attempt, quiz, await attemptQuestions(db, started.attempt, quiz), started.resumed, null));
  }
  if (quiz.semester === null) {
    // A course's grand quiz: only for a child on the course, and only once every published topic is passed.
    if (!blueprintIsCourse(quiz.blueprint_json)) return fail(c, 404, "not_found");
    const classIds = (await db.prepare("SELECT c.id FROM class_members m JOIN classes c ON c.id = m.class_id WHERE m.user_id = ? AND c.is_active = 1").bind(user.id).all<{ id: string }>()).results.map((r) => r.id);
    if (!(await assignedCourseIds(db, user.id, classIds)).includes(quiz.course_id)) return fail(c, 404, "not_found");
    if (!(await allTopicsPassed(db, user.id, quiz.course_id))) return fail(c, 403, "topics_not_passed", "Pass every topic in this course first.");
    const grand = await startAttempt(db, { userId: user.id, quiz, lessonId: null, scopeKey: grandScopeKey(quiz.course_id), mode: "graded" });
    if (!grand.ok) return fail(c, 403, grand.reason, "This quiz has no questions yet.");
    return c.json(startedBody(grand.attempt, quiz, await attemptQuestions(db, grand.attempt, quiz), grand.resumed, await ageBandFor(db, grand.attempt)));
  }
  const open = await openExamSemesters(db, user.id, todayIn(c.env.TIMEZONE));
  if (!open.has(`${quiz.course_id}:${quiz.semester}`)) return fail(c, 404, "not_found");
  const started = await startAttempt(db, { userId: user.id, quiz, lessonId: null, scopeKey: `exam:${quiz.course_id}:${quiz.semester}`, mode: "graded" });
  if (!started.ok) return fail(c, 403, started.reason, started.reason === "no_attempts_left" ? "You have used all your tries for this exam." : "This exam has no questions yet.");
  return c.json(startedBody(started.attempt, quiz, await attemptQuestions(db, started.attempt, quiz), started.resumed, await ageBandFor(db, started.attempt)));
});

/** Today's quest: a short Remember round on a part she has not seen for a week, then the next part. */
quizRoutes.get("/quest", async (c) => {
  const user = c.get("user");
  const now = new Date();
  const since = localDayStart(now, c.env.TIMEZONE ?? "UTC");
  const vis = await visibleLessonsFor(c.env.DB, user.id, todayIn(c.env.TIMEZONE));
  const [due, remembered, learned, together] = await Promise.all([
    dueSkills(c.env.DB, user.id, now, vis.lessons.map((l) => l.lessonId)),
    rememberDoneToday(c.env.DB, user.id, since),
    learnedToday(c.env.DB, user.id, since),
    togetherFor(c.env.DB, now, c.env.TIMEZONE ?? "UTC"),
  ]);
  const remember = due[0] ?? null;
  const rememberOpen = !!remember && !remembered;
  return c.json({ remember: rememberOpen ? remember : null, dueCount: due.length, rememberDone: remembered, learnedToday: learned, complete: !rememberOpen && learned, together });
});

const rememberSchema = z.object({ lessonId: z.string().min(1).max(120), subId: z.string().min(1).max(120) });

/** Start (or resume) the Remember round for one part. Only parts of topics she can open. */
quizRoutes.post("/quest/remember/start", async (c) => {
  const user = c.get("user");
  const body = await parseBody(c, rememberSchema);
  const vis = await visibleLessonsFor(c.env.DB, user.id, todayIn(c.env.TIMEZONE));
  if (!vis.lessons.some((l) => l.lessonId === body.lessonId)) return fail(c, 404, "not_found");
  const started = await startRemember(c.env.DB, user.id, body.lessonId, body.subId);
  if (!started.ok) return fail(c, 404, "no_questions", "There are no questions for this part yet.");
  return c.json(startedBody(started.attempt, started.quiz, await attemptQuestions(c.env.DB, started.attempt, started.quiz), started.resumed, await ageBandFor(c.env.DB, started.attempt)));
});

/** Tells the parent about a handed-in quiz: a pass, a third failed try in a row, or (as a digest item) just the result. */
async function notifyQuiz(env: AppEnv["Bindings"], name: string, attempt: AttemptRow, result: { percent: number; passed: boolean }): Promise<void> {
  const title = attempt.lesson_id
    ? (await env.DB.prepare("SELECT title FROM lessons WHERE id = ?").bind(attempt.lesson_id).first<{ title: string }>())?.title ?? "a quiz"
    : "an exam";
  const pct = Math.round(result.percent);
  const url = attempt.user_id ? `/admin/students/${attempt.user_id}` : "/admin/today";
  const graded = attempt.mode === "graded";
  if (graded && result.passed) {
    await notify(env, { kind: "passed", title: `${name} passed ${title}`, body: `${pct}% on the big quiz.`, url, dedupeKey: `${attempt.user_id}:${attempt.lesson_id}:pass`, actions: [{ action: "open", title: "See answers", url }, { action: "next", title: "Open next topic", url: "/admin/today" }] });
  } else if (graded && attempt.lesson_id) {
    const recent = await env.DB.prepare("SELECT passed FROM quiz_attempts WHERE user_id = ? AND lesson_id = ? AND status = 'submitted' AND mode = 'graded' ORDER BY submitted_at DESC LIMIT 3").bind(attempt.user_id, attempt.lesson_id).all<{ passed: number }>();
    if (recent.results.length === 3 && recent.results.every((r) => r.passed !== 1)) {
      await notify(env, { kind: "stuck", title: `${name} is finding ${title} hard`, body: "Three tries under the pass mark. A few minutes together would help.", url, dedupeKey: `${attempt.user_id}:${attempt.lesson_id}:3tries`, actions: [{ action: "open", title: "See answers", url }] });
    }
  }
  await notify(env, { kind: "quiz", title: `${name}: ${title} ${pct}%`, body: result.passed ? "Passed." : "Not passed yet.", url });
}
