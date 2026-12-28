// The learner's side: dashboard, roadmap, lessons, quizzes, flashcard review, notes and bookmarks.
import { Hono } from "hono";
import { z } from "zod";
import { NEW_CARD, PASS_PERCENT, isCorrect, lessonGrade, publicQuestion, schedule, solution, type Course, type Lesson, type Stage } from "@lms/schema/adult";
import { fail, parseBody } from "../lib/http";
import { todayIn } from "../lib/visibility";
import { requireAdult, type AdultEnv, type AdultUser } from "./auth";
import { answersIn, latest, practiceMark, recordAnswers, skillLevels } from "./practice";
import { getCourse, listCourses } from "./store";

export const studyRoutes = new Hono<AdultEnv>();
studyRoutes.use("*", requireAdult);

const now = () => new Date().toISOString();

type Progress = { lesson: string; status: "started" | "done"; best: number | null; updatedAt: string; completedAt: string | null };

export async function progressFor(db: D1Database, userId: string, course: string): Promise<Map<string, Progress>> {
  const { results } = await db
    .prepare("SELECT lesson, status, best_percent AS best, updated_at AS updatedAt, completed_at AS completedAt FROM adult_lesson_progress WHERE user_id = ? AND course = ?")
    .bind(userId, course)
    .all<Progress>();
  return new Map(results.map((r) => [r.lesson, r]));
}

/**
 * Which stages are open. In a sequential course a stage opens when every checkpoint of the stage before it is passed
 * (or, where a stage has none, its lessons are done). Checkpoints are never locked, so an adult can test out.
 */
export function openStages(course: Course, done: Set<string>, unlockAll: boolean): boolean[] {
  let open = true;
  return course.stages.map((_, i) => {
    if (i > 0 && course.gating === "sequential" && !unlockAll) {
      const prev = course.stages[i - 1]!;
      const gates = prev.lessons.filter((id) => course.lessons[id]?.kind !== "lesson");
      open = open && (gates.length ? gates : prev.lessons).every((id) => done.has(id));
    } else if (course.gating !== "sequential" || unlockAll) open = true;
    return open;
  });
}

export function outline(course: Course, progress: Map<string, Progress>, user: AdultUser) {
  const done = new Set([...progress.values()].filter((p) => p.status === "done").map((p) => p.lesson));
  const open = openStages(course, done, user.settings.unlockAll);
  return course.stages.map((s: Stage, i) => ({
    id: s.id,
    title: s.title,
    summary: s.summary,
    open: open[i]!,
    lessons: s.lessons.filter((id) => course.lessons[id]).map((id) => {
      const l = course.lessons[id]!;
      const p = progress.get(id);
      return { id, title: l.title, summary: l.summary, kind: l.kind, minutes: l.minutes, status: p?.status ?? null, best: p?.best ?? null, open: open[i]! || l.kind !== "lesson" };
    }),
  }));
}

const totals = (stages: ReturnType<typeof outline>) => {
  const all = stages.flatMap((s) => s.lessons);
  return { total: all.length, done: all.filter((l) => l.status === "done").length };
};
/**
 * Where to carry on: the lesson started since the last one was finished, else the first open one after the furthest
 * finished (someone who tested out of a stage continues in the next), else the first open one left behind.
 */
function nextLesson(stages: ReturnType<typeof outline>, progress: Map<string, Progress>) {
  const all = stages.flatMap((s) => s.lessons.map((l) => ({ ...l, open: s.open })));
  const at = (id: string) => progress.get(id)!.updatedAt;
  const furthest = all.map((l) => l.status).lastIndexOf("done");
  const started = all.filter((l) => l.open && l.status === "started" && (furthest < 0 || at(l.id) >= at(all[furthest]!.id))).sort((a, b) => at(b.id).localeCompare(at(a.id)));
  return started[0] ?? all.find((l, i) => i > furthest && l.open && l.status !== "done") ?? all.find((l) => l.open && l.status !== "done") ?? null;
}

export async function touch(db: D1Database, userId: string, day: string) {
  await db.prepare("INSERT INTO adult_activity (user_id, day, actions) VALUES (?, ?, 1) ON CONFLICT (user_id, day) DO UPDATE SET actions = actions + 1").bind(userId, day).run();
}

