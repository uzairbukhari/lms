// Deterministic transliteration of fully vowelled Arabic, and the check that a text really is fully vowelled.
// Authors never type transliteration: it is always derived from the script, so the two cannot disagree.

const FATHA = "\u064E", DAMMA = "\u064F", KASRA = "\u0650", SUKUN = "\u0652", SHADDA = "\u0651";
const FATHATAN = "\u064B", DAMMATAN = "\u064C", KASRATAN = "\u064D", DAGGER = "\u0670", MADDA_ABOVE = "\u0653";

const CONSONANTS: Record<string, string> = {
  "ء": "ʾ", "أ": "ʾ", "إ": "ʾ", "ؤ": "ʾ", "ئ": "ʾ", "ب": "b", "ت": "t", "ث": "th", "ج": "j", "ح": "ḥ", "خ": "kh",
  "د": "d", "ذ": "dh", "ر": "r", "ز": "z", "س": "s", "ش": "sh", "ص": "ṣ", "ض": "ḍ", "ط": "ṭ", "ظ": "ẓ", "ع": "ʿ",
  "غ": "gh", "ف": "f", "ق": "q", "ك": "k", "ل": "l", "م": "m", "ن": "n", "ه": "h", "و": "w", "ي": "y", "ة": "t",
};
const SUN = new Set([..."تثدذرزسشصضطظلن"]);
const MARKS = new RegExp("[\u064B-\u065F\u0670\u0640]", "g");

export const ARABIC_RANGE = /[\u0621-\u064A\u0671]/;

/** The same text with every vowel mark removed (what a newspaper prints). */
export function stripHarakat(text: string): string {
  return text.replace(/[\u064B-\u0652\u0653\u0670]/g, "");
}

type Unit = { c: string; v: string; shadda: boolean };

function units(word: string): Unit[] {
  const out: Unit[] = [];
  for (const ch of word.replace(/\u0640/g, "")) {
    const last = out[out.length - 1];
    if (ch === SHADDA && last) last.shadda = true;
    // An ending written on its own (ـُونَ) starts with a mark: give it an empty carrier.
    else if (!last && ((ch >= FATHATAN && ch <= SUKUN) || ch === DAGGER)) out.push({ c: "", v: ch, shadda: false });
    else if ((ch === DAGGER || ch === MADDA_ABOVE) && last) last.v += DAGGER;
    else if (ch >= FATHATAN && ch <= SUKUN && last) last.v += ch;
    else out.push({ c: ch, v: "", shadda: false });
  }
  return out;
}

const has = (u: Unit | undefined, mark: string) => !!u && u.v.includes(mark);
const bare = (u: Unit | undefined) => !!u && u.v === "" && !u.shadda;

const PREFIXES: Record<string, string> = { "وَ": "wa", "فَ": "fa", "بِ": "bi", "كَ": "ka" };

function wordToLatin(word: string): string {
  if (/^(وَ|بِ|تَ|فَ)?(ا|ٱ)?للّ?[\u064B-\u0670]*ل?[\u064B-\u0670]*ه/.test(word) && stripHarakat(word).replace(/^[وبتف]/, "").match(/^ا?لله$/)) {
    const u = units(word);
    const final = u[u.length - 1]!.v;
    const ending = final.includes(DAMMA) ? "u" : final.includes(FATHA) ? "a" : final.includes(KASRA) ? "i" : "";
    const first = stripHarakat(word)[0]!;
    const pre = first === "و" ? "wa-" : first === "ب" ? "bi-" : first === "ت" ? "ta-" : first === "ف" ? "fa-" : "";
    const body = pre === "bi-" ? "llāh" : pre ? "llāh" : "Allāh";
    return pre + body + ending;
  }
  if (stripHarakat(word) === "لله") return "lillāhi";
  // Written with a silent wāw.
  if (stripHarakat(word) === "أولئك") return "ulāʾika";

  // Attached one-letter words before the article: wa-l-, bi-l-, ka-l-, fa-l-, and li + al = lil-.
  for (const [prefix, latin] of Object.entries(PREFIXES)) {
    if (word.startsWith(prefix + "ال")) return `${latin}-${wordToLatin(word.slice(prefix.length)).replace(/^a/, "")}`;
  }
  for (const [prefix, latin] of [["وَ", "wa-"], ["فَ", "fa-"]] as const) if (word.startsWith(prefix + "لِل")) return latin + wordToLatin(word.slice(prefix.length));
  if (word.startsWith("لِلْ")) return `lil-${body(units(word.slice("لِلْ".length)))}`;
  if (word.startsWith("لِل")) {
    const u = units(word.slice("لِل".length));
    const first = u[0];
    if (first?.shadda && SUN.has(first.c)) { first.shadda = false; return `li${CONSONANTS[first.c]}-${body(u)}`; }
  }

  // The definite article, assimilating to sun letters.
  if (/^(ا|ٱ)\u064E?ل/.test(word)) {
    const u = units(word);
    const lam = u[1]!, next = u[2];
    if (!next && has(lam, SUKUN)) return "al-"; // the article shown on its own
    if (next && next.shadda && SUN.has(next.c) && bare(lam)) {
      next.shadda = false;
      return `a${CONSONANTS[next.c]}-${body(u.slice(2))}`;
    }
    // al + a word that itself begins with hamzat al-wasl: الِاسْمُ, al-ismu.
    if (next?.c === "ا" && bare(next) && has(lam, KASRA)) return `al-i${body(u.slice(3))}`;
    if (next && has(lam, SUKUN)) return `al-${body(u.slice(2))}`;
    // alladhī, allatī: the lām itself is doubled.
    if (lam.shadda) { lam.shadda = false; return `al${body(u.slice(1))}`; }
  }
  return body(units(word));
}

