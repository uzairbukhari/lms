// Splits a lesson into slides that fit the screen. Works from measured heights, so it follows the device and the text size.
import type { Block } from "@lms/schema/adult";

/** A block, or a run of its rows (`from` up to but not including `to`). */
export type Piece = { i: number; from: number; to: number | null };
/** `join`: this row stands beside the one before, as in a grid of cards, so the two are never parted. */
/** Space above, height, and where each row sits, for blocks that may be divided between rows. */
export type Size = { gap: number; height: number; rows?: { top: number; bottom: number; join?: boolean }[] };
/** A place in the lesson that survives a new layout: a block and a row in it. */
export type Place = [block: number, row: number];

/** The rows a block can be divided at. A callout is divided between its paragraphs. */
export function rowCount(b: Block): number {
  switch (b.type) {
    case "list": case "examples": case "words": case "letters": return b.items.length;
    case "table": case "conj": return b.rows.length;
    case "breakdown": return b.words.length;
    case "callout": return b.blocks.length;
    default: return 0;
  }
}

export function slice(b: Block, from: number, to: number | null): Block {
  if (to === null) return b;
  switch (b.type) {
    case "list": return { ...b, items: b.items.slice(from, to) };
    case "examples": return { ...b, items: b.items.slice(from, to), ...(b.items[0]?.arabic.who ? { first: b.items[0].arabic.who } : {}) };
    case "words": return { ...b, items: b.items.slice(from, to) };
    case "letters": return { ...b, items: b.items.slice(from, to) };
    case "table": return { ...b, rows: b.rows.slice(from, to) };
    case "conj": return { ...b, rows: b.rows.slice(from, to) };
    case "breakdown": return { ...b, words: b.words.slice(from, to) };
    case "callout": return { ...b, blocks: b.blocks.slice(from, to) };
    default: return b;
  }
}

/** A heading, or a sentence that ends in a colon, stays with what it introduces. */
const leads = (b: Block) => b.type === "heading" || (b.type === "p" && /:\**\s*$/.test(b.text));

function flow(blocks: Block[], sizes: Size[], start: number, end: number, cap: number, max: number): Piece[][] {
  const slides: Piece[][] = [];
  let cur: Piece[] = [];
  let used = 0;
  const turn = () => { if (cur.length) slides.push(cur); cur = []; used = 0; };
  const add = (i: number) => { used += (cur.length ? sizes[i]!.gap : 0) + sizes[i]!.height; cur.push({ i, from: 0, to: null }); };
  const height = (a: number, b: number, first: boolean) => { let h = 0; for (let i = a; i <= b; i++) h += (first && i === a ? 0 : sizes[i]!.gap) + sizes[i]!.height; return h; };

  for (let a = start; a < end; ) {
    let z = a;
    while (z < end - 1 && leads(blocks[z]!)) z++;
    const rows = sizes[z]!.rows;
    if (used + height(a, z, !cur.length) <= cap) { for (let i = a; i <= z; i++) add(i); }
    else if (height(a, z, true) <= max || !rows || rows.length < 2) { turn(); for (let i = a; i <= z; i++) add(i); }
    else {
      // Too tall for any one slide: divide it between rows.
      const s = sizes[z]!;
      const frame = s.height - (rows.at(-1)!.bottom - rows[0]!.top);
      const line = (n: number) => { while (n < rows.length && rows[n]!.join) n++; return n; };
      const span = (from: number, to: number) => frame + Math.max(...rows.slice(from, to).map((r) => r.bottom)) - Math.min(...rows.slice(from, to).map((r) => r.top));
      const lead = z > a ? height(a, z - 1, !cur.length) : 0;
      if (cur.length && used + lead + s.gap + span(0, Math.max(line(1), Math.min(2, rows.length))) > cap) turn();
      for (let i = a; i < z; i++) add(i);
      const parts: { from: number; to: number }[] = [];
      for (let from = 0, room = cap - used - (cur.length ? s.gap : 0); from < rows.length; room = cap) {
        let to = from + 1;
        while (to < rows.length && (rows[to]!.join || span(from, to + 1) <= room)) to++;
        parts.push({ from, to });
        from = to;
      }
      // Never leave a single row alone at the end.
      const last = parts.at(-1)!, before = parts.at(-2);
      if (before && !rows.some((r) => r.join) && last.to - last.from === 1 && before.to - before.from > 2) { before.to--; last.from--; }
      parts.forEach((p, n) => { if (n) turn(); used += (cur.length ? s.gap : 0) + span(p.from, p.to); cur.push({ i: z, ...p }); });
    }
    a = z + 1;
  }
  turn();
  return slides;
}

/** `cap` is a comfortable slide, `max` the tallest that fits. A new section always starts a new slide, and so does what follows a block in `breaks`. */
export function paginate(blocks: Block[], sizes: Size[], cap: number, max: number, breaks: number[] = []): Piece[][] {
  const starts = blocks.flatMap((b, i) => (i === 0 || breaks.includes(i - 1) || (b.type === "heading" && b.level === 2) ? [i] : []));
  return starts.flatMap((start, n) => {
    const end = starts[n + 1] ?? blocks.length;
    let best = flow(blocks, sizes, start, end, cap, max);
    // Same number of slides, but evenly filled: find the smallest slide height that still does it.
    for (let low = cap * 0.35, high = cap; best.length > 1 && high - low > 8; ) {
      const mid = (low + high) / 2;
      const next = flow(blocks, sizes, start, end, mid, max);
      if (next.length <= best.length) { best = next; high = mid; } else low = mid;
    }
    return best;
  });
}

/** The slide that shows this place. */
export function slideAt(slides: Piece[][], [block, row]: Place): number {
  let at = 0;
  slides.forEach((s, n) => { const p = s[0]!; if (p.i < block || (p.i === block && p.from <= row)) at = n; });
  return at;
}

/** The title of the section each slide belongs to, when the slide does not show it itself. */
export function sectionOf(blocks: Block[], slide: Piece[]): string | null {
  for (let i = slide[0]!.i; i >= 0; i--) { const b = blocks[i]!; if (b.type === "heading" && b.level === 2) return i === slide[0]!.i ? null : b.text; }
  return null;
}