/** Consecutive days with activity, ending today or yesterday. */
export function streakFrom(days: string[], today: string): number {
  const set = new Set(days);
  const back = (d: string) => new Date(Date.parse(`${d}T00:00:00Z`) - 86_400_000).toISOString().slice(0, 10);
  let d = set.has(today) ? today : back(today);
  let n = 0;
  while (set.has(d)) { n++; d = back(d); }
  return n;
}

studyRoutes.get("/dashboard", async (c) => {
  const user = c.get("adult");
  const db = c.env.DB;
  const today = todayIn(c.env.TIMEZONE);
  const [courses, days, due, attempts, missed, marks, done] = await Promise.all([
    listCourses(db),
    db.prepare("SELECT day FROM adult_activity WHERE user_id = ? ORDER BY day DESC LIMIT 400").bind(user.id).all<{ day: string }>(),
    db.prepare("SELECT COUNT(*) AS n FROM adult_reviews WHERE user_id = ? AND due_on <= ?").bind(user.id, today).first<{ n: number }>(),
    db.prepare("SELECT course, lesson, mode, correct, total, created_at AS at FROM adult_attempts WHERE user_id = ? ORDER BY created_at DESC LIMIT 200").bind(user.id).all<{ course: string; lesson: string; mode: string; correct: number; total: number; at: string }>(),
    db.prepare("SELECT course, lesson, COUNT(*) AS n FROM adult_missed WHERE user_id = ? GROUP BY course, lesson").bind(user.id).all<{ course: string; lesson: string; n: number }>(),
    db.prepare("SELECT course, lesson FROM adult_bookmarks WHERE user_id = ? ORDER BY created_at DESC LIMIT 8").bind(user.id).all<{ course: string; lesson: string }>(),
    db.prepare("SELECT COUNT(*) AS n FROM adult_answers WHERE user_id = ? AND day = ?").bind(user.id, today).first<{ n: number }>(),
  ]);
  const title = (course: string, lesson: string) => {
    const x = courses.find((k) => k.course.slug === course)?.course;
    const l = x?.lessons[lesson];
    return x && l ? { course, lesson, courseTitle: x.title, title: l.title } : null;
  };
  const cards = [];
  for (const { course } of courses) {
    const progress = await progressFor(db, user.id, course.slug);
    const stages = outline(course, progress, user);
    const t = totals(stages);
    const mine = attempts.results.filter((a) => a.course === course.slug);
    const asked = mine.reduce((n, a) => n + a.total, 0);
    const last = [...progress.values()].map((p) => p.updatedAt).sort().pop() ?? null;
    cards.push({
      slug: course.slug, title: course.title, subtitle: course.subtitle, accent: course.accent ?? null, language: course.language ?? null,
      ...t,
      accuracy: asked ? Math.round((100 * mine.reduce((n, a) => n + a.correct, 0)) / asked) : null,
      stages: stages.map((s) => ({ title: s.title, total: s.lessons.length, done: s.lessons.filter((l) => l.status === "done").length, open: s.open })),
      next: nextLesson(stages, progress),
      lastActivity: last,
      skills: skillLevels(course, await answersIn(db, user.id, course.slug)),
    });
  }
  const asked = attempts.results.reduce((n, a) => n + a.total, 0);
  const active = new Set(days.results.map((d) => d.day));
  return c.json({
    today,
    streak: streakFrom([...active], today),
    week: Array.from({ length: 7 }, (_, i) => {
      const d = new Date(Date.parse(`${today}T00:00:00Z`) - (6 - i) * 86_400_000).toISOString().slice(0, 10);
      return { day: d, active: active.has(d) };
    }),
    due: due?.n ?? 0,
    answeredToday: done?.n ?? 0,
    accuracy: asked ? Math.round((100 * attempts.results.reduce((n, a) => n + a.correct, 0)) / asked) : null,
    answered: asked,
    courses: cards,
    recent: attempts.results.slice(0, 8).flatMap((a) => { const t = title(a.course, a.lesson); return t ? [{ ...t, correct: a.correct, total: a.total, mode: a.mode, at: a.at }] : []; }),
    missed: missed.results.flatMap((m) => { const t = title(m.course, m.lesson); return t ? [{ ...t, count: m.n }] : []; }).slice(0, 8),
    bookmarks: marks.results.flatMap((b) => { const t = title(b.course, b.lesson); return t ? [t] : []; }),
  });
});

