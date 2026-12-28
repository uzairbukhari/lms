// Mini quizzes made from a lesson's own words, sentences, tables and letters. Pure and repeatable: the same lesson
// always gives the same exercises under the same ids, so an answer recorded today still counts tomorrow.
import { stripHarakat } from "./translit";
import type { Arabic, Block, Lesson, Line, Question, Skill, Stop } from "./types";
import { hash, recordingOf } from "./voice";

type Item = { a: Arabic; meaning: string; root?: string };
type Form = { a: Arabic; label: string; meaning: string };
type Letter = { letter: string; name: Arabic; sound: string };
type Material = { words: Item[]; lines: Item[]; forms: Form[][]; letters: Letter[] };

const wordCount = (s: string) => s.trim().split(/\s+/).length;
const plain = (s: string) => s.toLowerCase().replace(/\([^)]*\)/g, "").replace(/\b(a|an|the|to)\b/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
const letters = (s: string) => stripHarakat(s).replace(/[^\u0621-\u064A]/g, "");

/** A repeatable random order, different for every exercise. */
function shuffled<T>(xs: T[], seed: string): T[] {
  return xs.map((x, i) => [hash(`${seed}:${i}`), x] as const).sort((p, q) => (p[0] < q[0] ? -1 : 1)).map((x) => x[1]);
}

/** Three wrong answers that differ from the right one and from each other, preferring those that look alike. */
function others<T>(pool: T[], right: T, seed: string, keys: ((x: T) => string)[], near: (x: T) => number, clash: (x: T, y: T) => boolean = () => false): T[] | null {
  const seen = keys.map((k) => new Set([k(right)]));
  const out: T[] = [];
  const close = shuffled(pool, seed).map((x) => [near(x), x] as const).sort((p, q) => q[0] - p[0]).slice(0, 14);
  for (const [, x] of close) {
    if (out.length === 3) break;
    if (keys.some((k, i) => !k(x) || seen[i]!.has(k(x))) || [right, ...out].some((y) => clash(x, y))) continue;
    keys.forEach((k, i) => seen[i]!.add(k(x)));
    out.push(x);
  }
  return out.length >= 2 ? out : null;
}

/** "I have breakfast" beside "Then I have breakfast" would be two right answers, so one meaning may not contain another. */
const within = (x: Item, y: Item) => ` ${plain(y.meaning)} `.includes(` ${plain(x.meaning)} `) || ` ${plain(x.meaning)} `.includes(` ${plain(y.meaning)} `);

const ending = (a: string) => /[\u064B-\u0650\u0652][^\u064B-\u0652]*$/.exec(a)?.[0]?.[0] ?? "";
const alike = (r: Arabic) => (x: Arabic) => {
  const p = letters(r.ar), q = letters(x.ar);
  return (ending(r.ar) === ending(x.ar) ? 2 : 0) + ([...p].filter((c) => q.includes(c)).length / Math.max(p.length, 1)) * 2 - Math.abs(p.length - q.length) * 0.4;
};

/** Plausible misreadings of a transliteration: another vowel, the wrong length, a neighbouring consonant. */
export function misreadings(tr: string, seed: string): string[] {
  const swaps: [RegExp, string[]][] = [
    [/a/g, ["i", "u", "ā"]], [/i/g, ["a", "u", "ī"]], [/u/g, ["a", "i", "ū"]], [/ā/g, ["a", "ī"]], [/ī/g, ["i", "ū"]], [/ū/g, ["u", "ā"]],
    [/ḥ/g, ["h", "kh"]], [/ʿ/g, ["ʾ"]], [/q/g, ["k"]], [/ṣ/g, ["s"]], [/ṭ/g, ["t"]], [/ḍ/g, ["d"]], [/ẓ/g, ["z"]], [/(?<![tdksg])h/g, ["ḥ"]],
  ];
  const out = new Set<string>();
  for (const [re, to] of swaps) for (const m of tr.matchAll(re)) if (m.index > 0 || !/^a[a-zḥṣḍṭẓ]{1,2}-/.test(tr)) for (const t of to) out.add(tr.slice(0, m.index) + t + tr.slice(m.index + 1));
  out.delete(tr);
  return shuffled([...out], seed).slice(0, 3);
}

const single = (right: string, wrong: string[]) => [{ text: right, correct: true }, ...wrong.map((text) => ({ text, correct: false }))];
const ar = (a: Arabic) => `{{${a.ar}}}`;

/** Four long translations would fill a phone screen and test patience rather than Arabic. */
const brief = (x: Item) => x.meaning.length <= 70;

/** Every exercise that can be made from one item. The caller chooses among them. */
const make = {
  hearWord(x: Item, pool: Item[]): Question | null {
    const audio = recordingOf(x.a.ar, x.a.who), id = `lw-${hash(x.a.ar)}`;
    const wrong = audio && others(pool, x, id, [(y) => y.a.ar], (y) => alike(x.a)(y.a));
    return wrong ? { id, type: "single", skill: "listening", prompt: "Which one do you hear?", audio, options: single(ar(x.a), wrong.map((y) => ar(y.a))), item: x.a, explanation: x.meaning } : null;
  },
  hearMeaning(x: Item, all: Item[]): Question | null {
    const pool = all.filter(brief);
    if (!brief(x)) return null;
    const audio = recordingOf(x.a.ar, x.a.who), id = `lm-${hash(x.a.ar)}`;
    const wrong = audio && others(pool, x, id, [(y) => plain(y.meaning), (y) => y.a.ar], (y) => alike(x.a)(y.a), within);
    return wrong ? { id, type: "single", skill: "listening", prompt: "Listen. What does it mean?", audio, options: single(x.meaning, wrong.map((y) => y.meaning)), item: x.a, explanation: x.meaning } : null;
  },
  hearType(x: Item): Question | null {
    const audio = recordingOf(x.a.ar, x.a.who);
    return audio && wordCount(x.a.ar) === 1 && letters(x.a.ar).length <= 7 ? { id: `lt-${hash(x.a.ar)}`, type: "type", skill: "listening", prompt: "Type the word you hear.", audio, answers: [x.a.ar], item: x.a, explanation: x.meaning } : null;
  },
  build(x: Item): Question | null {
    const audio = recordingOf(x.a.ar, x.a.who);
    const words = x.a.ar.split(/\s+/).map((w) => w.replace(/[.,!?؟،؛:…]/g, "")).filter(Boolean);
    return audio && words.length >= 3 && words.length <= 9 ? { id: `lb-${hash(x.a.ar)}`, type: "order", skill: "listening", prompt: "Listen, then put the words in the order you hear.", audio, words, item: x.a, explanation: x.meaning } : null;
  },
  read(x: Item): Question | null {
    const id = `rd-${hash(x.a.ar)}`;
    if (!x.a.tr || wordCount(x.a.ar) > 2) return null;
    const wrong = misreadings(x.a.tr, id);
    return wrong.length === 3 ? { id, type: "single", skill: "reading", prompt: "How is this read?", show: x.a.ar, options: single(x.a.tr, wrong), item: x.a, explanation: x.meaning } : null;
  },
  understand(x: Item, all: Item[]): Question | null {
    const pool = all.filter(brief);
    if (!brief(x)) return null;
    const id = `rm-${hash(x.a.ar)}`;
    const wrong = others(pool, x, id, [(y) => plain(y.meaning), (y) => y.a.ar], (y) => alike(x.a)(y.a), within);
    return wrong ? { id, type: "single", skill: wordCount(x.a.ar) > 1 ? "reading" : "vocabulary", prompt: "What does this mean?", show: x.a.ar, options: single(x.meaning, wrong.map((y) => y.meaning)), item: x.a, explanation: x.meaning } : null;
  },
  recall(x: Item, pool: Item[]): Question | null {
    const id = `vr-${hash(x.a.ar)}`;
    const wrong = others(pool, x, id, [(y) => plain(y.meaning), (y) => y.a.ar], (y) => alike(x.a)(y.a), within);
    return wrong ? { id, type: "single", skill: "vocabulary", prompt: `Which one means **${x.meaning.replace(/\*/g, "").replace(/[.?!]$/, "")}**?`, options: single(ar(x.a), wrong.map((y) => ar(y.a))), item: x.a } : null;
  },
  match(xs: Item[]): Question | null {
    const seen = new Set<string>();
    const four = xs.filter((x) => { const k = plain(x.meaning); return k && !seen.has(k) && seen.add(k); }).slice(0, 4);
    return four.length === 4 ? { id: `vm-${hash(four.map((x) => x.a.ar).join("|"))}`, type: "match", skill: "vocabulary", prompt: "Match the Arabic to its meaning.", pairs: four.map((x) => [ar(x.a), x.meaning]) } : null;
  },
  root(x: Item, pool: Item[]): Question | null {
    const id = `gr-${hash(x.a.ar)}`, wrong = x.root && others(pool.filter((y) => y.root), x, id, [(y) => y.root!], () => 0);
    const show = (r: string) => `{{~${r.split(/\s+/).join(" ")}}}`;
    return wrong ? { id, type: "single", skill: "grammar", prompt: "Which root is this word built on?", show: x.a.ar, options: single(show(x.root!), wrong.map((y) => show(y.root!))), item: x.a, explanation: x.meaning } : null;
  },
  form(x: Form, table: Form[]): Question | null {
    const id = `gf-${hash(x.label + x.a.ar)}`;
    // Two persons can share one form or one English meaning, so neither may appear twice.
    const same = table.filter((y) => y !== x && plain(y.meaning) === plain(x.meaning) && y.a.ar !== x.a.ar).length;
    const wrong = others(table, x, id, [(y) => y.a.ar], (y) => alike(x.a)(y.a));
    return wrong ? { id, type: "single", skill: "grammar", prompt: `Choose the form: ${x.label}${plain(x.meaning) && !same ? `, **${x.meaning.replace(/\*/g, "")}**` : ""}`, options: single(ar(x.a), wrong.map((y) => ar(y.a))), item: x.a } : null;
  },
  say(x: Item): Question | null {
    return wordCount(x.a.ar) <= 9 && x.a.tr ? { id: `sp-${hash(x.a.ar)}`, type: "speak", skill: "speaking", prompt: "Say it aloud.", item: x.a, explanation: x.meaning } : null;
  },
  sayFrom(x: Item): Question | null {
    return wordCount(x.a.ar) <= 7 && x.a.tr && brief(x) ? { id: `sr-${hash(x.a.ar)}`, type: "speak", skill: "speaking", prompt: `How do you say **${x.meaning.replace(/\*/g, "").replace(/[.!]$/, "")}**?`, recall: true, item: x.a, explanation: x.meaning } : null;
  },
  letterHear(x: Letter, pool: Letter[]): Question | null {
    const audio = recordingOf(x.name.ar), id = `ll-${hash(x.letter)}`;
    const wrong = audio && others(pool, x, id, [(y) => y.letter], () => 0);
    return wrong ? { id, type: "single", skill: "listening", prompt: "Which letter is named?", audio, options: single(`{{~${x.letter}}}`, wrong.map((y) => `{{~${y.letter}}}`)), item: x.name, explanation: x.sound } : null;
  },
  letterRead(x: Letter, pool: Letter[]): Question | null {
    const id = `lr-${hash(x.letter)}`, wrong = x.name.tr && others(pool, x, id, [(y) => y.name.tr ?? ""], () => 0);
    return wrong ? { id, type: "single", skill: "reading", prompt: "What is this letter called?", show: x.letter, options: single(x.name.tr!, wrong.map((y) => y.name.tr!)), item: x.name, explanation: x.sound } : null;
  },
};

const uniq = <T,>(xs: T[], key: (x: T) => string) => { const seen = new Set<string>(); return xs.filter((x) => !seen.has(key(x)) && seen.add(key(x))); };
const some = <T,>(xs: (T | null | false | undefined)[]) => xs.filter((x): x is T => !!x);

function collect(blocks: Block[]): Material {
  const m: Material = { words: [], lines: [], forms: [], letters: [] };
  const add = (a: Arabic, meaning: string, root?: string) => {
    // Text without vowels, blanks to fill in and fragments are not something to be tested on by ear.
    if (!a.tr || a.silent || !meaning || /[…_=+/؟]\s*\S*[…_=+/]|…/.test(a.ar) || letters(a.ar).length < 2) return;
    (wordCount(a.ar) > 2 ? m.lines : m.words).push({ a, meaning, ...(root ? { root } : {}) });
  };
  for (const b of blocks) {
    if (b.type === "words") b.items.forEach((w) => add(w.arabic, w.meaning, w.root));
    if (b.type === "examples") b.items.forEach((e) => add(e.arabic, e.meaning));
    if (b.type === "breakdown") { add(b.arabic, b.meaning); }
    if (b.type === "conj") m.forms.push(b.rows.filter((r) => r.arabic.tr).map((r) => ({ a: r.arabic, label: r.label, meaning: r.meaning })));
    if (b.type === "letters") m.letters.push(...b.items.filter((l) => l.letter.length === 1).map((l) => ({ letter: l.letter, name: { ar: letterCalled(l.name.ar), ...(l.name.tr ? { tr: l.name.tr.replace(/un?$/, "") } : {}) }, sound: l.sound })));
  }
  return m;
}
/** Letters are called by name without the case ending: "bāʾ", not "bāʾun". */
export const letterCalled = (name: string) => name.replace(/[\u064C\u064F]$/, "");

const PER_STOP = 6;
const PER_LONG_STOP = 8;

/** A varied handful for one section: hear it, read it, use it, then say it. */
function choose(m: Material, all: Material, seed: string, script: boolean): Question[] {
  const words = shuffled(m.words, seed), lines = shuffled(m.lines, seed), forms = m.forms.flatMap((t) => shuffled(t, seed).slice(0, 2).map((f) => make.form(f, t)));
  const L = shuffled(m.letters, seed);
  const w = (i: number) => words[i % Math.max(words.length, 1)], l = (i: number) => lines[i % Math.max(lines.length, 1)];
  const first = some<Question>([
    L[0] && make.letterHear(L[0], all.letters), L[1] && make.letterRead(L[1], all.letters),
    words.length >= 4 && !script && make.match(words),
    l(0) && make.hearMeaning(l(0)!, all.lines),
    ...forms.slice(0, 2),
    l(1) && lines.length > 1 && make.understand(l(1)!, all.lines),
    w(0) && (script ? make.read(w(0)!) : make.hearWord(w(0)!, all.words)),
    l(2) && lines.length > 1 && make.build(l(2)!),
    w(1) && (script ? make.hearWord(w(1)!, all.words) : make.recall(w(1)!, all.words)),
    w(2) && words.length > 2 && make.read(w(2)!),
    w(4) && words.length > 4 && make.hearMeaning(w(4)!, all.words),
    w(5) && words.length > 6 && make.hearType(w(5)!),
    w(3) && words.length > 3 && !lines.length && make.root(w(3)!, all.words),
    words.length >= 8 && !script && make.match(words.slice(4)),
    l(0) && lines.length === 1 && make.build(l(0)!),
  ]);
  const sayable = l(lines.length > 1 ? 1 : 0) ?? w(words.length > 3 ? 3 : 0);
  const say = sayable && make.say(sayable);
  const size = words.length >= 10 ? PER_LONG_STOP : PER_STOP;
  return [...uniq(first, (q) => q.id).slice(0, size - (say ? 1 : 0)), ...(say ? [say] : [])];
}

/**
 * The mini quizzes of an Arabic lesson. `stops` says after which block each one comes; `pool` holds every exercise the
 * lesson can give, for practice sessions.
 */
export function drillsFor(lesson: Pick<Lesson, "id" | "blocks">, script: boolean): { stops: Stop[]; pool: Question[] } {
  const all = collect(lesson.blocks);
  const words = uniq(all.words, (x) => x.a.ar), lines = uniq(all.lines, (x) => x.a.ar);
  const whole: Material = { ...all, words, lines };
  const pool = new Map<string, Question>();
  const keep = (q: Question | null) => { if (q && !pool.has(q.id)) pool.set(q.id, q); };
  for (const x of words) { keep(make.hearWord(x, words)); keep(make.hearMeaning(x, words)); keep(make.hearType(x)); keep(make.read(x)); keep(make.recall(x, words)); keep(make.understand(x, words)); keep(make.root(x, words)); keep(make.say(x)); keep(make.sayFrom(x)); }
  for (const x of lines) { keep(make.hearMeaning(x, lines)); keep(make.build(x)); keep(make.understand(x, lines)); keep(make.say(x)); keep(make.sayFrom(x)); }
  for (const t of all.forms) for (const x of t) keep(make.form(x, t));
  for (const x of all.letters) { keep(make.letterHear(x, all.letters)); keep(make.letterRead(x, all.letters)); }

  const stops: Stop[] = [];
  const used = new Set<string>();
  let from = 0;
  const close = (end: number) => {
    const qs = choose(collect(lesson.blocks.slice(from, end)), whole, `${lesson.id}:${end}`, script).filter((q) => !used.has(q.id));
    // Too little to ask about yet: carry it over to the next section.
    if (qs.length < 3) return;
    qs.forEach((q) => { used.add(q.id); keep(q); });
    stops.push({ after: end - 1, questions: qs.map((q) => q.id) });
    from = end;
  };
  lesson.blocks.forEach((b, i) => { if (i > 0 && b.type === "heading" && b.level === 2) close(i); });
  close(lesson.blocks.length);
  return { stops, pool: [...pool.values()] };
}

/** Exercises on the lines of a story or scene. Wrong meanings come from every line there is, so short stories work too. */
export function talkDrills(lines: Line[], all: Line[]): Question[] {
  const item = (l: Line): Item => ({ a: l.arabic, meaning: l.meaning });
  const pool = uniq(all.map(item), (x) => x.a.ar), mine = uniq(lines.map(item), (x) => x.a.ar);
  return some(mine.flatMap((x) => [make.hearMeaning(x, pool), make.build(x), make.say(x), make.sayFrom(x)]));
}

const guess = (q: Question): Skill => {
  const text = `${q.prompt} ${q.context ?? ""}`;
  if (q.type === "order" || q.type === "type") return "grammar";
  if ((q.context && /[\u0621-\u064A]/.test(q.context)) || /\b(read|pronounc|sound|letter|vowel mark|shadda|written|spell)/i.test(text)) return "reading";
  if (q.type === "match" || /\b(mean|meaning|translate|word for|say)\b/i.test(text)) return "vocabulary";
  return "grammar";
};
/** What a written question tests, for the mastery grid. */
export const skillOf = (q: Question, arabic: boolean): Skill => q.skill ?? (arabic ? guess(q) : q.context || q.type === "multi" || q.type === "order" ? "applied" : "concepts");
