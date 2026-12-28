// The coach: what to practise next, what is weak, and the stories and scenes. It reads what practice.ts records.
import { Hono } from "hono";
import { z } from "zod";
import { SKILL_NAMES, SOUNDS, hash, isLeech, mastery, publicQuestion, recordingOf, soundById, soundDrills, type Course, type Lesson, type Question, type Skill } from "@lms/schema/adult";
import { fail, parseBody } from "../lib/http";
import { todayIn } from "../lib/visibility";
import type { AdultEnv, AdultUser } from "./auth";
import { answersIn, skillLevels, type Row } from "./practice";
import { getCourse } from "./store";
import { outline, progressFor, saveProgress, touch } from "./study";

export const coachRoutes = new Hono<AdultEnv>();

const back = (day: string, days: number) => new Date(Date.parse(`${day}T00:00:00Z`) - days * 86_400_000).toISOString().slice(0, 10);
const shuffled = <T,>(xs: T[]) => xs.map((x) => [Math.random(), x] as const).sort((a, b) => a[0] - b[0]).map((x) => x[1]);

type MemoryRow = { item: string; skill: Skill; lesson: string; due: string; reps: number; right: number; wrong: number };
const memoryOf = async (db: D1Database, userId: string, course: string) =>
  (await db.prepare("SELECT item, skill, lesson, due_on AS due, reps, right, wrong FROM adult_memory WHERE user_id = ? AND course = ? ORDER BY due_on, wrong DESC").bind(userId, course).all<MemoryRow>()).results;

// --- Weak areas -------------------------------------------------------------------------------------

type Tally = { right: number; total: number; percent: number | null };
const tally = (right: number, wrong: number): Tally => ({ right, total: right + wrong, percent: right + wrong ? Math.round((100 * right) / (right + wrong)) : null });
export type SoundState = { id: string; hard: string; easy: string; title: string; tip: string; hear: Tally; say: Tally; status: "new" | "weak" | "shaky" | "good"; met: boolean };

/** How each sound has gone over the last two months. Both ways count: a sound is only as good as its weaker side. */
async function soundStates(db: D1Database, userId: string, course: Course, today: string, met: Set<string>): Promise<SoundState[]> {
  if (course.language !== "ar") return [];
  const { results } = await db.prepare("SELECT sound, mode, SUM(right) AS r, SUM(wrong) AS w FROM adult_sounds WHERE user_id = ? AND course = ? AND day >= ? GROUP BY sound, mode").bind(userId, course.slug, back(today, 60)).all<{ sound: string; mode: string; r: number; w: number }>();
  const of = (id: string, mode: string) => { const x = results.find((y) => y.sound === id && y.mode === mode); return tally(x?.r ?? 0, x?.w ?? 0); };
  return SOUNDS.map((s) => {
    const hear = of(s.id, "hear"), say = of(s.id, "say");
    const known = [hear, say].filter((t) => t.total >= 4).map((t) => t.percent!);
    const low = Math.min(...known);
    return { id: s.id, hard: s.hard, easy: s.easy, title: s.title, tip: s.tip, hear, say, status: !known.length ? "new" : low < 75 ? "weak" : low < 90 ? "shaky" : "good", met: met.has(s.id) };
  });
}

/** The sounds whose letters have been taught, in lessons begun or stages passed by. */
function soundsMet(course: Course, begun: string[]): Set<string> {
  const order = course.stages.flatMap((s) => s.lessons);
  const furthest = Math.max(-1, ...begun.map((id) => order.indexOf(id)));
  const letters = new Set(order.slice(0, furthest + 1).flatMap((id) => (course.lessons[id]?.blocks ?? []).flatMap((b) => (b.type === "letters" ? b.items.map((l) => l.letter[0]!) : []))));
  // Length is taught with the long vowels and doubling in the lesson on shadda.
  const past = (word: RegExp) => order.slice(0, furthest + 1).some((id) => word.test(id));
  return new Set(SOUNDS.filter((s) => (s.id === "long" ? past(/long-vowels/) : s.id === "double" ? past(/shadda/) : letters.has(s.hard) && (letters.has(s.easy) || s.easy === "أ"))).map((s) => s.id));
}

