import { buildSlides } from "@lms/schema";
import { Hono } from "hono";
import { z } from "zod";
import type { AppEnv } from "../env";
import { collectionFor } from "../lib/collection";
import { skillsFor, skillKey } from "../lib/mastery";
import { pathsFor } from "../lib/path";
import { activityFor, chooseUpNext } from "../lib/upnext";
import { fail, parseBody } from "../lib/http";
import { todayIn, visibleLessonsFor, type Phase, type VisibleLesson } from "../lib/visibility";
import { requireStudent } from "../middleware/auth";

/** What a signed-in child can see and do. Every lesson request goes through visibleLessonsFor. */
export const studentRoutes = new Hono<AppEnv>();
// Scoped paths (not "*") so unknown /api routes still fall through to the JSON 404.
for (const path of ["/home", "/paths", "/collection", "/lessons/:id", "/lessons/:id/progress", "/lessons/:id/parts/:subId", "/lessons/:id/ratings"]) studentRoutes.use(path, requireStudent);

type LessonRow = {
  id: string; slug: string; title: string; subject: string; summary: string; minutes: number;
  unit: string | null; version: number; content_json: string; source_json: string;
};

type Card = {
  id: string; slug: string; title: string; subject: string; summary: string; minutes: number;
  semester: number | null; week: number | null; phase: Phase;
  /** How many slides the lesson deck has, so the home screen can show how far through the child is. */
  slideCount: number;
  progress: { status: "started" | "completed"; lastBlock: number } | null;
  quiz: { attempts: number; bestPercent: number | null; latestPercent: number | null } | null;
};

async function cardsFor(db: D1Database, userId: string, visible: VisibleLesson[]): Promise<Card[]> {
  if (visible.length === 0) return [];
  const ids = visible.map((v) => v.lessonId);
  const marks = ids.map(() => "?").join(",");
  const [lessons, progress, attempts] = await Promise.all([
    db.prepare(`SELECT id, slug, title, subject_id AS subject, summary, estimated_minutes AS minutes, content_json FROM lessons WHERE id IN (${marks})`).bind(...ids).all<{ id: string; slug: string; title: string; subject: string; summary: string; minutes: number; content_json: string }>(),
    db.prepare(`SELECT lesson_id, status, last_block FROM lesson_progress WHERE user_id = ? AND lesson_id IN (${marks})`).bind(userId, ...ids).all<{ lesson_id: string; status: "started" | "completed"; last_block: number }>(),
    db
      .prepare(
        `SELECT lesson_id, COUNT(*) AS attempts, MAX(percent) AS best,
                (SELECT x.percent FROM quiz_attempts x WHERE x.user_id = a.user_id AND x.lesson_id = a.lesson_id AND x.status = 'submitted'
                  ORDER BY x.submitted_at DESC, x.attempt_number DESC LIMIT 1) AS latest
           FROM quiz_attempts a WHERE a.user_id = ? AND a.status = 'submitted' AND a.lesson_id IN (${marks}) GROUP BY a.lesson_id`,
      )
      .bind(userId, ...ids)
      .all<{ lesson_id: string; attempts: number; best: number | null; latest: number | null }>(),
  ]);
  return visible
    .map((v): Card | null => {
      const l = lessons.results.find((x) => x.id === v.lessonId);
      if (!l) return null;
      const { content_json, ...lesson } = l;
      const p = progress.results.find((x) => x.lesson_id === v.lessonId);
      const a = attempts.results.find((x) => x.lesson_id === v.lessonId);
      return {
        ...lesson,
        slideCount: buildSlides({ title: "", summary: "", minutes: 0, objectives: [] }, JSON.parse(content_json)).length,
        semester: v.semester,
        week: v.week,
        phase: v.phase,
        progress: p ? { status: p.status, lastBlock: p.last_block } : null,
        quiz: a ? { attempts: a.attempts, bestPercent: a.best, latestPercent: a.latest } : { attempts: 0, bestPercent: null, latestPercent: null },
      };
    })
    .filter((c): c is Card => c !== null);
}

