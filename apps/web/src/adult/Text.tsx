import { Fragment, useSyncExternalStore, type ReactNode } from "react";
import { stripHarakat, transliterate, type Who } from "@lms/schema/adult";
import { useSession } from "./context";
import { canHear, keyOf, nowPlaying, onPlaying, say, stop } from "./audio";
import { onVoices } from "./speech";

const RUN = /[\u0621-\u0671\u0640][\u0621-\u0671\u0640\s،؟؛!.…0-9٠-٩«»:-]*[\u0621-\u0671\u0640؟!]|[\u0621-\u0671\u0640]/g;
export const hasArabic = (s: string) => /[\u0621-\u0671]/.test(s);

/** Splits a word into letters with their marks and says which belong to the root, in order, skipping the article. */
export function rootLetters(word: string, root: string): { text: string; root: boolean }[] {
  const letters: string[] = [];
  for (const ch of word) {
    if (/[\u064B-\u065F\u0670\u0640]/.test(ch) && letters.length) letters[letters.length - 1] += ch;
    else letters.push(ch);
  }
  const plain = (s: string) => stripHarakat(s).replace(/[أإآؤئء]/g, "ء");
  const want = root.split(/\s+/).map(plain);
  const start = /^(ال)/.test(stripHarakat(word)) ? 2 : 0;
  // Match from the end so that prefixes such as mīm or tāʾ are not mistaken for a root letter.
  const hit = new Set<number>();
  let w = want.length - 1;
  for (let i = letters.length - 1; i >= start && w >= 0; i--) if (plain(letters[i]!) === want[w]) { hit.add(i); w--; }
  return letters.map((text, i) => ({ text, root: hit.has(i) }));
}

/** Arabic script. Vowel marks follow the reader's setting; `keep` always shows them (for lessons about the marks). */
export function Ar({ children, size, root, keep, block, speakable }: { children: string; size?: "lg" | "xl"; root?: string; keep?: boolean; block?: boolean; speakable?: boolean }) {
  const { user } = useSession();
  const text = user.settings.harakat || keep ? children : stripHarakat(children);
  const cls = "sx-ar" + (size ? ` ${size}` : "") + (block ? " block" : "");
  const inner: ReactNode = root && !/\s/.test(text.trim())
    ? rootLetters(text, root).map((l, i) => (l.root ? <span key={i} className="sx-root-letter">{l.text}</span> : <Fragment key={i}>{l.text}</Fragment>))
    : text;
  return (
    <>
      <span lang="ar" dir="rtl" className={cls}>{inner}</span>
      {speakable && <Speak text={children} />}
    </>
  );
}

export function Speak({ text, who }: { text: string; who?: Who }) {
  const ok = useSyncExternalStore(onVoices, () => canHear(text, who), () => false);
  const on = useSyncExternalStore(onPlaying, nowPlaying, () => "") === keyOf(text, who);
  if (!ok) return null;
  return (
    <button type="button" className={"sx-speak" + (on ? " on" : "")} aria-label={on ? "Stop" : "Listen"} title="Listen" onClick={(e) => { e.stopPropagation(); if (on) stop(); else void say(text, who); }}>
      <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 6h2.5L9 3v10L5.5 10H3zM11 5.5a3.5 3.5 0 0 1 0 5M12.7 3.8a6 6 0 0 1 0 8.4" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" strokeLinecap="round" /></svg>
    </button>
  );
}

export function Tr({ children }: { children?: string }) {
  const { user } = useSession();
  return children && user.settings.translit ? <span className="sx-tr" dir="ltr">{children}</span> : null;
}

/** Letters written one after another, such as a root. They are one piece of Arabic, or they would stand in English order and read backwards. */
const LETTERS = /^\{\{~?[\u0621-\u064A][\u064B-\u0652]*\}\}(?: \{\{~?[\u0621-\u064A][\u064B-\u0652]*\}\})+$/;
const TOKEN = /(\{\{~?[\u0621-\u064A][\u064B-\u0652]*\}\}(?: \{\{~?[\u0621-\u064A][\u064B-\u0652]*\}\})+|\{\{[^}]*\}\}|\*\*[^*]+\*\*|`[^`]+`|\*(?!\s)(?:[^*]|\*\*[^*]+\*\*)+\*|\[[^\]]+\]\([^)\s]+\))/g;

/** Inline text: bold, italic, code, links and Arabic. With `tr`, {{...}} is followed by its transliteration. */
export function Rich({ text, tr = false }: { text: string; tr?: boolean }): ReactNode {
  const { user } = useSession();
  return text.split(TOKEN).map((part, i) => {
    if (!part) return null;
    if (LETTERS.test(part)) return <Ar key={i}>{part.replace(/[{}~]/g, "")}</Ar>;
    if (part.startsWith("{{")) {
      const raw = part.slice(2, -2).trim();
      const plain = raw.startsWith("~");
      const ar = plain ? raw.slice(1) : raw;
      return (
        <Fragment key={i}>
          <Ar>{ar}</Ar>
          {tr && !plain && user.settings.translit && ar.replace(/[\u064B-\u0670\u0640\s]/g, "").length > 1 && <> <span className="sx-tr" dir="ltr">{transliterate(ar)}</span></>}
        </Fragment>
      );
    }
    if (/^\*\*[^*]+\*\*$/.test(part)) return <strong key={i}><Rich text={part.slice(2, -2)} tr={tr} /></strong>;
    if (part.startsWith("`") && part.length > 1) return <code key={i}>{part.slice(1, -1)}</code>;
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) return <em key={i}><Rich text={part.slice(1, -1)} tr={tr} /></em>;
    const link = /^\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)$/.exec(part);
    if (link) return <a key={i} href={link[2]} target="_blank" rel="noreferrer">{link[1]}</a>;
    return <Fragment key={i}>{arabicRuns(part)}</Fragment>;
  });
}

function arabicRuns(s: string): ReactNode {
  if (!hasArabic(s)) return s;
  const out: ReactNode[] = [];
  let at = 0;
  for (const m of s.matchAll(RUN)) {
    // "~word" is a word printed without vowels on purpose: drop the marker.
    const before = s.slice(at, m.index).replace(/~$/, "");
    if (before) out.push(before);
    out.push(<Ar key={m.index}>{m[0]}</Ar>);
    at = m.index + m[0].length;
  }
  out.push(s.slice(at));
  return out;
}
