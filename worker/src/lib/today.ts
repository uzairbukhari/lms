import { activeStudents, studentDigest, type Alert } from "./digest";
import { pathsFor } from "./path";
import { localDayStart } from "./quest";

export type TodayStudent = {
  id: string; name: string;
  partsToday: { topic: string; part: string }[];
  quizzesToday: { topic: string; percent: number | null; mode: string }[];
  rememberDone: boolean;
  alerts: Alert[];
  /** The next topic still locked on her path, for the one-click "open early" button. */
  nextLocked: { lessonId: string; title: string } | null;
};

const partTitle = (source: string, subId: string) => {
  try { return (JSON.parse(source) as { sub_lessons?: { id: string; title: string }[] }).sub_lessons?.find((s) => s.id === subId)?.title ?? subId; } catch { return subId; }
};

/** What each child in a class did today, who needs a look, and the next topic that could be opened early. */
export async function todayFor(db: D1Database, now: Date, timeZone: string): Promise<{ generatedAt: string; students: TodayStudent[] }> {
  const since = localDayStart(now, timeZone);
  const students = await activeStudents(db);
  const out = await Promise.all(students.map(async (s): Promise<TodayStudent> => {
    const [parts, quizzes, remember, digest, paths] = await Promise.all([
      db.prepare("SELECT p.sub_id AS subId, l.title AS topic, l.source_json AS source FROM sub_lesson_progress p JOIN lessons l ON l.id = p.lesson_id WHERE p.user_id = ? AND p.viewed = 1 AND p.updated_at >= ? ORDER BY p.updated_at").bind(s.id, since).all<{ subId: string; topic: string; source: string }>(),
      db.prepare("SELECT l.title AS topic, a.percent AS percent, a.mode AS mode FROM quiz_attempts a LEFT JOIN lessons l ON l.id = a.lesson_id WHERE a.user_id = ? AND a.status = 'submitted' AND a.submitted_at >= ? AND a.scope_key NOT LIKE 'remember:%' ORDER BY a.submitted_at").bind(s.id, since).all<{ topic: string | null; percent: number | null; mode: string }>(),
      db.prepare("SELECT 1 FROM quiz_attempts WHERE user_id = ? AND scope_key LIKE 'remember:%' AND status = 'submitted' AND submitted_at >= ? LIMIT 1").bind(s.id, since).first(),
      studentDigest(db, s, now.toISOString()),
      pathsFor(db, s.id),
    ]);
    const locked = paths.flatMap((p) => p.topics).find((t) => t.status === "locked");
    return {
      id: s.id, name: s.name,
      partsToday: parts.results.map((r) => ({ topic: r.topic, part: partTitle(r.source, r.subId) })),
      quizzesToday: quizzes.results.map((q) => ({ topic: q.topic ?? "A quiz", percent: q.percent === null ? null : Math.round(q.percent), mode: q.mode })),
      rememberDone: !!remember,
      alerts: digest.alerts,
      nextLocked: locked ? { lessonId: locked.lessonId, title: locked.title } : null,
    };
  }));
  return { generatedAt: now.toISOString(), students: out };
}