/** The home screen: this week's lessons, anything opened early, and the read-only look-back list. Never future weeks. */
studentRoutes.get("/home", async (c) => {
  const user = c.get("user");
  const today = todayIn(c.env.TIMEZONE);
  const vis = await visibleLessonsFor(c.env.DB, user.id, today);
  const cards = await cardsFor(c.env.DB, user.id, vis.lessons);
  const sortOrder = (a: Card, b: Card) => (b.semester ?? 0) - (a.semester ?? 0) || (b.week ?? 0) - (a.week ?? 0) || a.title.localeCompare(b.title);
  return c.json({
    today: vis.today,
    now: vis.now,
    thisWeek: cards.filter((x) => x.phase === "current").sort((a, b) => a.subject.localeCompare(b.subject)),
    early: cards.filter((x) => x.phase === "early"),
    open: cards.filter((x) => x.phase === "open").sort(sortOrder),
    lookBack: cards.filter((x) => x.phase === "past").sort(sortOrder),
  });
});

/** The subject paths for classes on a mastery path: each topic is done, current, opened early or locked. */
studentRoutes.get("/paths", async (c) => {
  const userId = c.get("user").id;
  const paths = await pathsFor(c.env.DB, userId);
  return c.json({ paths, upNext: chooseUpNext(paths, await activityFor(c.env.DB, userId, paths)) });
});

/** Everything the player needs for one lesson, if this child is allowed to open it. Quiz answers are never included. */
studentRoutes.get("/lessons/:id", async (c) => {
  const user = c.get("user");
  const id = c.req.param("id");
  const vis = await visibleLessonsFor(c.env.DB, user.id, todayIn(c.env.TIMEZONE));
  const v = vis.lessons.find((l) => l.lessonId === id);
  if (!v) return fail(c, 404, "not_found"); // 404, not 403: a hidden lesson should not even be confirmed to exist
  const row = await c.env.DB
    .prepare("SELECT id, slug, title, subject_id AS subject, summary, estimated_minutes AS minutes, unit, current_version AS version, content_json, source_json FROM lessons WHERE id = ?")
    .bind(id)
    .first<LessonRow>();
  if (!row) return fail(c, 404, "not_found");
  const file = JSON.parse(row.source_json) as TopicFile;
  const progress = await c.env.DB
    .prepare("SELECT status, last_block AS lastBlock FROM lesson_progress WHERE user_id = ? AND lesson_id = ?")
    .bind(user.id, id)
    .first<{ status: string; lastBlock: number }>();
  return c.json({
    lesson: {
      id: row.id, slug: row.slug, title: row.title, subject: row.subject, summary: row.summary, minutes: row.minutes,
      unit: row.unit, objectives: file.lesson.learning_objectives, semester: v.semester, week: v.week, phase: v.phase,
    },
    blocks: JSON.parse(row.content_json),
    quiz: { questionCount: (file.quiz.questions as { variant_of?: string }[]).filter((q) => !q.variant_of).length, passPercent: file.quiz.pass_percent ?? 70 },
    progress,
    readOnly: v.phase === "past",
    topic: file.sub_lessons ? await topicFor(c.env.DB, user.id, id, file) : undefined,
  });
});

type TopicFile = {
  lesson: { learning_objectives: string[]; success_criteria?: string[]; standards?: unknown[]; real_life?: string; warm_up?: unknown[] };
  sub_lessons?: { id: string; kind: string; title: string; blocks: unknown[]; mini_quiz: unknown[] }[];
  quiz: { questions: unknown[]; pass_percent?: number };
};