type Leech = { item: string; lesson: string; title: string; meaning: string; arabic: boolean; skills: Skill[]; right: number; wrong: number };
type Topic = { lesson: string; title: string; percent: number; answers: number };
export type Spot = { kind: "sound" | "words" | "topic" | "skill"; focus: string; title: string; detail: string; percent: number | null };

const owned = (course: Course, owner: string): { title: string; questions: Question[] } | null => {
  const l = course.lessons[owner], t = course.talks[owner], s = owner.startsWith("ear:") ? soundById(owner.slice(4)) : undefined;
  return l ? { title: l.title, questions: [...l.drills, ...l.questions] } : t ? { title: t.title, questions: [...t.drills, ...t.questions] } : s ? { title: s.title, questions: soundDrills(s) } : null;
};

function leeches(course: Course, memory: MemoryRow[]): Leech[] {
  const by = new Map<string, Leech>();
  for (const m of memory) {
    if (!isLeech(m) && !(m.reps === 0 && m.wrong > 0)) continue;
    const from = owned(course, m.lesson), arabic = !m.item.includes("/");
    const q = from?.questions.find((x) => (arabic ? x.item?.ar === m.item : `${m.lesson}/${x.id}` === m.item));
    if (!from || !q) continue;
    const x = by.get(m.item) ?? { item: arabic ? m.item : q.prompt, lesson: m.lesson, title: from.title, meaning: arabic ? q.explanation ?? "" : "", arabic, skills: [], right: 0, wrong: 0 };
    x.skills.push(m.skill); x.right += m.right; x.wrong += m.wrong;
    by.set(m.item, x);
  }
  return [...by.values()].sort((a, b) => b.wrong - b.right / 4 - (a.wrong - a.right / 4)).slice(0, 24);
}

/** Lessons whose latest answers are the poorest. For Arabic only grammar and reading count here: the rest has its own place. */
function weakTopics(course: Course, rows: Row[]): Topic[] {
  const arabic = course.language === "ar";
  const by = new Map<string, Row[]>();
  for (const r of rows) if (course.lessons[r.lesson] && (!arabic || r.skill === "grammar" || r.skill === "reading")) { const xs = by.get(r.lesson) ?? []; if (xs.length < 16) xs.push(r); by.set(r.lesson, xs); }
  return [...by].filter(([, xs]) => xs.length >= 4).map(([lesson, xs]) => ({ lesson, title: course.lessons[lesson]!.title, percent: mastery(xs.map((r) => ({ correct: !!r.correct, day: r.day }))).percent!, answers: xs.length })).filter((t) => t.percent < 80).sort((a, b) => a.percent - b.percent).slice(0, 8);
}

async function weakAreas(db: D1Database, user: AdultUser, course: Course, today: string) {
  const [memory, rows, progress] = await Promise.all([memoryOf(db, user.id, course.slug), answersIn(db, user.id, course.slug), progressFor(db, user.id, course.slug)]);
  const begun = [...progress.keys()].filter((id) => course.lessons[id]);
  const sounds = await soundStates(db, user.id, course, today, soundsMet(course, begun));
  const items = leeches(course, memory), topics = weakTopics(course, rows), skills = skillLevels(course, rows);
  const low = (s: SoundState) => Math.min(...[s.hear, s.say].filter((t) => t.total >= 4).map((t) => t.percent!));
  const spots: Spot[] = [
    ...sounds.filter((s) => s.status === "weak").sort((a, b) => low(a) - low(b)).slice(0, 2).map((s): Spot => ({ kind: "sound", focus: `sound:${s.id}`, title: s.title, detail: s.hear.total >= 4 && s.hear.percent === low(s) ? "mixed up by ear" : "not clear when you say it", percent: low(s) })),
    ...(items.length >= 3 ? [{ kind: "words", focus: "words", title: course.language === "ar" ? `${items.length} stubborn words and phrases` : `${items.length} questions that keep going wrong`, detail: "missed more than once", percent: null } as Spot] : []),
    ...topics.slice(0, 2).map((t): Spot => ({ kind: "topic", focus: `topic:${t.lesson}`, title: t.title, detail: course.language === "ar" ? "grammar and reading" : "recent answers", percent: t.percent })),
    ...skills.filter((s) => s.answers >= 8 && s.percent !== null && s.percent < 75).sort((a, b) => a.percent! - b.percent!).slice(0, 1).map((s): Spot => ({ kind: "skill", focus: `skill:${s.skill}`, title: SKILL_NAMES[s.skill], detail: "your lowest skill", percent: s.percent })),
  ];
  return { memory, rows, progress, begun, sounds, items, topics, skills, spots };
}
type Weak = Awaited<ReturnType<typeof weakAreas>>;

