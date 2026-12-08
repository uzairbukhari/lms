import { activeStudents, studentDigest, type Alert } from "./digest";
import { pathsFor } from "./path";
import { localDayStart } from "./quest";

export const DAILY_GOAL_MINUTES = 45;

/**
 * About how long a child worked: activity timestamps closer than 10 minutes belong to one sitting, and each sitting
 * counts from its first to its last stamp plus two minutes for the last thing she did. Pure, so it can be tested.
 */
export function activeMinutes(stamps: string[]): number {
  const ms = stamps.map((t) => Date.parse(t.includes("T") ? t : `${t.replace(" ", "T")}Z`)).filter((n) => !Number.isNaN(n)).sort((a, b) => a - b);
  let total = 0;
  let start = 0;
  for (let i = 0; i < ms.length; i++) {
    const last = i === ms.length - 1 || ms[i + 1]! - ms[i]! > 10 * 60_000;
    if (last) { total += (ms[i]! - ms[start]!) / 60_000 + 2; start = i + 1; }
  }
  return Math.round(total);
}

export type TodayStudent = {
  id: string; name: string;
  /** About how many minutes she has worked today, against DAILY_GOAL_MINUTES. */
  minutes: number; goalMinutes: number;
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
    const [parts, quizzes, remember, digest, paths, stamps] = await Promise.all([
      db.prepare("SELECT p.sub_id AS subId, l.title AS topic, l.source_json AS source FROM sub_lesson_progress p JOIN lessons l ON l.id = p.lesson_id WHERE p.user_id = ? AND p.viewed = 1 AND p.updated_at >= ? ORDER BY p.updated_at").bind(s.id, since).all<{ subId: string; topic: string; source: string }>(),
      db.prepare("SELECT l.title AS topic, a.percent AS percent, a.mode AS mode FROM quiz_attempts a LEFT JOIN lessons l ON l.id = a.lesson_id WHERE a.user_id = ? AND a.status = 'submitted' AND a.submitted_at >= ? AND a.scope_key NOT LIKE 'remember:%' ORDER BY a.submitted_at").bind(s.id, since).all<{ topic: string | null; percent: number | null; mode: string }>(),
      db.prepare("SELECT 1 FROM quiz_attempts WHERE user_id = ? AND scope_key LIKE 'remember:%' AND status = 'submitted' AND submitted_at >= ? LIMIT 1").bind(s.id, since).first(),
      studentDigest(db, s, now.toISOString()),
      pathsFor(db, s.id),
      db.prepare("SELECT t FROM (SELECT updated_at AS t FROM sub_lesson_progress WHERE user_id = ?1 UNION ALL SELECT submitted_at FROM quiz_attempts WHERE user_id = ?1 AND status = 'submitted' UNION ALL SELECT started_at FROM quiz_attempts WHERE user_id = ?1 UNION ALL SELECT played_at FROM game_plays WHERE user_id = ?1) WHERE t >= ?2").bind(s.id, since).all<{ t: string }>(),
    ]);
    const locked = paths.flatMap((p) => p.topics).find((t) => t.status === "locked");
    return {
      id: s.id, name: s.name,
      minutes: activeMinutes(stamps.results.map((r) => r.t)), goalMinutes: DAILY_GOAL_MINUTES,
      partsToday: parts.results.map((r) => ({ topic: r.topic, part: partTitle(r.source, r.subId) })),
      quizzesToday: quizzes.results.map((q) => ({ topic: q.topic ?? "A quiz", percent: q.percent === null ? null : Math.round(q.percent), mode: q.mode })),
      rememberDone: !!remember,
      alerts: digest.alerts,
      nextLocked: locked ? { lessonId: locked.lessonId, title: locked.title } : null,
    };
  }));
  return { generatedAt: now.toISOString(), students: out };
}