/** The topic screen: each sub-lesson with the child's progress, "I can" ratings, and what to practise again after a short big quiz. */
async function topicFor(db: D1Database, userId: string, lessonId: string, file: TopicFile) {
  const subs = file.sub_lessons ?? [];
  const skills = await skillsFor(db, userId, new Date().toISOString(), [lessonId]);
  const [progress, ratings, last] = await Promise.all([
    db.prepare("SELECT sub_id AS subId, viewed, mini_best AS miniBest FROM sub_lesson_progress WHERE user_id = ? AND lesson_id = ?").bind(userId, lessonId).all<{ subId: string; viewed: number; miniBest: number | null }>(),
    db.prepare("SELECT criterion_index AS i, rating FROM self_ratings WHERE user_id = ? AND lesson_id = ?").bind(userId, lessonId).all<{ i: number; rating: number }>(),
    db
      .prepare("SELECT id, percent, passed FROM quiz_attempts WHERE user_id = ? AND lesson_id = ? AND status = 'submitted' ORDER BY submitted_at DESC, attempt_number DESC LIMIT 1")
      .bind(userId, lessonId)
      .first<{ id: string; percent: number; passed: number }>(),
  ]);
  // Practise again: sub-lessons with wrong answers in the latest big quiz, when it was not passed.
  let practise: { subId: string; title: string; wrong: number; total: number }[] = [];
  if (last && last.passed !== 1) {
    const rows = (
      await db
        .prepare(`SELECT q.sub_lesson AS subId, COUNT(*) AS total, SUM(1 - aa.is_correct) AS wrong
                    FROM attempt_answers aa JOIN questions q ON q.id = aa.question_id
                   WHERE aa.attempt_id = ? AND q.sub_lesson IS NOT NULL GROUP BY q.sub_lesson`)
        .bind(last.id)
        .all<{ subId: string; total: number; wrong: number }>()
    ).results;
    practise = rows
      .filter((r) => r.wrong > 0)
      .map((r) => ({ subId: r.subId, title: subs.find((x) => x.id === r.subId)?.title ?? r.subId, wrong: r.wrong, total: r.total }))
      .sort((a, b) => b.wrong - a.wrong);
  }
  return {
    successCriteria: file.lesson.success_criteria ?? [],
    realLife: file.lesson.real_life ?? null,
    warmUp: file.lesson.warm_up ?? [],
    ratings: ratings.results.map((r) => ({ index: r.i, rating: r.rating })),
    lastQuiz: last ? { percent: last.percent, passed: last.passed === 1 } : null,
    practise,
    subLessons: subs.map((sub) => {
      const p = progress.results.find((x) => x.subId === sub.id);
      const k = skills.get(skillKey(lessonId, sub.id));
      return { id: sub.id, kind: sub.kind, title: sub.title, viewed: p?.viewed === 1, miniBest: p?.miniBest ?? null, miniCount: sub.mini_quiz.length, weak: practise.some((x) => x.subId === sub.id), skill: { level: k?.level ?? 0, label: k?.label ?? "New" } };
    }),
  };
}

/** The Collection book: a collectible for every topic part the child has Mastered, and the ones that are nearly there. */
studentRoutes.get("/collection", async (c) => c.json(await collectionFor(c.env.DB, c.get("user").id, new Date().toISOString())));

/** One sub-lesson: its slides and mini quiz. Mini quizzes are marked on screen like in-lesson checks. */
studentRoutes.get("/lessons/:id/parts/:subId", async (c) => {
  const user = c.get("user");
  const id = c.req.param("id");
  const vis = await visibleLessonsFor(c.env.DB, user.id, todayIn(c.env.TIMEZONE));
  const v = vis.lessons.find((l) => l.lessonId === id);
  if (!v) return fail(c, 404, "not_found");
  const row = await c.env.DB.prepare("SELECT title, subject_id AS subject, source_json FROM lessons WHERE id = ?").bind(id).first<{ title: string; subject: string; source_json: string }>();
  const sub = row && (JSON.parse(row.source_json) as TopicFile).sub_lessons?.find((x) => x.id === c.req.param("subId"));
  if (!row || !sub) return fail(c, 404, "not_found");
  return c.json({ topicTitle: row.title, subject: row.subject, sub: { id: sub.id, kind: sub.kind, title: sub.title }, blocks: sub.blocks, miniQuiz: sub.mini_quiz, readOnly: v.phase === "past" });
});

