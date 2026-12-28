// The course file format: Markdown with a few directives. One parser is used by the Worker, the importer and the tests.
import { z } from "zod";
import { ARABIC_RANGE, stripHarakat, transliterate, unvowelledWords } from "./translit";
import { drillsFor, skillOf, talkDrills } from "./drills";
import type { Who } from "./voice";
import type { Arabic, Block, Card, Course, Lesson, LessonKind, Line as Spoken, Manifest, Question, QuestionType, Stop, Talk, Turn } from "./types";

export type Problem = { file: string; line: number; message: string };

const ID = /^[a-z0-9][a-z0-9-]{0,59}$/;

export const manifestSchema = z.object({
  slug: z.string().regex(ID, "slug: lower-case letters, digits and hyphens"),
  title: z.string().min(1).max(120),
  subtitle: z.string().max(200).default(""),
  description: z.string().min(1).max(1000),
  language: z.literal("ar").optional(),
  gating: z.enum(["sequential", "open"]).default("open"),
  accent: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),
  stages: z
    .array(z.object({ id: z.string().regex(ID), title: z.string().min(1), summary: z.string().default(""), lessons: z.array(z.string().regex(ID)).min(1) }))
    .min(1),
  library: z.array(z.string().regex(ID)).optional(),
});

type Ctx = { file: string; arabicCourse: boolean; problems: Problem[]; silent?: boolean; checks: Question[]; stops: Stop[] };

/** A line of Arabic in a directive. A leading ~ marks text that is deliberately unvowelled (reading practice). */
function arabic(ctx: Ctx, line: number, raw: string): Arabic {
  let ar = raw.trim().normalize("NFC");
  if (ar.startsWith("~")) return { ar: ar.slice(1).trim() };
  if (!ARABIC_RANGE.test(ar)) {
    ctx.problems.push({ file: ctx.file, line, message: `Expected Arabic here, got "${raw.trim()}"` });
    return { ar };
  }
  const bad = unvowelledWords(ar);
  if (bad.length) ctx.problems.push({ file: ctx.file, line, message: `Missing vowel marks: ${bad.join(" ")}` });
  ar = ar.trim();
  return { ar, tr: transliterate(ar) };
}

/** All Arabic in running text, quizzes and cards must be vowelled too. ~ before a word or inside {{~...}} opts out. */
function checkInline(ctx: Ctx, line: number, text: string) {
  if (!ctx.arabicCourse) return;
  const bad = unvowelledWords(text.replace(/\{\{~[^}]*\}\}/g, " ").replace(/~[\u0621-\u0671\u0640]+/g, " "));
  if (bad.length) ctx.problems.push({ file: ctx.file, line, message: `Missing vowel marks: ${bad.join(" ")}` });
}

const cells = (s: string) => s.split("|").map((x) => x.trim());
const isTableLine = (s: string) => /^\s*\|.*\|\s*$/.test(s);
const tableCells = (s: string) => s.trim().slice(1, -1).split("|").map((x) => x.trim());

type Line = { n: number; s: string };

