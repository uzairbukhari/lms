import { describe, expect, it } from "vitest";
import { NEW_MEMORY, SOUNDS, isLeech, mixedUp, recordingOf, remember, soundDrills, soundsIn, stripHarakat } from "./index";

describe("sounds", () => {
  it("has pairs that differ only in the sound they train", () => {
    for (const s of SOUNDS.filter((x) => x.id !== "long" && x.id !== "double")) for (const [a, , b] of s.pairs) {
      const x = [...stripHarakat(a).replace(/[أإٱا]/g, "ا")], y = [...stripHarakat(b).replace(/[أإٱا]/g, "ا")];
      // A final long a is written with either of two letters.
      const other = x.filter((c, i) => c !== y[i] && !/[ىا]/.test(c));
      expect(x.length, `${a} ${b}`).toBe(y.length);
      expect([...new Set(other)], `${a} ${b}`).toEqual([s.hard]);
    }
  });
  it("is recorded in both voices", () => {
    for (const s of SOUNDS) for (const p of s.pairs) for (const ar of [p[0], p[2]]) for (const who of ["m", "f"] as const) expect(recordingOf(ar, who), `${ar} ${who}`).toBeTruthy();
    expect(soundDrills(SOUNDS[0]!)).toHaveLength(24);
  });
  it("finds the sound behind a wrong word", () => {
    expect(mixedUp("قَلْبٌ", "كلب")).toEqual(["qaf"]);
    expect(mixedUp("مَطَارٌ", "مطر")).toEqual(["long"]);
    expect(mixedUp("صَيْفٌ", "سيف")).toEqual(["sad"]);
    expect(mixedUp("كِتَابٌ", "كتاب")).toEqual([]);
    expect(mixedUp("كِتَابٌ", "شمس")).toEqual([]);
  });
  it("knows which sounds a word contains", () => {
    expect(soundsIn("صَدِيقٌ")).toEqual(expect.arrayContaining(["sad", "qaf"]));
    expect(soundsIn("دَرَّسَ")).toContain("double");
  });
});

describe("memory", () => {
  const right = { correct: true, due: true }, wrong = { correct: false, due: true };
  it("spaces out what is right, and brings back what is wrong", () => {
    const one = remember(NEW_MEMORY, right), two = remember(one, right), miss = remember(two, wrong);
    expect(two.intervalDays).toBeGreaterThan(one.intervalDays);
    expect(miss.intervalDays).toBeLessThan(two.intervalDays);
    expect(miss).toMatchObject({ right: 2, wrong: 1, reps: 0 });
  });
  it("does not count an early repeat as remembering", () => {
    const one = remember(NEW_MEMORY, right);
    expect(remember(one, { correct: true, due: false })).toEqual({ ...one, right: 2 });
  });
  it("marks what keeps going wrong until it is right again", () => {
    let m = remember(remember(NEW_MEMORY, wrong), wrong);
    expect(isLeech(m)).toBe(true);
    for (let i = 0; i < 3; i++) m = remember(m, right);
    expect(isLeech(m)).toBe(false);
  });
});
