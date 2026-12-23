import { partInfo } from "./collection";
import { skillsFor } from "./mastery";

// The parent's weekly picture: what each child did, who needs a look, and a heatmap of how well each part is known.
// Everything is derived from existing records. Alerts are deliberately few and kind: a prompt to sit with her, never a score.

export type AlertKind = "struggling" | "hints" | "stuck" | "quiet";
export type Alert = { kind: AlertKind; text: string };

/** One child's answers to one part in one quiz attempt. */
export type PartSession = { at: string; lessonId: string; subId: string; partTitle: string; topicTitle: string; answered: number; correct: number; hints: number };

export type AlertInput = {
  name: string;
  /** Sessions from the last 14 days. */
  sessions: PartSession[];
  /** Open "I'm stuck" presses in the last 7 days, by lesson title. */
  stuck: { lessonTitle: string; n: number }[];
  /** When she last did anything (a part or a quiz), if ever. */
  lastActive: string | null;
};

const DAY = 86_400_000;
const ms = (iso: string) => Date.parse(iso.includes("T") ? iso : `${iso.replace(" ", "T")}Z`);
const day = (iso: string) => new Date(ms(iso)).toLocaleDateString("en-GB", { day: "numeric", month: "long", timeZone: "UTC" });
export const QUIET_DAYS = 4;

/** The rules, kept pure so they can be tested without a database. At most 6 alerts, most urgent first. */
export function buildAlerts(i: AlertInput, now: string): Alert[] {
  const out: Alert[] = [];
  // Struggling: her latest session on a part (4+ answers) was under half right.
  const latest = new Map<string, PartSession>();
  for (const s of [...i.sessions].sort((a, b) => ms(a.at) - ms(b.at))) latest.set(`${s.lessonId}::${s.subId}`, s);
  for (const s of latest.values()) {
    if (s.answered >= 4 && s.correct / s.answered < 0.5) out.push({ kind: "struggling", text: `${i.name} found “${s.partTitle}” (${s.topicTitle}) hard: ${s.correct} of ${s.answered} right on ${day(s.at)}. A few minutes together would help.` });
  }
  // Heavy hints: she asked for a hint on at least half the questions of a part.
  for (const s of latest.values()) {
    if (s.answered >= 4 && s.hints / s.answered >= 0.5 && s.correct / s.answered >= 0.5) out.push({ kind: "hints", text: `${i.name} used hints on ${s.hints} of ${s.answered} questions in “${s.partTitle}”. She got there, but it is not secure yet.` });
  }
  for (const s of i.stuck) out.push({ kind: "stuck", text: `${i.name} pressed “I'm stuck” ${s.n === 1 ? "once" : `${s.n} times`} in “${s.lessonTitle}”.` });
  if (i.lastActive) {
    const quietDays = Math.floor((ms(now) - ms(i.lastActive)) / DAY);
    if (quietDays >= QUIET_DAYS) out.push({ kind: "quiet", text: `${i.name} has not practised for ${quietDays} days (last on ${day(i.lastActive)}).` });
  }
  return out.slice(0, 6);
}

type SessionRow = { lesson_id: string; sub_id: string; at: string; answered: number; correct: number; hints: number };

const stamp = (iso: string) => iso.slice(0, 19).replace("T", " ");
const daysBack = (now: string, n: number) => stamp(new Date(ms(now) - n * DAY).toISOString());

export type StudentRef = { id: string; name: string };

/** Everyone who is learning right now: not the test student, not an archived record, still active, and assigned to a class. */
export async function activeStudents(db: D1Database): Promise<StudentRef[]> {
  const { results } = await db
    .prepare("SELECT id, display_name AS name FROM users WHERE role = 'student' AND is_test = 0 AND is_active = 1 AND archive_class_id IS NULL AND EXISTS (SELECT 1 FROM class_members m WHERE m.user_id = users.id) ORDER BY display_name")
    .all<StudentRef>();
  return results;
}

export type StudentDigest = {
  id: string; name: string;
  partsFinished: number;
  quizzes: number; averagePercent: number | null;
  newKeepsakes: string[];
  mastery: { mastered: number; gotIt: number; gettingThere: number; trying: number };
  alerts: Alert[];
};