studyRoutes.get("/courses", async (c) => {
  const user = c.get("adult");
  const out = [];
  for (const { course, source } of await listCourses(c.env.DB)) {
    const stages = outline(course, await progressFor(c.env.DB, user.id, course.slug), user);
    out.push({ slug: course.slug, title: course.title, short: course.title.split(/:| for | \(/)[0]!, subtitle: course.subtitle, description: course.description, accent: course.accent ?? null, language: course.language ?? null, source, ...totals(stages) });
  }
  return c.json({ courses: out });
});

/** Titles of everything, for the command palette. */
studyRoutes.get("/search-index", async (c) => {
  const items = (await listCourses(c.env.DB)).flatMap(({ course }) =>
    course.stages.flatMap((s) => s.lessons.filter((id) => course.lessons[id]).map((id) => ({ course: course.slug, courseTitle: course.title, stage: s.title, lesson: id, title: course.lessons[id]!.title }))),
  );
  return c.json({ items });
});

studyRoutes.get("/courses/:course", async (c) => {
  const user = c.get("adult");
  const course = await getCourse(c.env.DB, c.req.param("course"));
  if (!course) return fail(c, 404, "not_found");
  const progress = await progressFor(c.env.DB, user.id, course.slug);
  const stages = outline(course, progress, user);
  return c.json({
    course: { slug: course.slug, title: course.title, subtitle: course.subtitle, description: course.description, language: course.language ?? null, accent: course.accent ?? null, gating: course.gating },
    stages, ...totals(stages), next: nextLesson(stages, progress),
  });
});

/** The course and lesson named in the URL, only if this learner may open it. */
export async function find(db: D1Database, user: AdultUser, slug: string, lessonId: string) {
  const course = await getCourse(db, slug);
  const lesson: Lesson | undefined = course?.lessons[lessonId];
  if (!course || !lesson) return { error: "not_found" as const };
  const progress = await progressFor(db, user.id, slug);
  const stages = outline(course, progress, user);
  const entry = stages.flatMap((s) => s.lessons).find((l) => l.id === lessonId)!;
  if (!entry.open) return { error: "locked" as const };
  return { course, lesson, stages, progress };
}

export const refuse = (c: Parameters<typeof fail>[0], error: "not_found" | "locked") =>
  error === "locked" ? fail(c, 403, "locked", "Pass the previous stage's checkpoint first, or switch on \"Open everything\" in Settings.") : fail(c, 404, "not_found");

studyRoutes.get("/courses/:course/lessons/:lesson", async (c) => {
  const user = c.get("adult");
  const r = await find(c.env.DB, user, c.req.param("course"), c.req.param("lesson"));
  if ("error" in r) return refuse(c, r.error!);
  const { course, lesson, stages, progress } = r;
  const flat = stages.flatMap((s) => s.lessons.map((l) => ({ ...l, stage: s.title })));
  const i = flat.findIndex((l) => l.id === lesson.id);
  const [note, mark, missed, answers] = await Promise.all([
    c.env.DB.prepare("SELECT body FROM adult_notes WHERE user_id = ? AND course = ? AND lesson = ?").bind(user.id, course.slug, lesson.id).first<{ body: string }>(),
    c.env.DB.prepare("SELECT 1 FROM adult_bookmarks WHERE user_id = ? AND course = ? AND lesson = ?").bind(user.id, course.slug, lesson.id).first(),
    c.env.DB.prepare("SELECT question FROM adult_missed WHERE user_id = ? AND course = ? AND lesson = ?").bind(user.id, course.slug, lesson.id).all<{ question: string }>(),
    answersIn(c.env.DB, user.id, course.slug),
  ]);
  const last = latest(answers.filter((a) => a.lesson === lesson.id));
  const practice = practiceMark(lesson, last);
  const ref = (x: (typeof flat)[number] | undefined) => (x ? { id: x.id, title: x.title, open: x.open } : null);
  const { questions, drills, stops, ...rest } = lesson;
  const p = progress.get(lesson.id);
  return c.json({
    course: { slug: course.slug, title: course.title, language: course.language ?? null, accent: course.accent ?? null },
    stage: flat[i]!.stage,
    lesson: rest,
    questions: questions.map((q) => publicQuestion(q)),
    stops: stops.map((s) => ({ after: s.after, questions: s.questions.map((id) => ({ ...publicQuestion(drills.find((q) => q.id === id)!), last: last.get(id) ?? null })) })),
    practice, grade: lessonGrade(p?.best ?? null, practice),
    missed: missed.results.map((m) => m.question).filter((id) => questions.some((q) => q.id === id)),
    note: note?.body ?? "",
    bookmarked: !!mark,
    status: p?.status ?? null,
    best: p?.best ?? null,
    prev: ref(flat[i - 1]),
    next: ref(flat[i + 1]),
    outline: stages.find((s) => s.lessons.some((l) => l.id === lesson.id))!.lessons.map((l) => ({ id: l.id, title: l.title, status: l.status, kind: l.kind, open: l.open })),
  });
});

export async function saveProgress(db: D1Database, userId: string, course: string, lesson: string, done: boolean, percent: number | null) {
  const at = now();
  await db
    .prepare(
      `INSERT INTO adult_lesson_progress (user_id, course, lesson, status, best_percent, updated_at, completed_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)
       ON CONFLICT (user_id, course, lesson) DO UPDATE SET
         status = CASE WHEN status = 'done' OR excluded.status = 'done' THEN 'done' ELSE 'started' END,
         best_percent = CASE WHEN excluded.best_percent IS NULL THEN best_percent ELSE MAX(COALESCE(best_percent, 0), excluded.best_percent) END,
         updated_at = excluded.updated_at, completed_at = COALESCE(completed_at, excluded.completed_at)`,
    )
    .bind(userId, course, lesson, done ? "done" : "started", percent, at, done ? at : null)
    .run();
}

/** A short stable key for a card, so editing one card does not reset the others. */
export function cardKey(front: string): string {
  let h = 2166136261;
  for (let i = 0; i < front.length; i++) h = Math.imul(h ^ front.charCodeAt(i), 16777619);
  return (h >>> 0).toString(36);
}

async function queueCards(db: D1Database, userId: string, course: string, lesson: Lesson, today: string) {
  if (!lesson.cards.length) return;
  await db.batch(lesson.cards.map((card) =>
    db.prepare("INSERT INTO adult_reviews (user_id, course, card, lesson, due_on, updated_at) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT (user_id, course, card) DO NOTHING")
      .bind(userId, course, cardKey(card.front), lesson.id, today, now()),
  ));
}

studyRoutes.post("/courses/:course/lessons/:lesson/open", async (c) => {
  const user = c.get("adult");
  const r = await find(c.env.DB, user, c.req.param("course"), c.req.param("lesson"));
  if ("error" in r) return refuse(c, r.error!);
  await saveProgress(c.env.DB, user.id, r.course.slug, r.lesson.id, false, null);
  await touch(c.env.DB, user.id, todayIn(c.env.TIMEZONE));
  return c.json({ ok: true });
});

export const answerSchema = z.union([z.string().max(2000), z.array(z.string().max(500)).max(60)]);

/** Instant feedback on one question of the lesson quiz. Nothing is recorded until the quiz is handed in. */
studyRoutes.post("/courses/:course/lessons/:lesson/check", async (c) => {
  const { id, answer } = await parseBody(c, z.object({ id: z.string().max(10), answer: answerSchema }));
  const r = await find(c.env.DB, c.get("adult"), c.req.param("course"), c.req.param("lesson"));
  if ("error" in r) return refuse(c, r.error!);
  const q = r.lesson.questions.find((x) => x.id === id);
  return q ? c.json({ id, correct: isCorrect(q, answer), ...solution(q) }) : fail(c, 404, "not_found");
});

const answersSchema = z.object({
  mode: z.enum(["full", "missed"]).default("full"),
  answers: z.record(z.string(), answerSchema),
  seconds: z.number().min(0).max(1e6).default(0),
});

studyRoutes.post("/courses/:course/lessons/:lesson/quiz", async (c) => {
  const user = c.get("adult");
  const { mode, answers, seconds } = await parseBody(c, answersSchema);
  const r = await find(c.env.DB, user, c.req.param("course"), c.req.param("lesson"));
  if ("error" in r) return refuse(c, r.error!);
  const { course, lesson } = r;
  const db = c.env.DB;

  let questions = lesson.questions;
  if (mode === "missed") {
    const { results } = await db.prepare("SELECT question FROM adult_missed WHERE user_id = ? AND course = ? AND lesson = ?").bind(user.id, course.slug, lesson.id).all<{ question: string }>();
    const ids = new Set(results.map((m) => m.question));
    questions = questions.filter((q) => ids.has(q.id));
    if (!questions.length) return fail(c, 409, "nothing_missed", "There are no missed questions left.");
  }

  const results = questions.map((q) => ({ id: q.id, correct: isCorrect(q, answers[q.id]), ...solution(q) }));
  const correct = results.filter((x) => x.correct).length;
  const total = results.length;
  const percent = Math.round((100 * correct) / total);
  const today = todayIn(c.env.TIMEZONE);

  await db.batch([
    db.prepare("INSERT INTO adult_attempts (id, user_id, course, lesson, mode, correct, total, answers_json, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)")
      .bind(crypto.randomUUID(), user.id, course.slug, lesson.id, mode, correct, total, JSON.stringify(answers), now()),
    ...results.map((x) =>
      x.correct
        ? db.prepare("DELETE FROM adult_missed WHERE user_id = ? AND course = ? AND lesson = ? AND question = ?").bind(user.id, course.slug, lesson.id, x.id)
        : db.prepare("INSERT OR IGNORE INTO adult_missed (user_id, course, lesson, question) VALUES (?, ?, ?, ?)").bind(user.id, course.slug, lesson.id, x.id),
    ),
    ...(await recordAnswers(db, user.id, course.slug, today, questions.map((q, i) => ({ owner: lesson.id, q, source: "quiz" as const, correct: results[i]!.correct, answer: answers[q.id], seconds: Math.min(60, seconds / total) })))),
  ]);
  // Only a full quiz can pass a lesson: retrying the misses is practice.
  const passed = mode === "full" && percent >= PASS_PERCENT;
  await saveProgress(db, user.id, course.slug, lesson.id, passed, mode === "full" ? percent : null);
  if (mode === "full") await queueCards(db, user.id, course.slug, lesson, today);
  await touch(db, user.id, today);
  const practice = practiceMark(lesson, latest((await answersIn(db, user.id, course.slug)).filter((a) => a.lesson === lesson.id)));
  return c.json({ results, correct, total, percent, passed, passPercent: PASS_PERCENT, practice, grade: lessonGrade(percent, practice) });
});

// --- Flashcard review -------------------------------------------------------------------------------

type ReviewRow = { course: string; card: string; lesson: string; interval_days: number; ease: number; reps: number; lapses: number };

studyRoutes.get("/review", async (c) => {
  const user = c.get("adult");
  const only = c.req.query("course");
  const today = todayIn(c.env.TIMEZONE);
  const where = `user_id = ? AND due_on <= ?${only ? " AND course = ?" : ""}`;
  const binds = only ? [user.id, today, only] : [user.id, today];
  const [rows, count, next] = await Promise.all([
    c.env.DB.prepare(`SELECT * FROM adult_reviews WHERE ${where} ORDER BY due_on, updated_at LIMIT 40`).bind(...binds).all<ReviewRow>(),
    c.env.DB.prepare(`SELECT COUNT(*) AS n FROM adult_reviews WHERE ${where}`).bind(...binds).first<{ n: number }>(),
    c.env.DB.prepare("SELECT MIN(due_on) AS d, COUNT(*) AS n FROM adult_reviews WHERE user_id = ?").bind(user.id).first<{ d: string | null; n: number }>(),
  ]);
  const cards = [];
  for (const r of rows.results) {
    const course = await getCourse(c.env.DB, r.course);
    const lesson = course?.lessons[r.lesson];
    const card = lesson?.cards.find((x) => cardKey(x.front) === r.card);
    if (course && lesson && card) cards.push({ course: r.course, key: r.card, lesson: r.lesson, courseTitle: course.title, lessonTitle: lesson.title, front: card.front, back: card.back, reps: r.reps });
  }
  return c.json({ cards, due: count?.n ?? 0, totalCards: next?.n ?? 0, nextDue: next?.d ?? null });
});

studyRoutes.post("/review", async (c) => {
  const user = c.get("adult");
  const { course, key, rating } = await parseBody(c, z.object({ course: z.string().max(60), key: z.string().max(20), rating: z.enum(["again", "hard", "good", "easy"]) }));
  const row = await c.env.DB.prepare("SELECT * FROM adult_reviews WHERE user_id = ? AND course = ? AND card = ?").bind(user.id, course, key).first<ReviewRow>();
  if (!row) return fail(c, 404, "not_found");
  const s = schedule({ ...NEW_CARD, intervalDays: row.interval_days, ease: row.ease, reps: row.reps, lapses: row.lapses }, rating);
  const today = todayIn(c.env.TIMEZONE);
  const due = new Date(Date.parse(`${today}T00:00:00Z`) + s.intervalDays * 86_400_000).toISOString().slice(0, 10);
  await c.env.DB.prepare("UPDATE adult_reviews SET due_on = ?, interval_days = ?, ease = ?, reps = ?, lapses = ?, updated_at = ? WHERE user_id = ? AND course = ? AND card = ?")
    .bind(due, s.intervalDays, s.ease, s.reps, s.lapses, now(), user.id, course, key)
    .run();
  await touch(c.env.DB, user.id, today);
  return c.json({ due, intervalDays: s.intervalDays });
});

// --- Notes and bookmarks ----------------------------------------------------------------------------

studyRoutes.put("/courses/:course/lessons/:lesson/note", async (c) => {
  const user = c.get("adult");
  const { body } = await parseBody(c, z.object({ body: z.string().max(20_000) }));
  const { course, lesson } = c.req.param();
  if (!(await getCourse(c.env.DB, course))?.lessons[lesson]) return fail(c, 404, "not_found");
  if (!body.trim()) await c.env.DB.prepare("DELETE FROM adult_notes WHERE user_id = ? AND course = ? AND lesson = ?").bind(user.id, course, lesson).run();
  else await c.env.DB.prepare("INSERT INTO adult_notes (user_id, course, lesson, body, updated_at) VALUES (?, ?, ?, ?, ?) ON CONFLICT (user_id, course, lesson) DO UPDATE SET body = excluded.body, updated_at = excluded.updated_at")
    .bind(user.id, course, lesson, body, now()).run();
  return c.json({ ok: true });
});

studyRoutes.put("/courses/:course/lessons/:lesson/bookmark", async (c) => {
  const user = c.get("adult");
  const { on } = await parseBody(c, z.object({ on: z.boolean() }));
  const { course, lesson } = c.req.param();
  if (!(await getCourse(c.env.DB, course))?.lessons[lesson]) return fail(c, 404, "not_found");
  if (on) await c.env.DB.prepare("INSERT OR IGNORE INTO adult_bookmarks (user_id, course, lesson, created_at) VALUES (?, ?, ?, ?)").bind(user.id, course, lesson, now()).run();
  else await c.env.DB.prepare("DELETE FROM adult_bookmarks WHERE user_id = ? AND course = ? AND lesson = ?").bind(user.id, course, lesson).run();
  return c.json({ bookmarked: on });
});

studyRoutes.get("/notebook", async (c) => {
  const user = c.get("adult");
  const [notes, marks, courses] = await Promise.all([
    c.env.DB.prepare("SELECT course, lesson, body, updated_at AS at FROM adult_notes WHERE user_id = ? ORDER BY updated_at DESC").bind(user.id).all<{ course: string; lesson: string; body: string; at: string }>(),
    c.env.DB.prepare("SELECT course, lesson, created_at AS at FROM adult_bookmarks WHERE user_id = ? ORDER BY created_at DESC").bind(user.id).all<{ course: string; lesson: string; at: string }>(),
    listCourses(c.env.DB),
  ]);
  const named = <T extends { course: string; lesson: string }>(rows: T[]) =>
    rows.map((r) => {
      const course = courses.find((x) => x.course.slug === r.course)?.course;
      return { ...r, courseTitle: course?.title ?? r.course, title: course?.lessons[r.lesson]?.title ?? r.lesson };
    });
  return c.json({ notes: named(notes.results), bookmarks: named(marks.results) });
});
