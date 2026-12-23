import { normaliseAnswer } from "./grade";

const DIGITS = ["صفر", "واحد", "اثنان", "ثلاثة", "اربعة", "خمسة", "ستة", "سبعة", "ثمانية", "تسعة", "عشرة"];
const tidy = (s: string) => normaliseAnswer(s).replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x660)).replace(/\b(10|\d)\b/g, (d) => DIGITS[Number(d)]!).replace(/ة/g, "ه").replace(/[ؤئء]/g, "").replace(/\s+/g, " ").trim();

function distance(a: string, b: string): number {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j]! + 1, next[j - 1]! + 1, row[j - 1]! + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length]!;
}
const close = (a: string, b: string) => 1 - distance(a, b) / Math.max(a.length, b.length, 1);
/** A case ending that is spoken may be written down as extra letters ("kitābun" as كتابون), which is not a mistake. */
const best = (want: string, got: string) => Math.max(close(want, got), ...[/ون$/, /ن$/, /[اوي]$/].map((e) => (e.test(got) && !e.test(want) ? close(want, got.replace(e, "")) : 0)));

export const SAY_PASS = 70;
/** Compares what speech recognition heard with what should have been said: a score out of 100 and which words came through. */
export function sayScore(expected: string, heard: string): { score: number; words: { text: string; ok: boolean }[] } {
  const said = tidy(heard).split(" ").filter(Boolean);
  const words = expected.split(/\s+/).filter((w) => tidy(w)).map((text) => ({ text, want: tidy(text) }));
  let at = 0;
  const marks = words.map(({ text, want }) => {
    let score = 0, hit = -1;
    // Words must come in order, but one may be dropped or two run together.
    for (let i = at; i < Math.min(said.length, at + 3); i++) {
      for (const [s, end] of [[said[i]!, i], [said[i]! + (said[i + 1] ?? ""), i + 1]] as const) { const x = best(want, s); if (x > score) { score = x; hit = end; } }
    }
    if (score >= 0.6) at = hit + 1;
    return { text, score, size: want.length };
  });
  const each = marks.reduce((n, m) => n + m.score * m.size, 0) / Math.max(1, marks.reduce((n, m) => n + m.size, 0));
  const whole = best(words.map((w) => w.want).join(""), said.join(""));
  const score = said.length ? Math.round(100 * Math.max(each, whole)) : 0;
  return { score, words: marks.map((m) => ({ text: m.text, ok: m.score >= 0.65 || score >= 95 })) };
}