function parseBlocks(ctx: Ctx, lines: Line[]): Block[] {
  const out: Block[] = [];
  let i = 0;
  while (i < lines.length) {
    const { s, n } = lines[i]!;
    const t = s.trim();
    if (!t) { i++; continue; }

    const fence = /^```(\w*)\s*$/.exec(t);
    if (fence) {
      const code: string[] = [];
      for (i++; i < lines.length && lines[i]!.s.trim() !== "```"; i++) code.push(lines[i]!.s);
      if (i >= lines.length) ctx.problems.push({ file: ctx.file, line: n, message: "Code block is not closed" });
      i++;
      out.push({ type: "code", lang: fence[1] ?? "", code: code.join("\n") });
      continue;
    }

    const dir = /^:::\s*([a-z]+)\s*(.*)$/.exec(t);
    if (dir) {
      const name = dir[1]!, title = dir[2]!.trim() || undefined;
      const inner: Line[] = [];
      let depth = 1;
      for (i++; i < lines.length; i++) {
        const x = lines[i]!.s.trim();
        if (/^:::\s*[a-z]+/.test(x)) depth++;
        else if (x === ":::") { depth--; if (depth === 0) break; }
        inner.push(lines[i]!);
      }
      if (depth !== 0) ctx.problems.push({ file: ctx.file, line: n, message: `:::${name} is not closed` });
      i++;
      if (name === "check") {
        // A mini quiz written by the author. It belongs to what stands above it.
        const qs = parseQuiz(ctx, inner).map((q, k) => ({ ...q, id: `c${ctx.checks.length + k + 1}` }));
        ctx.checks.push(...qs);
        if (!out.length) ctx.problems.push({ file: ctx.file, line: n, message: ":::check needs something before it to ask about" });
        else if (qs.length) ctx.stops.push({ after: out.length - 1, questions: qs.map((q) => q.id) });
        continue;
      }
      const block = parseDirective(ctx, n, name, title, inner);
      if (block) out.push(block);
      continue;
    }

    const h = /^(##|###)\s+(.*)$/.exec(t);
    if (h) { out.push({ type: "heading", level: h[1] === "##" ? 2 : 3, text: h[2]! }); checkInline(ctx, n, h[2]!); i++; continue; }

    if (isTableLine(t)) {
      const rows: string[][] = [];
      for (; i < lines.length && isTableLine(lines[i]!.s); i++) {
        checkInline(ctx, lines[i]!.n, lines[i]!.s);
        const c = tableCells(lines[i]!.s);
        if (!c.every((x) => /^:?-{2,}:?$/.test(x))) rows.push(c);
      }
      out.push({ type: "table", head: rows[0] ?? [], rows: rows.slice(1) });
      continue;
    }

    const li = /^(-|\d+\.)\s+(.*)$/.exec(t);
    if (li) {
      const ordered = li[1] !== "-";
      const items: string[] = [];
      for (; i < lines.length; i++) {
        const m = /^(-|\d+\.)\s+(.*)$/.exec(lines[i]!.s.trim());
        if (m && (m[1] !== "-") === ordered) { items.push(m[2]!); checkInline(ctx, lines[i]!.n, m[2]!); }
        else if (/^\s{2,}\S/.test(lines[i]!.s) && items.length) items[items.length - 1] += " " + lines[i]!.s.trim();
        else break;
      }
      out.push({ type: "list", ordered, items });
      continue;
    }

    const para: string[] = [];
    for (; i < lines.length; i++) {
      const x = lines[i]!.s.trim();
      if (!x || /^(##|###|:::|```|-\s|\d+\.\s)/.test(x) || isTableLine(x)) break;
      checkInline(ctx, lines[i]!.n, x);
      para.push(x);
    }
    out.push({ type: "p", text: para.join(" ") });
  }
  return out;
}

function parseDirective(ctx: Ctx, n: number, name: string, title: string | undefined, inner: Line[]): Block | null {
  const rows = inner.filter((l) => l.s.trim());
  const need = (row: Line, count: number) => {
    const c = cells(row.s);
    if (c.length < count) ctx.problems.push({ file: ctx.file, line: row.n, message: `:::${name} rows need at least ${count} columns separated by |` });
    return c;
  };
  switch (name) {
    case "note": case "pitfall": case "anchor": case "key": case "beyond":
      return { type: "callout", kind: name, ...(title ? { title } : {}), blocks: parseBlocks(ctx, inner) };
    case "reveal":
      return { type: "reveal", prompt: title ?? "Show the answer", blocks: parseBlocks(ctx, inner) };
    case "ex":
      // In a conversation each line starts with its speaker: "m:" a man, "f:" a woman, "n:" a second man.
      return { type: "examples", ...(title ? { title } : {}), items: rows.map((r) => { const [line = "", m = "", lit] = need(r, 2); const who = /^([mfn]):\s+/.exec(line); return { arabic: { ...arabic(ctx, r.n, who ? line.slice(who[0].length) : line), ...(who ? { who: who[1] as Who } : {}) }, meaning: m, ...(lit ? { literal: lit } : {}) }; }) };
    case "words":
      return { type: "words", ...(title ? { title } : {}), items: rows.map((r) => { const [a = "", m = "", root, note] = need(r, 2); return { arabic: arabic(ctx, r.n, a), meaning: m, ...(root ? { root } : {}), ...(note ? { note } : {}) }; }) };
    case "letters":
      return { type: "letters", ...(title ? { title } : {}), items: rows.map((r) => { const [letter = "", nm = "", sound = "", tip = ""] = need(r, 4); return { letter, name: arabic(ctx, r.n, nm), sound, tip }; }) };
    case "conj":
      return { type: "conj", ...(title ? { title } : {}), rows: rows.map((r) => { const [label = "", a = "", m = ""] = need(r, 3); checkInline(ctx, r.n, label); return { label, arabic: arabic(ctx, r.n, a), meaning: m }; }) };
    case "breakdown": {
      const [first, ...rest] = rows;
      if (!first) { ctx.problems.push({ file: ctx.file, line: n, message: ":::breakdown is empty" }); return null; }
      const [a = "", m = ""] = need(first, 2);
      const quiet = ctx.silent ? { silent: true } : {};
      return { type: "breakdown", arabic: { ...arabic(ctx, first.n, a), ...quiet }, meaning: m, words: rest.map((r) => { const [w = "", g = "", an] = need(r, 2); return { arabic: { ...arabic(ctx, r.n, w), ...quiet }, gloss: g, ...(an ? { analysis: an } : {}) }; }) };
    }
    default:
      ctx.problems.push({ file: ctx.file, line: n, message: `Unknown directive :::${name}` });
      return null;
  }
}

const QTYPES: QuestionType[] = ["single", "multi", "type", "match", "order"];

function parseQuiz(ctx: Ctx, lines: Line[]): Question[] {
  const out: Question[] = [];
  let q = null as Question | null;
  let start = 0;
  const finish = () => {
    if (!q) return;
    const fail = (message: string) => ctx.problems.push({ file: ctx.file, line: start, message });
    if (q.type === "single" || q.type === "multi") {
      const right = q.options?.filter((o) => o.correct).length ?? 0;
      if ((q.options?.length ?? 0) < 2) fail("A choice question needs at least two options");
      if (q.type === "single" && right !== 1) fail("A single-choice question needs exactly one [x]");
      if (q.type === "multi" && right < 2) fail("A multi-choice question needs at least two [x]");
      if (q.options?.some((o) => !o.why) && !q.explanation) fail("Give each option a reason (after ::) or add an explanation (>)");
    } else if (!q.explanation) fail("This question needs an explanation (a line starting with >)");
    if (q.type === "type" && !q.answers?.length) fail("A typed question needs an answer line starting with =");
    if (q.type === "match" && (q.pairs?.length ?? 0) < 2) fail("A matching question needs at least two pairs (- left => right)");
    if (q.type === "match" && q.pairs && new Set(q.pairs.map((p) => p[1])).size !== q.pairs.length) fail("The right-hand sides of a matching question must all differ");
    if (q.type === "order" && (q.words?.length ?? 0) < 2) fail("A sentence question needs = word | word");
    out.push(q);
    q = null;
  };

  for (const { s, n } of lines) {
    const t = s.trim();
    if (!t) continue;
    // Typed answers are compared without vowels, so they may be written either way.
    if (!(t.startsWith("= ") && q?.type === "type")) checkInline(ctx, n, t);
    const head = /^\?\s*(\w+):\s*(.+)$/.exec(t);
    if (head) {
      finish();
      const type = head[1] as QuestionType;
      if (!QTYPES.includes(type)) { ctx.problems.push({ file: ctx.file, line: n, message: `Unknown question type "${head[1]}"` }); continue; }
      q = { id: `q${out.length + 1}`, type, prompt: head[2]! };
      start = n;
      continue;
    }
    if (!q) { ctx.problems.push({ file: ctx.file, line: n, message: "Quiz text before the first question" }); continue; }
    if (t.startsWith("$ ")) q.context = q.context ? `${q.context} ${t.slice(2)}` : t.slice(2);
    else if (/^- \[[ xX]\] /.test(t)) {
      const [text = "", ...why] = t.slice(6).split("::");
      (q.options ??= []).push({ text: text.trim(), correct: t[3] !== " ", ...(why.length ? { why: why.join("::").trim() } : {}) });
    } else if (t.startsWith("- ") && q.type === "match") {
      const [l, r] = t.slice(2).split("=>").map((x) => x.trim());
      if (!l || !r) ctx.problems.push({ file: ctx.file, line: n, message: "Pairs are written: - left => right" });
      else (q.pairs ??= []).push([l, r]);
    } else if (t.startsWith("= ")) {
      if (q.type === "order") q.words = cells(t.slice(2)).filter(Boolean);
      else q.answers = cells(t.slice(2)).filter(Boolean);
    } else if (t.startsWith("+ ") && q.type === "order") q.extra = cells(t.slice(2)).filter(Boolean);
    else if (t.startsWith("> ")) q.explanation = q.explanation ? `${q.explanation} ${t.slice(2)}` : t.slice(2);
    else ctx.problems.push({ file: ctx.file, line: n, message: `Did not understand this quiz line: ${t.slice(0, 60)}` });
  }
  finish();
  return out;
}

/** Every word in a vocabulary table becomes a flashcard, followed by any written under @cards. */
function cardsFrom(blocks: Block[], written: Card[]): Card[] {
  const out: Card[] = [];
  const walk = (list: Block[]) => {
    for (const b of list) {
      if (b.type === "words") for (const w of b.items) out.push({ front: `{{${w.arabic.ar}}}`, back: `${w.meaning}${w.arabic.tr ? ` (${w.arabic.tr})` : ""}` });
      if (b.type === "callout") walk(b.blocks);
    }
  };
  walk(blocks);
  return [...out, ...written];
}

function frontMatter(source: string): { meta: Record<string, string>; lines: Line[] } {
  const all: Line[] = source.replace(/\r\n?/g, "\n").split("\n").map((s, i) => ({ n: i + 1, s }));
  const meta: Record<string, string> = {};
  if (all[0]?.s.trim() !== "---") return { meta, lines: all };
  let i = 1;
  for (; i < all.length && all[i]!.s.trim() !== "---"; i++) {
    const m = /^(\w+):\s*(.*)$/.exec(all[i]!.s);
    if (m) meta[m[1]!] = m[2]!.trim();
  }
  return { meta, lines: all.slice(i + 1) };
}

const voice = (s: string | undefined, other: Who): Who => (s === "m" || s === "f" || s === "n" ? s : other);

/** A listening story (a conversation and questions about it) or a speaking scene (turns with the replies that fit). */
export function parseTalk(file: string, id: string, source: string, stages: string[]): { talk: Talk; problems: Problem[] } {
  const ctx: Ctx = { file, arabicCourse: true, problems: [], checks: [], stops: [] };
  const { meta, lines } = frontMatter(source);
  const fail = (message: string, line = 1) => ctx.problems.push({ file, line, message });
  if (!meta.title) fail("Front matter needs a title");
  if (!stages.includes(meta.stage ?? "")) fail(`"stage" must name a stage of the course`);
  const talk: Talk = { id, kind: meta.kind === "scene" ? "scene" : "story", stage: meta.stage ?? "", title: meta.title ?? id, summary: meta.summary ?? "", lines: [], turns: [], questions: [], drills: [] };
  if (meta.kind !== "story" && meta.kind !== "scene") fail(`Unknown kind "${meta.kind}"`);
  if (talk.kind === "story") {
    const at = lines.findIndex((l) => l.s.trim() === "@quiz");
    talk.lines = parseBlocks(ctx, at < 0 ? lines : lines.slice(0, at)).flatMap((b) => (b.type === "examples" ? b.items.map((x) => ({ arabic: x.arabic, meaning: x.meaning })) : []));
    talk.questions = at < 0 ? [] : parseQuiz(ctx, lines.slice(at + 1)).map((q) => ({ ...q, skill: "listening" as const }));
    if (talk.lines.length < 3) fail("A story needs at least three lines in :::ex");
    if (!talk.questions.length) fail("A story needs a @quiz");
    return { talk, problems: ctx.problems };
  }
  const me = voice(meta.me, "m"), them = voice(meta.them, "f");
  const spoken = (n: number, s: string, who: Who): Spoken => {
    const [ar = "", meaning = ""] = cells(s);
    if (!meaning) fail("Write the Arabic, then | and its meaning", n);
    return { arabic: { ...arabic(ctx, n, ar), who }, meaning };
  };
  let turn: Turn | null = null;
  for (const { n, s } of lines) {
    const t = s.trim();
    const head = /^##\s+(\S+)$/.exec(t);
    if (head) { turn = { id: head[1]!, line: { arabic: { ar: "" }, meaning: "" }, replies: [] }; talk.turns.push(turn); continue; }
    if (!t) continue;
    if (!turn) { fail("A scene begins with a turn: ## start", n); continue; }
    const reply = /^-\s+(.+?)\s*=>\s*(\S+)$/.exec(t);
    if (reply) turn.replies.push({ ...spoken(n, reply[1]!, me), to: reply[2]! });
    else turn.line = spoken(n, t, them);
  }
  const ids = new Set(talk.turns.map((x) => x.id));
  if (talk.turns.length < 2) fail("A scene needs at least two turns");
  for (const x of talk.turns) {
    if (!x.line.arabic.ar) fail(`Turn "${x.id}" says nothing`);
    if (!x.replies.length) fail(`Turn "${x.id}" has no reply`);
    for (const r of x.replies) if (r.to !== "end" && !ids.has(r.to)) fail(`Turn "${x.id}" leads to "${r.to}", which does not exist`);
  }
  return { talk, problems: ctx.problems };
}

/** What a scene asks the learner to say, as an English sentence. */
export const intent = (meaning: string) => meaning.replace(/^Say:\s*/, "");

export function parseLesson(file: string, id: string, source: string, arabicCourse: boolean): { lesson: Lesson; problems: Problem[] } {
  const ctx: Ctx = { file, arabicCourse, problems: [], checks: [], stops: [] };
  const { meta, lines } = frontMatter(source);
  const sections: Record<"body" | "objectives" | "quiz" | "cards", Line[]> = { body: [], objectives: [], quiz: [], cards: [] };
  let cur: keyof typeof sections = "body";
  let inFence = false;
  for (const line of lines) {
    const t = line.s.trim();
    if (t.startsWith("```")) inFence = !inFence;
    const m = !inFence && /^@(objectives|body|quiz|cards)$/.exec(t);
    if (m) { cur = m[1] as keyof typeof sections; continue; }
    // Objectives are a short list; the first line that is not an item starts the lesson itself.
    if (cur === "objectives" && t && !t.startsWith("-")) cur = "body";
    sections[cur].push(line);
  }
  const fail = (message: string) => ctx.problems.push({ file, line: 1, message });
  if (!meta.title) fail("Front matter needs a title");
  const kind = (meta.kind ?? "lesson") as LessonKind;
  if (!["lesson", "checkpoint", "capstone"].includes(kind)) fail(`Unknown kind "${meta.kind}"`);
  // Verses are recited by people, not by a synthetic voice.
  ctx.silent = meta.scripture === "yes";
  const blocks = parseBlocks(ctx, sections.body);
  const questions = parseQuiz(ctx, sections.quiz).map((q) => ({ ...q, skill: skillOf(q, arabicCourse) }));
  const made = arabicCourse && kind === "lesson" ? drillsFor({ id, blocks }, blocks.some((b) => b.type === "letters")) : { stops: [], pool: [] };
  const drills = [...ctx.checks.map((q) => ({ ...q, skill: skillOf(q, arabicCourse) })), ...made.pool];
  const stops = [...ctx.stops, ...made.stops].sort((a, b) => a.after - b.after);
  const objectives = sections.objectives.map((l) => l.s.trim().replace(/^-\s*/, "")).filter(Boolean);
  objectives.forEach((o) => checkInline(ctx, 1, o));
  const written = sections.cards.filter((l) => l.s.trim()).map((l) => {
    const [front = "", back = ""] = l.s.split(" | ").map((x) => x.trim());
    if (!back) ctx.problems.push({ file, line: l.n, message: "Cards are written: front | back" });
    checkInline(ctx, l.n, l.s);
    return { front, back };
  });
  if (!questions.length) fail("Add a @quiz section with at least one question");
  if (kind === "lesson" && !blocks.length) fail("The lesson has no content");
  return {
    lesson: { id, kind, title: meta.title ?? id, summary: meta.summary ?? "", minutes: Number(meta.minutes) || 20, objectives, blocks, questions, stops, drills, cards: cardsFrom(blocks, written) },
    problems: ctx.problems,
  };
}

/** A course from its manifest and lesson files (keyed by lesson id). */
export function parseCourse(manifestJson: unknown, files: Record<string, string>): { course?: Course; problems: Problem[] } {
  const m = manifestSchema.safeParse(manifestJson);
  if (!m.success) return { problems: m.error.issues.map((x) => ({ file: "course.json", line: 1, message: `${x.path.join(".") || "course"}: ${x.message}` })) };
  const manifest: Manifest = m.data;
  const problems: Problem[] = [];
  const lessons: Record<string, Lesson> = {};
  for (const stage of manifest.stages) {
    for (const id of stage.lessons) {
      if (lessons[id]) { problems.push({ file: "course.json", line: 1, message: `Lesson "${id}" is listed twice` }); continue; }
      const src = files[id];
      if (src === undefined) { problems.push({ file: "course.json", line: 1, message: `Lesson "${id}" has no file ${id}.md` }); continue; }
      const r = parseLesson(`${id}.md`, id, src, manifest.language === "ar");
      lessons[id] = r.lesson;
      problems.push(...r.problems);
    }
  }
  const talks: Record<string, Talk> = {};
  for (const id of manifest.library ?? []) {
    const src = files[id];
    if (src === undefined) { problems.push({ file: "course.json", line: 1, message: `"${id}" in the library has no file ${id}.md` }); continue; }
    const r = parseTalk(`${id}.md`, id, src, manifest.stages.map((s) => s.id));
    talks[id] = r.talk;
    problems.push(...r.problems);
  }
  // The conversations inside lessons can be listened to and shadowed like any story.
  if (manifest.language === "ar") for (const stage of manifest.stages) for (const id of stage.lessons) lessons[id]?.blocks.forEach((b, i) => {
    if (b.type !== "examples" || b.items.length < 4 || !b.items.every((x) => x.arabic.who && x.arabic.tr)) return;
    talks[`${id}.${i}`] = { id: `${id}.${i}`, kind: "story", stage: stage.id, title: (b.title ?? lessons[id]!.title).replace(/^Dialogue(: *)?/, "").replace(/^\w/, (x) => x.toUpperCase()) || lessons[id]!.title, summary: `From the lesson "${lessons[id]!.title}".`, lesson: id, lines: b.items.map((x) => ({ arabic: x.arabic, meaning: x.meaning })), turns: [], questions: [], drills: [] };
  });
  const said = (t: Talk): Spoken[] => (t.kind === "story" ? t.lines : t.turns.flatMap((x) => x.replies.filter((r) => /^Say:/.test(r.meaning)).map((r) => ({ arabic: r.arabic, meaning: intent(r.meaning) }))));
  const everything = Object.values(talks).flatMap((t) => t.lines);
  for (const t of Object.values(talks)) {
    t.drills = talkDrills(said(t), t.kind === "story" ? everything : [...everything, ...said(t)]);
    // A conversation from a lesson has no questions of its own: ask what was said instead.
    if (t.kind === "story" && !t.questions.length) t.questions = t.drills.filter((q) => q.id.startsWith("lm-")).slice(0, 4);
  }
  for (const id of Object.keys(files)) if (!lessons[id] && !talks[id]) problems.push({ file: `${id}.md`, line: 1, message: "This file is not listed in any stage or in the library" });
  return { course: { ...manifest, lessons, talks }, problems };
}

export { stripHarakat };
