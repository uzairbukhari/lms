import { REVIEW_GAP_DAYS, skillsFor, type Skill } from "./mastery";

// The Collection book: one collectible for every topic part a child has Mastered. Nothing is stored for it:
// the book is worked out from her mastery levels, so it always matches her real learning.

const POOLS: Record<string, string[]> = {
  maths: ["🧮", "🔢", "🧩", "🎲", "📐", "📏", "🔷", "🔶", "⭐", "🪙", "⏰", "🎯"],
  science: ["🦋", "🐝", "🐢", "🦉", "🌱", "🌈", "🔬", "🧲", "🪐", "🌋", "🐙", "🦎"],
  english: ["📖", "✏️", "🪶", "🎭", "📚", "🖍️", "🗣️", "🔤", "📝", "🦜", "🧸", "💌"],
  "data-ai": ["🤖", "💡", "🔌", "🧠", "🛰️", "🎮", "🖥️", "🔍", "🕹️", "📡", "🦾", "🧬"],
  "general-knowledge": ["🌍", "🗺️", "🏰", "🕌", "🐪", "🏔️", "🚀", "🌊", "🎪", "🧭", "🏺", "⛵"],
};
const FALLBACK = ["⭐", "🌟", "✨", "🏅"];

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

/** The same part always gets the same collectible, and the parts of one topic get different ones. */
export function collectibleFor(subject: string, lessonId: string, partIndex: number): string {
  const pool = POOLS[subject] ?? FALLBACK;
  return pool[(hash(lessonId) + partIndex) % pool.length]!;
}

export type CollectedItem = { lessonId: string; subId: string; title: string; topicTitle: string; subject: string; emoji: string; masteredAt: string; isNew: boolean };
export type AlmostItem = { lessonId: string; subId: string; title: string; topicTitle: string; subject: string; emoji: string; readyOn: string };
export type CollectionBook = { collected: CollectedItem[]; almost: AlmostItem[]; counts: { mastered: number; gotIt: number; gettingThere: number; trying: number } };

const NEW_FOR_DAYS = 3;
const addDays = (iso: string, n: number) => new Date(Date.parse(iso.includes("T") ? iso : `${iso.replace(" ", "T")}Z`) + n * 86_400_000).toISOString().slice(0, 10);

type PartRow = { lesson_id: string; topic_title: string; subject: string; sub_id: string; title: string; idx: number };

/** Title, topic, subject and position of every part of the given lessons, keyed "lessonId::subId". */
export async function partInfo(db: D1Database, lessonIds: string[]): Promise<Map<string, PartRow>> {
  if (lessonIds.length === 0) return new Map();
  const parts = (
    await db
      .prepare(
        `SELECT l.id AS lesson_id, l.title AS topic_title, l.subject_id AS subject, json_extract(j.value, '$.id') AS sub_id, json_extract(j.value, '$.title') AS title, CAST(j.key AS INTEGER) AS idx
           FROM lessons l, json_each(l.source_json, '$.sub_lessons') j
          WHERE l.id IN (${lessonIds.map(() => "?").join(",")})`,
      )
      .bind(...lessonIds)
      .all<PartRow>()
  ).results;
  return new Map(parts.map((p) => [`${p.lesson_id}::${p.sub_id}`, p]));
}

export async function collectionFor(db: D1Database, userId: string, now: string): Promise<CollectionBook> {
  const skills = await skillsFor(db, userId, now);
  const lessonIds = [...new Set([...skills.keys()].map((k) => k.split("::")[0]!))];
  const book: CollectionBook = { collected: [], almost: [], counts: { mastered: 0, gotIt: 0, gettingThere: 0, trying: 0 } };
  if (lessonIds.length === 0) return book;
  const parts = (
    await db
      .prepare(
        `SELECT l.id AS lesson_id, l.title AS topic_title, l.subject_id AS subject, json_extract(j.value, '$.id') AS sub_id, json_extract(j.value, '$.title') AS title, CAST(j.key AS INTEGER) AS idx
           FROM lessons l, json_each(l.source_json, '$.sub_lessons') j
          WHERE l.id IN (${lessonIds.map(() => "?").join(",")})`,
      )
      .bind(...lessonIds)
      .all<PartRow>()
  ).results;
  const info = new Map(parts.map((p) => [`${p.lesson_id}::${p.sub_id}`, p]));
  const entries: [string, Skill][] = [...skills.entries()];
  for (const [key, skill] of entries) {
    const p = info.get(key);
    if (!p) continue; // part no longer in the lesson
    const base = { lessonId: p.lesson_id, subId: p.sub_id, title: p.title, topicTitle: p.topic_title, subject: p.subject, emoji: collectibleFor(p.subject, p.lesson_id, p.idx) };
    if (skill.level === 4 && skill.masteredAt) {
      book.counts.mastered++;
      const ageDays = (Date.parse(now) - Date.parse(skill.masteredAt)) / 86_400_000;
      book.collected.push({ ...base, masteredAt: skill.masteredAt, isNew: ageDays <= NEW_FOR_DAYS });
    } else if (skill.level === 3) {
      book.counts.gotIt++;
      // "Got it" becomes a collectible once she answers well again a week or more later.
      book.almost.push({ ...base, readyOn: addDays(skill.lastSeen ?? now, REVIEW_GAP_DAYS) });
    } else if (skill.level === 2) book.counts.gettingThere++;
    else if (skill.level === 1) book.counts.trying++;
  }
  book.collected.sort((a, b) => (a.masteredAt < b.masteredAt ? 1 : -1));
  book.almost.sort((a, b) => (a.readyOn < b.readyOn ? -1 : 1));
  return book;
}

export type MasteryRow = { lessonId: string; topicTitle: string; subject: string; subId: string; title: string; level: number; label: string; answered: number; correct: number; lastSeen: string | null };

/** Every part this child has worked on, with its skill level, for the parent's view. Weakest (touched) parts first. */
export async function masteryRows(db: D1Database, userId: string, now: string): Promise<MasteryRow[]> {
  const skills = await skillsFor(db, userId, now);
  const lessonIds = [...new Set([...skills.keys()].map((k) => k.split("::")[0]!))];
  if (lessonIds.length === 0) return [];
  const info = await partInfo(db, lessonIds);
  const rows: MasteryRow[] = [];
  for (const [key, k] of skills) {
    const p = info.get(key);
    if (!p) continue;
    rows.push({ lessonId: p.lesson_id, topicTitle: p.topic_title, subject: p.subject, subId: p.sub_id, title: p.title, level: k.level, label: k.label, answered: k.answered, correct: k.correct, lastSeen: k.lastSeen });
  }
  return rows.sort((a, b) => a.level - b.level || a.topicTitle.localeCompare(b.topicTitle) || a.title.localeCompare(b.title));
}
