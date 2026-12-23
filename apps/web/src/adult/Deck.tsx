import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { Block } from "@lms/schema/adult";
import { BlockView, MeasuringCtx } from "./Blocks";
import { paginate, rowCount, slice, type Piece, type Size } from "./deck";

const ROWS: Partial<Record<Block["type"], string>> = { list: ":scope > li", examples: ".sx-example", words: ".sx-wcard", conj: "tbody > tr", table: "tbody > tr", letters: ".sx-letter", breakdown: "ol > li", callout: ":scope > :not(h4:first-child)" };

function measure(root: HTMLElement, blocks: Block[]): Size[] {
  return blocks.map((b, i) => {
    const el = root.children[i + 1] as HTMLElement;
    const size: Size = { gap: parseFloat(getComputedStyle(el).marginTop) || 0, height: el.getBoundingClientRect().height };
    const rows = rowCount(b) > 1 ? [...el.querySelectorAll(ROWS[b.type]!)].map((r) => r.getBoundingClientRect()) : [];
    // Only trust the rows when there is exactly one element for each.
    return rows.length === rowCount(b) && rows.length ? { ...size, rows: rows.map((r, k) => ({ top: r.top, bottom: r.bottom, ...(k > 0 && Math.abs(r.top - rows[k - 1]!.top) < 2 ? { join: true } : {}) })) } : size;
  });
}

/** Lays the lesson out off screen, then divides it into slides. Runs again when the space, text or fonts change. */
export function useSlides(blocks: Block[], look: string, breaks: number[]) {
  const stage = useRef<HTMLDivElement>(null);
  const probe = useRef<HTMLDivElement>(null);
  const [space, setSpace] = useState("");
  const [fonts, setFonts] = useState(0);
  const [done, setDone] = useState<{ key: string; slides: Piece[][] } | null>(null);
  const key = `${space}|${look}|${fonts}`;

  useLayoutEffect(() => {
    const el = stage.current!;
    const read = () => setSpace(`${el.clientWidth}x${el.clientHeight}`);
    read();
    const watch = new ResizeObserver(read);
    watch.observe(el);
    const loaded = () => setFonts((n) => n + 1);
    document.fonts?.addEventListener("loadingdone", loaded);
    return () => { watch.disconnect(); document.fonts?.removeEventListener("loadingdone", loaded); };
  }, []);

  const stale = space !== "" && done?.key !== key;
  useLayoutEffect(() => {
    const el = probe.current;
    if (!stale || !el) return;
    const css = getComputedStyle(el.parentElement!);
    // The line that names the section on later slides needs room as well.
    const max = stage.current!.clientHeight - parseFloat(css.paddingTop) - parseFloat(css.paddingBottom) - 34;
    const cap = Math.min(max, parseFloat(getComputedStyle(el).fontSize) * 36);
    setDone({ key, slides: blocks.length ? paginate(blocks, measure(el, blocks), cap, max, breaks) : [] });
  }, [stale, key, blocks, breaks]);

  const hidden: ReactNode = stale && (
    <div className="sx-slide sx-probe" aria-hidden="true" inert>
      <div ref={probe} className="sx-article"><i /><MeasuringCtx value>{blocks.map((b, i) => <BlockView key={i} b={b} />)}</MeasuringCtx></div>
    </div>
  );
  return { stage, slides: done?.slides ?? null, hidden };
}

export function Pieces({ blocks, pieces }: { blocks: Block[]; pieces: Piece[] }) {
  const parts = useMemo(() => pieces.map((p) => ({ p, b: slice(blocks[p.i]!, p.from, p.to) })), [blocks, pieces]);
  return <>{parts.map(({ p, b }) => <BlockView key={`${p.i}.${p.from}`} b={b} start={p.from + 1} />)}</>;
}

/** Swipe left for the next slide and right for the one before. Anything that scrolls sideways keeps its own swipe. */
export function useSwipe(turn: (by: 1 | -1) => void) {
  const from = useRef<{ x: number; y: number } | null>(null);
  const last = useRef(turn);
  useEffect(() => { last.current = turn; });
  return {
    onTouchStart: (e: React.TouchEvent) => {
      const t = e.touches[0]!;
      let el = e.target as HTMLElement | null;
      let own = e.touches.length > 1 || !!el?.closest("input, textarea, .sx-keys");
      for (; el && el !== e.currentTarget && !own; el = el.parentElement) own = el.scrollWidth > el.clientWidth + 1 && getComputedStyle(el).overflowX !== "visible";
      from.current = own ? null : { x: t.clientX, y: t.clientY };
    },
    onTouchEnd: (e: React.TouchEvent) => {
      const a = from.current, t = e.changedTouches[0]!;
      from.current = null;
      if (!a) return;
      const dx = t.clientX - a.x, dy = t.clientY - a.y;
      if (Math.abs(dx) > 56 && Math.abs(dx) > 2 * Math.abs(dy)) last.current(dx < 0 ? 1 : -1);
    },
  };
}