coachRoutes.get("/courses/:course/weak", async (c) => {
  const course = await getCourse(c.env.DB, c.req.param("course"));
  if (!course) return fail(c, 404, "not_found");
  const w = await weakAreas(c.env.DB, c.get("adult"), course, todayIn(c.env.TIMEZONE));
  return c.json({ sounds: w.sounds, items: w.items, topics: w.topics, spots: w.spots });
});

// --- The session ------------------------------------------------------------------------------------

type Part = "review" | "ear" | "weak" | "new" | "speak" | "focus";
type Choice = { part: Part; where: "lessons" | "talks" | "ear"; owner: string; from: string; q: Question };
const PARTS: Record<Part, string> = { review: "Bring back", ear: "Train your ear", weak: "Weak spots", new: "Something new", speak: "Speak", focus: "Practice" };
/** About how long one exercise takes: speaking needs time to listen, record and hear it again. */
const cost = (q: Question) => (q.type === "speak" ? 26 : q.type === "single" ? 14 : 22);
/** From telling apart to producing: what is known well is asked in a harder way. */
const HARDER = ["lw", "lm", "rd", "rm", "vr", "sp", "lb", "lt", "sr"];
const hardness = (q: Question) => HARDER.indexOf(q.id.split("-")[0]!);

export function buildSession(course: Course, w: Known, today: string, minutes: number, focus?: string): Choice[] {
  const out: Choice[] = [], used = new Set<string>();
  const budget = minutes * 60;
  let spent = 0;
  const put = (part: Part, owner: string, q: Question | undefined, limit: number, at: { n: number }) => {
    const key = q && (q.item?.ar ?? `${owner}/${q.id}`), o = q && owned(course, owner);
    // A sound is trained by hearing its words again and again; anything else appears once.
    const seen = part === "ear" || (part === "focus" && owner.startsWith("ear:")) ? `${owner}${q?.id}` : key;
    if (!q || !o || used.has(seen!) || at.n + cost(q) > limit) return;
    used.add(seen!); at.n += cost(q); spent += cost(q);
    out.push({ part, where: owner.startsWith("ear:") ? "ear" : course.talks[owner] ? "talks" : "lessons", owner: owner.replace(/^ear:/, ""), from: o.title, q });
  };
  const fill = (part: Part, share: number, xs: [string, Question | undefined][]) => { const at = { n: 0 }; for (const [owner, q] of xs) put(part, owner, q, share, at); };
  const ofMemory = (m: MemoryRow): [string, Question | undefined] => {
    const qs = (owned(course, m.lesson)?.questions ?? []).filter((q) => q.skill === m.skill && (q.item?.ar ?? `${m.lesson}/${q.id}`) === m.item).sort((a, b) => hardness(a) - hardness(b));
    return [m.lesson, qs[Math.min(m.reps, qs.length - 1)]];
  };
  const ears = (ids: string[], each: number): [string, Question][] => shuffled(ids.flatMap((id) => shuffled(soundDrills(soundById(id)!).filter((q) => q.type === "single")).slice(0, each).map((q): [string, Question] => [`ear:${id}`, q])));

  /** Everything the begun lessons can ask that has not been asked yet, newest lesson first. */
  const open = (l: Lesson) => [...l.drills, ...(l.kind === "lesson" || w.progress.get(l.id)?.status === "done" ? l.questions : [])];
  const answered = new Set(w.rows.map((r) => `${r.lesson}/${r.question}`));
  const latest = w.begun.map((id) => ({ id, at: w.progress.get(id)!.updatedAt })).sort((a, b) => b.at.localeCompare(a.at)).map((x) => x.id);
  const lessons = latest.length ? latest : course.stages[0]!.lessons.slice(0, 1);
  const fresh = (ids: string[], want: (q: Question) => boolean) => ids.flatMap((id) => shuffled(open(course.lessons[id]!).filter((q) => want(q) && !answered.has(`${id}/${q.id}`))).map((q): [string, Question] => [id, q]));
  const any = (ids: string[], want: (q: Question) => boolean) => shuffled(ids.flatMap((id) => open(course.lessons[id]!).filter(want).map((q): [string, Question] => [id, q])));

  if (focus) {
    const [kind, id = ""] = focus.split(":") as [string, string | undefined];
    if (kind === "sound" && soundById(id)) {
      const all = soundDrills(soundById(id)!);
      fill("focus", budget * 0.65, shuffled(all.filter((q) => q.type === "single")).map((q) => [`ear:${id}`, q]));
      fill("speak", budget * 0.35, shuffled(all.filter((q) => q.type === "speak")).map((q) => [`ear:${id}`, q]));
    } else if (kind === "words") {
      const stubborn = new Set(w.items.map((x) => (x.arabic ? x.item : "")));
      fill("focus", budget, w.memory.filter((m) => stubborn.has(m.item) || isLeech(m)).sort((a, b) => b.wrong - a.wrong).map(ofMemory));
      // Each stubborn thing is met in one more way than the one it was missed in.
      fill("focus", budget - spent, w.items.map((x): [string, Question | undefined] => [x.lesson, owned(course, x.lesson)?.questions.find((q) => q.item?.ar === x.item && !x.skills.includes(q.skill!))]));
    } else {
      const skill = (kind === "skill" ? id : focus.split(":")[2]) as Skill | undefined;
      const ids = (kind === "topic" || kind === "lesson") && course.lessons[id] ? [id] : lessons;
      const want = (q: Question) => !skill || q.skill === skill;
      fill("focus", budget * 0.6, w.memory.filter((m) => ids.includes(m.lesson) && (!skill || m.skill === skill) && (m.due <= today || m.reps === 0)).map(ofMemory));
      fill("focus", budget - spent, fresh(ids, (q) => want(q) && (kind !== "topic" || course.language !== "ar" || q.skill === "grammar" || q.skill === "reading")));
      fill("focus", budget - spent, any(ids, want));
    }
    return out.sort((a, b) => Number(a.q.type === "speak") - Number(b.q.type === "speak"));
  }

  const due = w.memory.filter((m) => m.due <= today), arabic = course.language === "ar";
  const speaking = (q: Question) => q.skill === "speaking";
  if (arabic) {
    const weakSounds = w.sounds.filter((s) => s.met && s.status !== "good").sort((a, b) => rank(a) - rank(b)).slice(0, 2).map((s) => s.id);
    fill("review", budget * 0.28, due.filter((m) => m.skill !== "speaking" && !isLeech(m)).map(ofMemory));
    fill("ear", budget * 0.17, ears(weakSounds.length ? weakSounds : shuffled(w.sounds.filter((s) => s.met).map((s) => s.id)).slice(0, 2), 5));
    fill("weak", budget * 0.18, due.filter((m) => m.skill !== "speaking" && isLeech(m)).map(ofMemory));
    fill("speak", budget * 0.3, [...due.filter((m) => m.skill === "speaking").slice(0, 6).map(ofMemory), ...fresh(lessons.slice(0, 3), (q) => speaking(q) && !!q.recall), ...fresh(lessons, speaking), ...any(lessons, speaking)]);
    fill("new", budget - spent, [...fresh(lessons, (q) => q.skill === "listening"), ...fresh(lessons, (q) => !speaking(q)), ...any(lessons, (q) => !speaking(q))]);
  } else {
    fill("review", budget * 0.5, due.filter((m) => !isLeech(m)).map(ofMemory));
    fill("weak", budget * 0.3, due.filter(isLeech).map(ofMemory));
    fill("new", budget - spent, [...fresh(lessons, () => true), ...any(lessons, () => true)]);
  }
  const order: Part[] = ["review", "ear", "weak", "new", "speak"];
  return out.sort((a, b) => order.indexOf(a.part) - order.indexOf(b.part));
}
type Known = Pick<Weak, "memory" | "rows" | "progress" | "begun" | "sounds" | "items">;
const rank = (s: SoundState) => ({ weak: 0, shaky: 1, new: 2, good: 3 })[s.status] + (parseInt(hash(s.id + todaySalt()).slice(-2), 36) % 10) / 20;
const todaySalt = () => new Date().toISOString().slice(0, 10);

