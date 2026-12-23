/** A slide shows the point of a paragraph; the rest is one tap away. Long paragraphs keep their opening sentences. */
export const LIMIT = 28;
const count = (s: string) => s.split(/\s+/).filter(Boolean).length;

/** Splits at sentence ends, but never inside {{Arabic}}, **bold**, *italics*, `code`, quotation marks or brackets. */
export function sentences(text: string): string[] {
  const out: string[] = [];
  let start = 0;
  for (const m of text.matchAll(/[.?!:](?:\*{1,2}|["”'’)])*\s+(?=["“'(*{`]*[\p{Lu}\u0621-\u064A{])/gu)) {
    const end = m.index + m[0].length, part = text.slice(start, end);
    const open = (re: RegExp) => (part.match(re) ?? []).length;
    if (open(/\{\{/g) !== open(/\}\}/g) || open(/\*\*/g) % 2 || (part.replace(/\*\*/g, "").match(/\*/g) ?? []).length % 2 || open(/`/g) % 2 || open(/"/g) % 2 || open(/\(/g) !== open(/\)/g) || open(/“/g) !== open(/”/g)) continue;
    if (/\b(e\.g|i\.e|etc|Mr|Mrs|Ms|Dr|vs|cf|lit|pl|sg)\.\s+$/.test(part) || m[0][0] === ":") continue;
    out.push(part.trim());
    start = end;
  }
  out.push(text.slice(start).trim());
  return out.filter(Boolean);
}

/** The part to show, and whether something was left out. A closing line that leads into an example is always kept. */
export function condense(text: string, limit = LIMIT): { short: string; more: boolean } {
  const all = sentences(text);
  if (count(text) <= limit + 6 || all.length < 2) return { short: text, more: false };
  const lead = /:\**\s*$/.test(text) ? all.at(-1)! : "";
  const body = lead ? all.slice(0, -1) : all;
  const kept: string[] = [];
  let n = count(lead);
  for (const s of body) { if (kept.length && n + count(s) > limit) break; if (lead && n + count(s) > limit + 8) break; kept.push(s); n += count(s); }
  const more = kept.length < body.length;
  return { short: [...kept, lead].filter(Boolean).join(" "), more };
}
