import { expect, it } from "vitest";
import { condense, sentences } from "./condense";

it("splits sentences without breaking Arabic, bold text or brackets", () => {
  expect(sentences("One. {{هَلْ؟ نَعَمْ.}} is two. **Three. Still three.** (Four. Four.) Five?")).toEqual(["One.", "{{هَلْ؟ نَعَمْ.}} is two.", "**Three. Still three.**", "(Four. Four.)", "Five?"]);
  expect(sentences("Use it, e.g. Monday. Then stop.")).toEqual(["Use it, e.g. Monday.", "Then stop."]);
});
it("leaves short paragraphs alone", () => expect(condense("Short. And sweet.")).toEqual({ short: "Short. And sweet.", more: false }));
it("keeps the opening and the line that leads into an example", () => {
  const long = "This is the point of it. " + "Here comes some more detail that a reader may want later on. ".repeat(4) + "Compare these:";
  const r = condense(long);
  expect(r.more).toBe(true);
  expect(r.short.startsWith("This is the point of it.")).toBe(true);
  expect(r.short.endsWith("Compare these:")).toBe(true);
  expect(r.short.split(" ").length).toBeLessThan(40);
});
