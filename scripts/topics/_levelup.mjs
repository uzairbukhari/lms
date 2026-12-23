// Compact authoring helpers for the Class 2 and Class 5 topics (files starting with _ are not built as topics).
// A topic is: 4 parts (learn, try, play, use), each with 2 stops, plus a clip, 30 quiz questions with a retake variant, and Oak provenance.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { SAY, H, T, ACT, MAN, BRAIN, SUM, CHK, GLOSS } from "../lesson-kit.mjs";
import { topicLesson } from "../topic-kit.mjs";
import { DIAGRAMS } from "../diagrams/class-2-5.mjs";
export * from "../lesson-kit.mjs";

/** Hint and "why" for a question. */
export const o = (hint, why) => ({ hint, why });
/** One main quiz question: part id, depth, skill tag, the question, then its retake variant. */
export const Q = (sub, depth, tag, q, ...alts) => ({ q: { ...q, skill_tag: tag }, sub, depth, alts: alts.map((a) => ({ ...a, skill_tag: tag })) });
export const NC = (code, text) => ({ framework: "nc_england", code, text });
export const CSTA = (code, text) => ({ framework: "csta", code, text });

const item = ([what, x, y, label, size = 3, extra = {}], seen) => {
  const base = typeof what === "string" ? what : what.kind;
  const n = (seen.get(base) ?? 0) + 1;
  seen.set(base, n);
  return { id: `${typeof what === "string" ? [...what].map((c) => c.codePointAt(0).toString(36)).join("").slice(0, 18) : what.kind}_${n}`, ...(typeof what === "string" ? { emoji: what } : { prop: what }), x, y, size, anim: "none", ...(label ? { label } : {}), ...extra };
};
const scenes = (list) => list.map(([caption, say, items]) => { const seen = new Map(); return { caption, ...(say ? { say } : {}), items: items.map((i) => item(i, seen)) }; });
/** Explainer: X(title, backdrop, [caption, say, [[emojiOrProp, x, y, label?]]], ...). */
export const X = (title, backdrop, ...list) => ({ type: "explainer", title, backdrop, scenes: scenes(list) });
/** Big emoji picture with a caption. */
export const E = (say, emoji, caption) => ({ type: "image", emoji, alt: caption, caption, say });
export const HANDS = (say, title, materials, instructions) => SAY(say, ACT(title, materials, instructions));
export const COUNT = (say, title, goal, emoji, count, zones) => SAY(say, MAN(title, goal, emoji, count, zones));
export const GAME = (say, game, title, goal, emojis) => SAY(say, BRAIN(game, title, goal, emojis));

const manifest = (slug) => {
  const url = new URL(`../../content/media/manifest.d/${slug}.json`, import.meta.url);
  return existsSync(url) ? JSON.parse(readFileSync(url, "utf8")).files : [];
};

function writeSources(slug, oak) {
  if (!oak) return;
  const dir = new URL("../../content/sources/", import.meta.url);
  mkdirSync(dir, { recursive: true });
  const link = (kind, s) => ({ slug: s, title: s.replace(/-/g, " "), url: `https://www.thenational.academy/teachers/${kind}/${s}` });
  const text = JSON.stringify({
    programme: oak.programme,
    units: oak.units.map((s) => link("units", s)),
    lessons: oak.lessons.map((s) => link("lessons", s)),
    keywords_used: oak.words,
    misconceptions: oak.mis.map(([t, refs]) => ({ text: t, question_refs: refs })),
    retrieved_at: "2026-12-23",
  }, null, 2) + "\n";
  const file = new URL(`${slug}.json`, dir);
  if (!existsSync(file) || readFileSync(file, "utf8") !== text) writeFileSync(file, text);
}

/**
 * spec.parts: [{ id, kind, title, open?: {say, text, photoSay, caption}, stops: [[heading, screenText, say, [blocks], check]], sum: [points], words: {term: meaning}, mini: [] }]
 * A photo block is written as P(n) inside a stop (n = 1 for the lesson's first photo).
 */
export const P = (n, say, caption) => ({ photo: n, say, caption });

export function topic(spec) {
  const files = manifest(spec.slug);
  const photos = files.filter((f) => f.source === "unsplash");
  // Our own maths diagrams: scripts/diagrams/class-2-5.mjs says which part and stop each one follows.
  const diagrams = (part, stop) => (DIAGRAMS[spec.slug] ?? []).flatMap((d, i) => {
    if (d.part !== part || d.stop !== stop) return [];
    const f = files.find((x) => x.diagram === i + 1);
    if (!f) throw new Error(`${spec.slug}: diagram ${i + 1} is not in the manifest (node scripts/draw-diagrams.mjs)`);
    return [SAY(d.say, { type: "image", asset: f.file, alt: f.alt, caption: d.caption })];
  });
  const block = (b) => {
    if (!("photo" in b)) return b;
    const f = photos[b.photo - 1];
    if (!f) throw new Error(`${spec.slug}: photo ${b.photo} is not in the manifest`);
    return SAY(b.say, { type: "image", asset: f.file, alt: f.alt, caption: b.caption, credit: `Photo by ${f.author} on Unsplash` });
  };
  const subs = spec.parts.map((p) => ({
    id: p.id, kind: p.kind, title: p.title, mini: p.mini,
    blocks: [
      ...p.stops.flatMap(([heading, screen, say, blocks, check], n) => [H(heading), SAY(say, T(...[].concat(screen))), ...blocks.map(block), ...diagrams(p.id, n), CHK(check)]),
      SAY(`Remember. ${p.sum.join(". ")}.`, SUM(...p.sum)),
      GLOSS(p.words),
    ],
  }));
  writeSources(spec.slug, spec.oak);
  const c = spec.clip;
  return topicLesson({
    slug: spec.slug, subject: spec.subject, cls: spec.cls, topic: spec.topic, title: spec.title, summary: spec.summary, unit: spec.unit ?? spec.title,
    difficulty: spec.difficulty ?? 2, objectives: spec.objectives, success_criteria: spec.can, real_life: spec.real, standards: spec.std, warm_up: spec.warm, intro: [], subs,
    clip: { title: c.title, caption: c.caption, backdrop: c.backdrop, scenes: c.scenes.map(([caption, say, items]) => { const seen = new Map(); return { caption, say, items: items.map((i) => item(i, seen)) }; }) },
    quiz: spec.quiz,
  });
}
