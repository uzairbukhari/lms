import { describe, expect, it } from "vitest";
import type { Block } from "@lms/schema/adult";
import { paginate, sectionOf, slice, slideAt, type Size } from "./deck";

const h = (text: string): Block => ({ type: "heading", level: 2, text });
const p = (text = "Text."): Block => ({ type: "p", text });
const list = (n: number): Block => ({ type: "list", ordered: false, items: Array.from({ length: n }, (_, i) => String(i)) });
const s = (height: number): Size => ({ gap: 20, height });
const rows = (n: number, each: number): Size => ({ gap: 20, height: n * each, rows: Array.from({ length: n }, (_, i) => ({ top: i * each, bottom: (i + 1) * each })) });

describe("paginate", () => {
  it("starts a new slide at every section", () => {
    expect(paginate([p(), h("A"), p(), h("B"), p()], [s(50), s(30), s(50), s(30), s(50)], 500, 700).map((x) => x.map((y) => y.i))).toEqual([[0], [1, 2], [3, 4]]);
  });
  it("fills the slides of a section evenly", () => {
    expect(paginate([h("A"), p(), p(), p(), p()], [s(30), s(150), s(150), s(150), s(150)], 560, 700).map((x) => x.length)).toEqual([3, 2]);
  });
  it("keeps a lead-in with what it introduces", () => {
    const out = paginate([h("A"), p(), p("Compare these:"), list(3)], [s(30), s(300), s(30), s(200)], 500, 700);
    expect(out.map((x) => x.map((y) => y.i))).toEqual([[0, 1], [2, 3]]);
  });
  it("divides a tall table between rows, loses none and leaves no single row", () => {
    const out = paginate([h("A"), list(13)], [s(30), rows(13, 100)], 600, 600).map((x) => x.at(-1)!);
    const seen = out.flatMap((x) => Array.from({ length: x.to! - x.from }, (_, i) => x.from + i));
    expect(seen).toEqual(Array.from({ length: 13 }, (_, i) => i));
    expect(out.at(-1)!.to! - out.at(-1)!.from).toBeGreaterThan(1);
  });
  it("gives a block that fits the screen but not the comfortable height a slide of its own", () => {
    expect(paginate([p(), list(6), p()], [s(100), rows(6, 110), s(100)], 500, 700)).toHaveLength(3);
  });
  it("shows something that cannot be divided whole, even when it is too tall", () => {
    expect(paginate([{ type: "code", lang: "", code: "x" }], [s(2000)], 500, 700)).toEqual([[{ i: 0, from: 0, to: null }]]);
  });
});

it("finds the slide for a place, also after a new layout", () => {
  const slides = [[{ i: 0, from: 0, to: null }], [{ i: 2, from: 0, to: 4 }], [{ i: 2, from: 4, to: 8 }]];
  expect([slideAt(slides, [0, 0]), slideAt(slides, [1, 0]), slideAt(slides, [2, 3]), slideAt(slides, [2, 6])]).toEqual([0, 0, 1, 2]);
});
it("names the section on slides that continue it", () => {
  const blocks = [h("A"), p(), p()];
  expect(sectionOf(blocks, [{ i: 0, from: 0, to: null }])).toBeNull();
  expect(sectionOf(blocks, [{ i: 2, from: 0, to: null }])).toBe("A");
});
it("slices rows", () => expect(slice(list(5), 1, 3)).toEqual({ type: "list", ordered: false, items: ["1", "2"] }));