/** Save a sub-lesson as viewed and/or its mini quiz score (the best is kept). Not saved when looking back. */
studentRoutes.put("/lessons/:id/parts/:subId", async (c) => {
  const user = c.get("user");
  const id = c.req.param("id");
  const subId = c.req.param("subId");
  const vis = await visibleLessonsFor(c.env.DB, user.id, todayIn(c.env.TIMEZONE));
  const v = vis.lessons.find((l) => l.lessonId === id);
  if (!v) return fail(c, 404, "not_found");
  const body = await parseBody(c, z.object({ viewed: z.boolean().optional(), miniPercent: z.number().int().min(0).max(100).optional() }));
  if (v.phase === "past") return c.json({ ok: true, unchanged: true });
  await c.env.DB
    .prepare(
      `INSERT INTO sub_lesson_progress (user_id, lesson_id, sub_id, viewed, mini_best, mini_attempts) VALUES (?, ?, ?, ?, ?, ?)
       ON CONFLICT (user_id, lesson_id, sub_id) DO UPDATE SET viewed = MAX(viewed, excluded.viewed),
         mini_best = CASE WHEN excluded.mini_best IS NULL THEN mini_best WHEN mini_best IS NULL THEN excluded.mini_best ELSE MAX(mini_best, excluded.mini_best) END,
         mini_attempts = mini_attempts + excluded.mini_attempts, updated_at = datetime('now')`,
    )
    .bind(user.id, id, subId, body.viewed || body.miniPercent !== undefined ? 1 : 0, body.miniPercent ?? null, body.miniPercent !== undefined ? 1 : 0)
    .run();
  return c.json({ ok: true });
});

/** The child's own "I can" ratings (1 not yet, 2 nearly, 3 got it). The parent sees these beside the quiz result. */
studentRoutes.put("/lessons/:id/ratings", async (c) => {
  const user = c.get("user");
  const id = c.req.param("id");
  const vis = await visibleLessonsFor(c.env.DB, user.id, todayIn(c.env.TIMEZONE));
  if (!vis.lessons.some((l) => l.lessonId === id)) return fail(c, 404, "not_found");
  const body = await parseBody(c, z.object({ ratings: z.array(z.object({ index: z.number().int().min(0).max(7), rating: z.number().int().min(1).max(3) })).min(1).max(8) }));
  await c.env.DB.batch(
    body.ratings.map((r) =>
      c.env.DB
        .prepare("INSERT INTO self_ratings (user_id, lesson_id, criterion_index, rating) VALUES (?, ?, ?, ?) ON CONFLICT (user_id, lesson_id, criterion_index) DO UPDATE SET rating = excluded.rating, updated_at = datetime('now')")
        .bind(user.id, id, r.index, r.rating),
    ),
  );
  return c.json({ ok: true });
});

/**
 * Remember where the child is in a lesson. A lesson that is already completed is never changed by revisiting it,
 * so looking back at old lessons cannot alter recorded progress.
 */
studentRoutes.put("/lessons/:id/progress", async (c) => {
  const user = c.get("user");
  const id = c.req.param("id");
  const vis = await visibleLessonsFor(c.env.DB, user.id, todayIn(c.env.TIMEZONE));
  if (!vis.lessons.some((l) => l.lessonId === id)) return fail(c, 404, "not_found");
  const body = await parseBody(c, z.object({ lastBlock: z.number().int().min(0).max(200), completed: z.boolean().optional(), addSeconds: z.number().int().min(0).max(1800).optional() }));
  const existing = await c.env.DB.prepare("SELECT status FROM lesson_progress WHERE user_id = ? AND lesson_id = ?").bind(user.id, id).first<{ status: string }>();
  if (existing?.status === "completed") return c.json({ ok: true, unchanged: true });
  if (!existing) {
    await c.env.DB
      .prepare("INSERT INTO lesson_progress (user_id, lesson_id, status, last_block, completed_at, time_spent_sec) VALUES (?, ?, ?, ?, ?, ?)")
      .bind(user.id, id, body.completed ? "completed" : "started", body.lastBlock, body.completed ? new Date().toISOString() : null, body.addSeconds ?? 0)
      .run();
  } else {
    await c.env.DB
      .prepare("UPDATE lesson_progress SET status = ?, last_block = ?, completed_at = ?, time_spent_sec = time_spent_sec + ? WHERE user_id = ? AND lesson_id = ?")
      .bind(body.completed ? "completed" : "started", body.lastBlock, body.completed ? new Date().toISOString() : null, body.addSeconds ?? 0, user.id, id)
      .run();
  }
  return c.json({ ok: true });
});