const describe = (picks: Choice[]) => {
  const parts = [...new Set(picks.map((p) => p.part))];
  return { count: picks.length, minutes: Math.max(1, Math.round(picks.reduce((n, p) => n + cost(p.q), 0) / 60)), parts: parts.map((id) => ({ id, title: PARTS[id], count: picks.filter((p) => p.part === id).length })) };
};

coachRoutes.get("/courses/:course/session", async (c) => {
  const user = c.get("adult");
  const course = await getCourse(c.env.DB, c.req.param("course"));
  if (!course) return fail(c, 404, "not_found");
  const today = todayIn(c.env.TIMEZONE), focus = c.req.query("focus")?.slice(0, 120) || undefined;
  const minutes = Math.min(30, Math.max(2, Number(c.req.query("minutes")) || (focus ? 4 : 8)));
  const w = await weakAreas(c.env.DB, user, course, today);
  const [kind, id = ""] = (focus ?? "").split(":");
  if ((kind === "topic" || kind === "lesson") && !outline(course, w.progress, user).flatMap((s) => s.lessons).find((l) => l.id === id)?.open) return fail(c, 404, "not_found");
  const picks = buildSession(course, w, today, minutes, focus);
  return c.json({
    course: { slug: course.slug, title: course.title, language: course.language ?? null }, focus: focus ?? null, ...describe(picks),
    questions: picks.map((p) => ({ part: p.part, where: p.where, owner: p.owner, from: p.from, ...publicQuestion(p.q) })),
  });
});

