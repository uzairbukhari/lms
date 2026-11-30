// Skill mastery: how well a child knows each part of a topic, worked out from the answers she has actually given.
// A "skill" is one part of a topic (lesson + sub-lesson). Levels are derived from history every time they are read, so
// they are always consistent with the records (class archives, deletions and backfills need no extra bookkeeping).
//
//   0 New  ->  1 Trying  ->  2 Getting there  ->  3 Got it  ->  4 Mastered
//
// Rules (all gentle): one step up per session at most; "Mastered" needs a strong session at least 7 days after "Got it";
// a weak session drops one level (Mastered falls to Got it, never below Trying); a skill left alone for 30 days shows one
// level lower until she practises it again.

export const LEVELS = ["New", "Trying", "Getting there", "Got it", "Mastered"] as const;
export type SkillLevel = 0 | 1 | 2 | 3 | 4;

/** Answers given together (one quiz attempt). */
export type Session = { at: string; answered: number; correct: number };
export type MiniEvidence = { best: number | null; at: string | null };
export type Skill = {
  level: SkillLevel;
  label: (typeof LEVELS)[number];
  /** Level before the 30-day fade is applied. */
  earned: SkillLevel;
  answered: number;
  correct: number;
  lastSeen: string | null;
  /** When it reached Mastered (for the "new" ribbon in the collection). */
  masteredAt: string | null;
};

export const DAY_MS = 86_400_000;
export const REVIEW_GAP_DAYS = 7;
export const FADE_DAYS = 30;

const ms = (iso: string) => Date.parse(iso.includes("T") ? iso : `${iso.replace(" ", "T")}Z`);
const daysBetween = (a: string, b: string) => (ms(b) - ms(a)) / DAY_MS;

export function skillFrom(sessions: Session[], mini: MiniEvidence | null, now: string): Skill {
  const ordered = [...sessions].filter((s) => s.answered > 0).sort((a, b) => ms(a.at) - ms(b.at));
  let level: SkillLevel = 0;
  let gotAt: string | null = null;
  let masteredAt: string | null = null;
  for (const s of ordered) {
    const accuracy = s.correct / s.answered;
    // The very first session only ever earns Trying; every later session moves at most one step.
    if (level === 0) { level = 1; continue; }
    if (s.answered >= 2 && accuracy < 0.5) {
      // A weak session: one step down, never below Trying, Mastered falls to Got it.
      level = (level === 4 ? 3 : Math.max(1, level - 1)) as SkillLevel;
      if (level < 3) gotAt = null;
      if (level < 4) masteredAt = null;
      continue;
    }
    const passes = s.answered >= 2 && accuracy >= 0.6;
    const strong = s.answered >= 3 && accuracy >= 0.8;
    if (level === 1 && passes) level = 2;
    else if (level === 2 && strong) { level = 3; gotAt = s.at; }
    else if (level === 3 && strong) {
      if (!gotAt) gotAt = s.at;
      else if (daysBetween(gotAt, s.at) >= REVIEW_GAP_DAYS) { level = 4; masteredAt = s.at; }
    }
  }
  // Mini quizzes only record a best score, so they count as evidence up to "Getting there" and no further.
  if (mini && mini.best !== null) {
    const fromMini: SkillLevel = mini.best >= 70 ? 2 : 1;
    if (fromMini > level) level = fromMini;
  }
  const lastSeen = ordered.length ? ordered[ordered.length - 1]!.at : mini?.at ?? null;
  let shown = level;
  if (lastSeen && level >= 2 && daysBetween(lastSeen, now) > FADE_DAYS) shown = (level - 1) as SkillLevel;
  return {
    level: shown,
    label: LEVELS[shown],
    earned: level,
    answered: ordered.reduce((n, s) => n + s.answered, 0),
    correct: ordered.reduce((n, s) => n + s.correct, 0),
    lastSeen,
    masteredAt,
  };
}

export type SkillKey = `${string}::${string}`;
export const skillKey = (lessonId: string, subId: string): SkillKey => `${lessonId}::${subId}`;

type SessionRow = { lesson_id: string; sub_id: string; at: string; answered: number; correct: number };
type MiniRow = { lesson_id: string; sub_id: string; best: number | null; at: string | null };

/** Every skill this child has touched, keyed by lesson and part. Pass lessonIds to narrow the query. */
export async function skillsFor(db: D1Database, userId: string, now: string, lessonIds?: string[]): Promise<Map<SkillKey, Skill>> {
  const scope = lessonIds && lessonIds.length ? ` AND a.lesson_id IN (${lessonIds.map(() => "?").join(",")})` : "";
  const miniScope = lessonIds && lessonIds.length ? ` AND lesson_id IN (${lessonIds.map(() => "?").join(",")})` : "";
  const extra = lessonIds && lessonIds.length ? lessonIds : [];
  const [sessions, minis] = await Promise.all([
    db
      .prepare(
        `SELECT a.lesson_id AS lesson_id, q.sub_lesson AS sub_id, a.submitted_at AS at, COUNT(*) AS answered, SUM(aa.is_correct) AS correct
           FROM attempt_answers aa
           JOIN quiz_attempts a ON a.id = aa.attempt_id
           JOIN questions q ON q.id = aa.question_id
          WHERE a.user_id = ? AND a.status = 'submitted' AND a.lesson_id IS NOT NULL AND q.sub_lesson IS NOT NULL${scope}
          GROUP BY a.id, q.sub_lesson`,
      )
      .bind(userId, ...extra)
      .all<SessionRow>(),
    db
      .prepare(`SELECT lesson_id, sub_id, mini_best AS best, updated_at AS at FROM sub_lesson_progress WHERE user_id = ? AND mini_best IS NOT NULL${miniScope}`)
      .bind(userId, ...extra)
      .all<MiniRow>(),
  ]);
  const grouped = new Map<SkillKey, Session[]>();
  for (const r of sessions.results) {
    const k = skillKey(r.lesson_id, r.sub_id);
    const list = grouped.get(k) ?? [];
    list.push({ at: r.at, answered: r.answered, correct: r.correct ?? 0 });
    grouped.set(k, list);
  }
  const miniBy = new Map<SkillKey, MiniEvidence>(minis.results.map((m) => [skillKey(m.lesson_id, m.sub_id), { best: m.best, at: m.at }]));
  const out = new Map<SkillKey, Skill>();
  for (const k of new Set([...grouped.keys(), ...miniBy.keys()])) out.set(k, skillFrom(grouped.get(k) ?? [], miniBy.get(k) ?? null, now));
  return out;
}
