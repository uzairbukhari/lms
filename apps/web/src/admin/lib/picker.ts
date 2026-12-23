/** The lesson picker's filtering and ordering, kept apart from the screen so it can be tested. */
export type PickLesson = {
  id: string; title: string; subject: string; status: string; unit: string | null;
  ageMin: number | null; ageMax: number | null;
  tags: { id: string; label: string }[];
  slots: { courseTitle: string }[];
};

export type PickFilter = { q: string; subject: string; age: string; unusedOnly: boolean };

export type PickGroup<T> = { key: string; subject: string; ages: string; lessons: T[] };

export const agesOf = (l: { ageMin: number | null; ageMax: number | null }) =>
  l.ageMin === null || l.ageMax === null ? "" : l.ageMin === l.ageMax ? `${l.ageMin}` : `${l.ageMin}-${l.ageMax}`;

/** Every single age any lesson is written for, so the age buttons follow the library as it grows. */
export function agesIn(lessons: PickLesson[]): number[] {
  const out = new Set<number>();
  for (const l of lessons) {
    if (l.ageMin === null || l.ageMax === null) continue;
    for (let a = l.ageMin; a <= l.ageMax; a++) out.add(a);
  }
  return [...out].sort((a, b) => a - b);
}

/** "Topic 2: …" comes before "Topic 10: …"; lessons without a unit go last. */
const byTeachingOrder = (a: PickLesson, b: PickLesson) =>
  (a.unit ? 0 : 1) - (b.unit ? 0 : 1) ||
  (a.unit ?? "").localeCompare(b.unit ?? "", undefined, { numeric: true }) ||
  a.title.localeCompare(b.title, undefined, { numeric: true });

/** Lessons that can still be added, grouped by subject and age in teaching order. */
export function pickGroups<T extends PickLesson>(lessons: T[], taken: Set<string>, f: PickFilter): PickGroup<T>[] {
  const words = f.q.toLowerCase().split(/\s+/).filter(Boolean);
  const groups = new Map<string, PickGroup<T>>();
  for (const l of lessons) {
    if (taken.has(l.id) || l.status === "archived") continue;
    if (f.subject && l.subject !== f.subject) continue;
    if (f.age && (l.ageMin === null || l.ageMax === null || Number(f.age) < l.ageMin || Number(f.age) > l.ageMax)) continue;
    if (f.unusedOnly && l.slots.length > 0) continue;
    const text = [l.title, l.unit ?? "", ...l.tags.map((t) => t.label), ...l.slots.map((s) => s.courseTitle)].join(" ").toLowerCase();
    if (!words.every((w) => text.includes(w))) continue;
    const key = `${l.subject}|${agesOf(l)}`;
    const g = groups.get(key) ?? { key, subject: l.subject, ages: agesOf(l), lessons: [] };
    g.lessons.push(l);
    groups.set(key, g);
  }
  return [...groups.values()]
    .sort((a, b) => a.subject.localeCompare(b.subject) || a.ages.localeCompare(b.ages, undefined, { numeric: true }))
    .map((g) => ({ ...g, lessons: g.lessons.sort(byTeachingOrder) }));
}