const spend = (db: D1Database, userId: string, course: string, day: string, v: { listening?: number; speaking?: number; other?: number; sessions?: number }) =>
  db.prepare("INSERT INTO adult_time (user_id, course, day, listening, speaking, other, sessions) VALUES (?, ?, ?, ?, ?, ?, ?) ON CONFLICT (user_id, course, day) DO UPDATE SET listening = listening + excluded.listening, speaking = speaking + excluded.speaking, other = other + excluded.other, sessions = sessions + excluded.sessions")
    .bind(userId, course, day, v.listening ?? 0, v.speaking ?? 0, v.other ?? 0, v.sessions ?? 0).run();

/** Time spent, sent by the page every half minute while someone is really there. */
coachRoutes.post("/courses/:course/time", async (c) => {
  const user = c.get("adult");
  const { kind, seconds } = await parseBody(c, z.object({ kind: z.enum(["listening", "speaking", "other"]), seconds: z.number().min(1).max(120) }));
  if (!(await getCourse(c.env.DB, c.req.param("course")))) return fail(c, 404, "not_found");
  await spend(c.env.DB, user.id, c.req.param("course"), todayIn(c.env.TIMEZONE), { [kind]: Math.round(seconds) });
  return c.json({ ok: true });
});
coachRoutes.post("/courses/:course/session/done", async (c) => {
  const user = c.get("adult");
  if (!(await getCourse(c.env.DB, c.req.param("course")))) return fail(c, 404, "not_found");
  const day = todayIn(c.env.TIMEZONE);
  await spend(c.env.DB, user.id, c.req.param("course"), day, { sessions: 1 });
  await touch(c.env.DB, user.id, day);
  return c.json({ ok: true });
});

// --- Stories and scenes -----------------------------------------------------------------------------

type Shelf = { id: string; kind: "story" | "scene"; stage: string; title: string; summary: string; lines: number; status: "started" | "done" | null; best: number | null; heard: boolean };
function shelf(course: Course, progress: Weak["progress"]): Shelf[] {
  const order = course.stages.map((s) => s.id);
  return Object.values(course.talks)
    .map((t) => ({ id: t.id, kind: t.kind, stage: t.stage, title: t.title, summary: t.summary, lines: t.lines.length || t.turns.length, status: progress.get(`talk:${t.id}`)?.status ?? null, best: progress.get(`talk:${t.id}`)?.best ?? null, heard: [...t.lines, ...t.turns.map((x) => x.line)].every((l) => !!recordingOf(l.arabic.ar, l.arabic.who)) }))
    .sort((a, b) => order.indexOf(a.stage) - order.indexOf(b.stage));
}