export async function studentDigest(db: D1Database, s: StudentRef, now: string): Promise<StudentDigest> {
  const since7 = daysBack(now, 7);
  const [sessionRows, stuckRows, progress, quizzes, active] = await Promise.all([
    db
      .prepare(
        `SELECT a.lesson_id AS lesson_id, q.sub_lesson AS sub_id, a.submitted_at AS at, COUNT(*) AS answered, SUM(aa.is_correct) AS correct, SUM(aa.used_hint) AS hints
           FROM attempt_answers aa JOIN quiz_attempts a ON a.id = aa.attempt_id JOIN questions q ON q.id = aa.question_id
          WHERE a.user_id = ? AND a.status = 'submitted' AND a.lesson_id IS NOT NULL AND q.sub_lesson IS NOT NULL AND a.submitted_at >= ?
          GROUP BY a.id, q.sub_lesson`,
      )
      .bind(s.id, daysBack(now, 14))
      .all<SessionRow>(),
    db
      .prepare("SELECT l.title AS lessonTitle, COUNT(*) AS n FROM stuck_flags f JOIN lessons l ON l.id = f.lesson_id WHERE f.user_id = ? AND f.status = 'open' AND f.created_at >= ? GROUP BY f.lesson_id")
      .bind(s.id, since7)
      .all<{ lessonTitle: string; n: number }>(),
    db.prepare("SELECT COUNT(*) AS n FROM sub_lesson_progress WHERE user_id = ? AND viewed = 1 AND updated_at >= ?").bind(s.id, since7).first<{ n: number }>(),
    db.prepare("SELECT COUNT(*) AS n, AVG(percent) AS avg FROM quiz_attempts WHERE user_id = ? AND status = 'submitted' AND submitted_at >= ?").bind(s.id, since7).first<{ n: number; avg: number | null }>(),
    db
      .prepare("SELECT MAX(t) AS at FROM (SELECT MAX(updated_at) AS t FROM sub_lesson_progress WHERE user_id = ? UNION ALL SELECT MAX(submitted_at) FROM quiz_attempts WHERE user_id = ? AND status = 'submitted' UNION ALL SELECT MAX(started_at) FROM quiz_attempts WHERE user_id = ? UNION ALL SELECT MAX(played_at) FROM game_plays WHERE user_id = ? UNION ALL SELECT MAX(created_at) FROM stuck_flags WHERE user_id = ?)")
      .bind(s.id, s.id, s.id, s.id, s.id)
      .first<{ at: string | null }>(),
  ]);
  const skills = await skillsFor(db, s.id, now);
  const lessonIds = [...new Set([...[...skills.keys()].map((k) => k.split("::")[0]!), ...sessionRows.results.map((r) => r.lesson_id)])];
  const info = await partInfo(db, lessonIds);
  const sessions: PartSession[] = sessionRows.results.flatMap((r) => {
    const p = info.get(`${r.lesson_id}::${r.sub_id}`);
    return p ? [{ at: r.at, lessonId: r.lesson_id, subId: r.sub_id, partTitle: p.title, topicTitle: p.topic_title, answered: r.answered, correct: r.correct ?? 0, hints: r.hints ?? 0 }] : [];
  });
  const mastery = { mastered: 0, gotIt: 0, gettingThere: 0, trying: 0 };
  const newKeepsakes: string[] = [];
  for (const [key, k] of skills) {
    if (k.level === 4) { mastery.mastered++; if (k.masteredAt && ms(now) - ms(k.masteredAt) <= 7 * DAY) newKeepsakes.push(info.get(key)?.title ?? "A part"); }
    else if (k.level === 3) mastery.gotIt++;
    else if (k.level === 2) mastery.gettingThere++;
    else if (k.level === 1) mastery.trying++;
  }
  return {
    id: s.id, name: s.name,
    partsFinished: progress?.n ?? 0,
    quizzes: quizzes?.n ?? 0,
    averagePercent: quizzes?.avg == null ? null : Math.round(quizzes.avg),
    newKeepsakes,
    mastery,
    alerts: buildAlerts({ name: s.name, sessions, stuck: stuckRows.results, lastActive: active?.at ?? null }, now),
  };
}

export async function weeklyDigest(db: D1Database, now: string): Promise<{ generatedAt: string; students: StudentDigest[] }> {
  const students = await activeStudents(db);
  return { generatedAt: now, students: await Promise.all(students.map((s) => studentDigest(db, s, now))) };
}

// --- Heatmap ---------------------------------------------------------------------------------------

export type MapTopic = { lessonId: string; title: string; subject: string; parts: { subId: string; title: string }[] };
export type MasteryMap = { students: StudentRef[]; topics: MapTopic[]; cells: Record<string, Record<string, { level: number; label: string }>> };

/** Every part any active child has touched, as topic rows; one coloured cell per child. */
export async function masteryMap(db: D1Database, now: string): Promise<MasteryMap> {
  const students = await activeStudents(db);
  const perChild = await Promise.all(students.map(async (s) => [s.id, await skillsFor(db, s.id, now)] as const));
  const lessonIds = [...new Set(perChild.flatMap(([, m]) => [...m.keys()].map((k) => k.split("::")[0]!)))];
  const info = await partInfo(db, lessonIds);
  const byLesson = new Map<string, MapTopic>();
  const cells: MasteryMap["cells"] = {};
  for (const [sid, m] of perChild) {
    cells[sid] = {};
    for (const [key, k] of m) {
      const p = info.get(key);
      if (!p) continue;
      const topic = byLesson.get(p.lesson_id) ?? { lessonId: p.lesson_id, title: p.topic_title, subject: p.subject, parts: [] };
      if (!topic.parts.some((x) => x.subId === p.sub_id)) topic.parts.push({ subId: p.sub_id, title: p.title });
      byLesson.set(p.lesson_id, topic);
      cells[sid]![key] = { level: k.level, label: k.label };
    }
  }
  const order = new Map([...info.values()].map((p) => [`${p.lesson_id}::${p.sub_id}`, p.idx]));
  const topics = [...byLesson.values()].map((t) => ({ ...t, parts: t.parts.sort((a, b) => (order.get(`${t.lessonId}::${a.subId}`) ?? 0) - (order.get(`${t.lessonId}::${b.subId}`) ?? 0)) }));
  topics.sort((a, b) => a.subject.localeCompare(b.subject) || a.title.localeCompare(b.title));
  return { students, topics, cells };
}