function body(u: Unit[]): string {
  let out = "";
  for (let i = 0; i < u.length; i++) {
    const cur = u[i]!, prev = u[i - 1], next = u[i + 1];
    const last = i === u.length - 1;

    if (cur.c === "آ") { out += i === 0 ? "ā" : "ʾā"; continue; }
    if (cur.c === "ا" || cur.c === "ٱ" || cur.c === "ى") {
      if (i === 0) {
        // Hamzat al-wasl: the vowel is what is written on it.
        out += has(cur, KASRA) ? "i" : has(cur, DAMMA) ? "u" : has(cur, FATHA) ? "a" : "i";
        continue;
      }
      if (has(cur, FATHATAN)) { out += "an"; continue; }
      // Hamzat al-wasl after an attached word is silent: وَاسْمِي, wa-smī.
      if (cur.c !== "ى" && bare(cur) && has(next, SUKUN) && i === 1) { out += "-"; continue; }
      if (has(prev, FATHATAN)) continue;
      if (prev?.c === "و" && last && bare(prev) && has(u[i - 2], DAMMA)) continue; // the silent alif of katabū
      if (prev?.c === "و" && last && has(prev, SUKUN) && has(u[i - 2], FATHA)) continue; // raʾaw
      if (has(prev, FATHA)) { out = out.replace(/a$/, "ā"); continue; }
      out += "ā";
      continue;
    }
    if (cur.c === "و" && !cur.shadda && cur.v === "" && has(prev, DAMMA)) { out = out.replace(/u$/, "ū"); continue; }
    if (cur.c === "ي" && !cur.shadda && cur.v === "" && has(prev, KASRA)) { out = out.replace(/i$/, "ī"); continue; }

    if (cur.c === "ة") {
      const vowel = vowelOf(cur);
      out += vowel ? `t${vowel}` : out.endsWith("ā") ? "h" : "";
      continue;
    }
    let c = CONSONANTS[cur.c];
    if (c === undefined) { out += cur.c + vowelOf(cur); continue; }
    if (c === "ʾ" && i === 0) c = "";
    out += cur.shadda ? c + c : c;
    out += vowelOf(cur);
    if (has(cur, DAGGER)) out = out.replace(/a?$/, "ā");
  }
  return out;
}

function vowelOf(u: Unit): string {
  if (u.v.includes(FATHATAN)) return "an";
  if (u.v.includes(DAMMATAN)) return "un";
  if (u.v.includes(KASRATAN)) return "in";
  if (u.v.includes(FATHA)) return "a";
  if (u.v.includes(DAMMA)) return "u";
  if (u.v.includes(KASRA)) return "i";
  return "";
}

const PUNCT: Record<string, string> = { "،": ",", "؟": "?", "؛": ";", "۔": "." };

/** Latin transliteration of vowelled Arabic, word by word. */
export function transliterate(text: string): string {
  return text
    .split(/(\s+|[^\u0621-\u0670\u0640]+)/)
    .map((part) => (ARABIC_RANGE.test(part) ? wordToLatin(part.normalize("NFC")) : part.replace(/[،؟؛۔]/g, (p) => PUNCT[p]!)))
    .join("")
    .trim();
}

/**
 * Words that are missing a vowel mark. Long-vowel letters, the article's assimilated lām, a final tāʾ marbūṭa
 * and single letters shown on their own (in alphabet tables) need none.
 */
export function unvowelledWords(text: string): string[] {
  const bad: string[] = [];
  for (const word of text.match(/[\u0621-\u0671\u0640]+/g) ?? []) {
    const u = units(word);
    const letters = u.filter((x) => ARABIC_RANGE.test(x.c));
    if (letters.length <= 1) continue;
    if (/^[وفبتك]?\u064E?\u0650?(ا|ٱ)?لل/.test(stripHarakat(word)) && stripHarakat(word).includes("لله")) continue;
    const ok = u.every((x, i) => {
      if (x.v !== "" || x.shadda || !ARABIC_RANGE.test(x.c)) return true;
      const prev = u[i - 1], next = u[i + 1];
      if ("اىآٱ".includes(x.c)) return true;
      if (x.c === "ة" && !next) return true;
      if (x.c === "و" && has(prev, DAMMA)) return true;
      if (x.c === "ي" && has(prev, KASRA)) return true;
      // fatḥa written on the letter before alif/yāʾ/wāw diphthongs still needs sukūn, so only the article remains.
      if (x.c === "ل" && (prev?.c === "ا" || prev?.c === "ل") && next?.shadda && SUN.has(next.c)) return true;
      // A silent alif carrier before fathatan, and the letter carrying fathatan written on the alif.
      if (next?.c === "ا" && has(next, FATHATAN)) return true;
      return false;
    });
    if (!ok) bad.push(word);
  }
  return bad;
}

export const hasHarakat = (text: string) => MARKS.test(text) && (MARKS.lastIndex = 0, true);