/** The next story and scene for where the learner is: not done yet, in the stage they have reached or an earlier one. */
function nextTalks(course: Course, progress: Weak["progress"], begun: string[]) {
  const reached = Math.max(0, ...begun.map((id) => course.stages.findIndex((s) => s.lessons.includes(id))));
  const all = shelf(course, progress), stage = (x: Shelf) => course.stages.findIndex((s) => s.id === x.stage);
  const next = (kind: Shelf["kind"]) => { const xs = all.filter((x) => x.kind === kind && x.status !== "done"); return xs.filter((x) => stage(x) <= reached).at(-1) ?? xs[0] ?? all.find((x) => x.kind === kind) ?? null; };
  return { story: next("story"), scene: next("scene") };
}

coachRoutes.get("/courses/:course/talks", async (c) => {
  const course = await getCourse(c.env.DB, c.req.param("course"));
  if (!course) return fail(c, 404, "not_found");
  const w = await weakAreas(c.env.DB, c.get("adult"), course, todayIn(c.env.TIMEZONE));
  return c.json({ stages: course.stages.map((s) => ({ id: s.id, title: s.title })), talks: shelf(course, w.progress), next: nextTalks(course, w.progress, w.begun), sounds: w.sounds });
});

coachRoutes.get("/courses/:course/talks/:talk", async (c) => {
  const course = await getCourse(c.env.DB, c.req.param("course")), t = course?.talks[c.req.param("talk")];
  if (!course || !t) return fail(c, 404, "not_found");
  const { questions, drills, ...rest } = t;
  const mine = (await progressFor(c.env.DB, c.get("adult").id, course.slug)).get(`talk:${t.id}`);
  return c.json({
    course: { slug: course.slug, title: course.title }, talk: rest, status: mine?.status ?? null, best: mine?.best ?? null,
    questions: questions.map((q) => publicQuestion(q)),
    // The line to shadow is an ordinary speaking exercise, so it is checked and remembered like any other.
    say: t.lines.map((l) => drills.find((q) => q.id === `sp-${hash(l.arabic.ar)}`)?.id ?? null),
  });
});

coachRoutes.post("/courses/:course/talks/:talk/progress", async (c) => {
  const user = c.get("adult");
  const { done, percent } = await parseBody(c, z.object({ done: z.boolean(), percent: z.number().min(0).max(100).nullable().default(null) }));
  const course = await getCourse(c.env.DB, c.req.param("course")), t = course?.talks[c.req.param("talk")];
  if (!course || !t) return fail(c, 404, "not_found");
  await saveProgress(c.env.DB, user.id, course.slug, `talk:${t.id}`, done, percent === null ? null : Math.round(percent));
  await touch(c.env.DB, user.id, todayIn(c.env.TIMEZONE));
  return c.json({ ok: true });
});

// --- Today ------------------------------------------------------------------------------------------

coachRoutes.get("/courses/:course/today", async (c) => {
  const user = c.get("adult");
  const course = await getCourse(c.env.DB, c.req.param("course"));
  if (!course) return fail(c, 404, "not_found");
  const today = todayIn(c.env.TIMEZONE), from = back(today, 27);
  const [w, time] = await Promise.all([
    weakAreas(c.env.DB, user, course, today),
    c.env.DB.prepare("SELECT day, listening, speaking, other, sessions FROM adult_time WHERE user_id = ? AND course = ? AND day >= ?").bind(user.id, course.slug, from).all<{ day: string; listening: number; speaking: number; other: number; sessions: number }>(),
  ]);
  const by = new Map(time.results.map((t) => [t.day, t]));
  const days = Array.from({ length: 28 }, (_, i) => { const day = back(today, 27 - i), t = by.get(day); return { day, listening: t?.listening ?? 0, speaking: t?.speaking ?? 0, other: t?.other ?? 0 }; });
  return c.json({
    session: describe(buildSession(course, w, today, Math.min(20, Math.max(4, Math.round(user.settings.goal * 0.55))))),
    done: by.get(today)?.sessions ?? 0,
    days, spots: w.spots.slice(0, 4), begun: w.begun.length, next: course.language === "ar" ? nextTalks(course, w.progress, w.begun) : null,
  });
});
