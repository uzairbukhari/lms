// The sounds an English speaker mixes up in Arabic: pairs of words that differ in nothing else, exercises on them, and
// a way to tell from a wrong answer which sound was the trouble.
import { stripHarakat } from "./translit";
import type { Question } from "./types";
import { hash, recordingOf, type Who } from "./voice";

/** A word with the hard sound and its meaning, then its neighbour with the easier one. */
export type Pair = [string, string, string, string];
export type Sound = { id: string; hard: string; easy: string; title: string; tip: string; pairs: Pair[] };

export const SOUNDS: Sound[] = [
  { id: "ha", hard: "ح", easy: "ه", title: "Strong ḥ and soft h", tip: "For {{~ح}}, whisper \"hah\" as if you were fogging up a glass, with the throat narrowed. {{~ه}} is the English h.", pairs: [
    ["فَحْمٌ", "coal", "فَهْمٌ", "understanding"], ["نَحْرٌ", "the upper chest", "نَهْرٌ", "a river"], ["سَاحِرٌ", "a magician", "سَاهِرٌ", "awake at night"], ["حَجَرَ", "he barred", "هَجَرَ", "he abandoned"]] },
  { id: "kha", hard: "خ", easy: "ح", title: "Rough kh and strong ḥ", tip: "{{~خ}} scrapes, like the end of the Scottish \"loch\". {{~ح}} is only breath, with no scrape at all.", pairs: [
    ["خَالٌ", "a mother's brother", "حَالٌ", "a state"], ["خَلْقٌ", "creation", "حَلْقٌ", "a throat"], ["خَفَرَ", "he guarded", "حَفَرَ", "he dug"], ["نَخْلٌ", "palm trees", "نَحْلٌ", "bees"]] },
  { id: "ayn", hard: "ع", easy: "أ", title: "ʿAyn and hamza", tip: "{{~ع}} is a voiced squeeze deep in the throat, and it can be held. The hamza is a clean stop, as in \"uh-oh\".", pairs: [
    ["عَلَمٌ", "a flag", "أَلَمٌ", "a pain"], ["عَمَلٌ", "work", "أَمَلٌ", "hope"], ["سَعَلَ", "he coughed", "سَأَلَ", "he asked"], ["عَلِيمٌ", "all-knowing", "أَلِيمٌ", "painful"]] },
  { id: "ghayn", hard: "غ", easy: "خ", title: "Gargled gh and rough kh", tip: "Both are made in the same place. {{~غ}} uses the voice, like a light gargle, and {{~خ}} does not.", pairs: [
    ["غَابَ", "he was absent", "خَابَ", "he failed"], ["غَالٍ", "expensive", "خَالٍ", "empty"], ["غَيْرٌ", "other than", "خَيْرٌ", "good"], ["غِلٌّ", "malice", "خِلٌّ", "a close friend"]] },
  { id: "qaf", hard: "ق", easy: "ك", title: "Deep q and ordinary k", tip: "For {{~ق}} the very back of the tongue touches, further down than for any English k, and the vowel after it darkens.", pairs: [
    ["قَلْبٌ", "a heart", "كَلْبٌ", "a dog"], ["رَقِيقٌ", "thin, delicate", "رَكِيكٌ", "feeble, badly put"], ["قُلْ", "say!", "كُلْ", "eat!"], ["شَقَّ", "he split", "شَكَّ", "he doubted"]] },
  { id: "sad", hard: "ص", easy: "س", title: "Heavy ṣ and light s", tip: "Lower the middle of the tongue and raise its back. Listen to the vowel: beside {{~ص}} it sounds dark, beside {{~س}} it sounds bright.", pairs: [
    ["صَيْفٌ", "summer", "سَيْفٌ", "a sword"], ["حَصَدَ", "he harvested", "حَسَدَ", "he envied"], ["مَصِيرٌ", "a destiny", "مَسِيرٌ", "a march"], ["صُورَةٌ", "a picture", "سُورَةٌ", "a sura"]] },
  { id: "dad", hard: "ض", easy: "د", title: "Heavy ḍ and light d", tip: "The sides of the tongue press the upper teeth for {{~ض}}, and the vowels around it darken.", pairs: [
    ["ضَرْبٌ", "hitting", "دَرْبٌ", "a path"], ["ضَلَّ", "he went astray", "دَلَّ", "he showed the way"], ["بَعْضُ", "some of", "بَعْدُ", "yet, later"], ["حَضَّ", "he urged", "حَدَّ", "he limited"]] },
  { id: "ta", hard: "ط", easy: "ت", title: "Heavy ṭ and light t", tip: "{{~ط}} has no puff of air and a dark vowel after it. {{~ت}} is light, with the tip of the tongue at the teeth.", pairs: [
    ["طِينٌ", "clay", "تِينٌ", "figs"], ["طَابَ", "it was pleasant", "تَابَ", "he repented"], ["أَمْطَارٌ", "rains", "أَمْتَارٌ", "metres"], ["طَلَى", "he painted", "تَلَا", "he recited"]] },
  { id: "zah", hard: "ظ", easy: "ذ", title: "Heavy ẓ and light dh", tip: "Both put the tongue between the teeth, as in \"this\". For {{~ظ}} the back of the tongue rises as well.", pairs: [
    ["ظَلَّ", "he remained", "ذَلَّ", "he was humbled"], ["نَظِيرٌ", "a counterpart", "نَذِيرٌ", "a warner"], ["نَظَرَ", "he looked", "نَذَرَ", "he made a vow"], ["مَنْظُورٌ", "seen", "مَنْذُورٌ", "vowed"]] },
  { id: "tha", hard: "ث", easy: "س", title: "th as in think, and s", tip: "For {{~ث}} the tip of the tongue shows between the teeth, as in \"think\".", pairs: [
    ["ثَارَ", "he rose up", "سَارَ", "he walked"], ["إِثْمٌ", "a sin", "اِسْمٌ", "a name"], ["ثَمِينٌ", "precious", "سَمِينٌ", "fat"], ["حَارِثٌ", "a ploughman", "حَارِسٌ", "a guard"]] },
  { id: "long", hard: "ـَا", easy: "ـَ", title: "Long and short vowels", tip: "A long vowel lasts about twice as long as a short one, and the length changes the word. Tap the beats with a finger.", pairs: [
    ["كَاتَبَ", "he wrote letters to", "كَتَبَ", "he wrote"], ["مَطَارٌ", "an airport", "مَطَرٌ", "rain"], ["جَمَالٌ", "beauty", "جَمَلٌ", "a camel"], ["عَالَمٌ", "a world", "عَلَمٌ", "a flag"]] },
  { id: "double", hard: "ـّ", easy: "ـَ", title: "Doubled consonants", tip: "With a shadda, close on the consonant, wait for a beat, and only then release it.", pairs: [
    ["دَرَّسَ", "he taught", "دَرَسَ", "he studied"], ["حَمَّامٌ", "a bathroom", "حَمَامٌ", "pigeons"], ["كَسَّرَ", "he smashed", "كَسَرَ", "he broke"], ["ذَكَّرَ", "he reminded", "ذَكَرَ", "he mentioned"]] },
];
export const soundById = (id: string) => SOUNDS.find((s) => s.id === id);

/** The exercises for one sound: which of the two is it, in two voices, then say both. */
export function soundDrills(s: Sound): Question[] {
  const out: Question[] = [];
  for (const p of s.pairs) {
    const words = [[p[0], p[1]], [p[2], p[3]]] as const;
    for (const [i, [ar, meaning]] of words.entries()) {
      for (const who of ["m", "f"] as Who[]) {
        const audio = recordingOf(ar, who);
        if (audio) out.push({ id: `e${i}${who}-${hash(ar)}`, type: "single", skill: "listening", prompt: "Which word do you hear?", audio, options: words.map(([w], k) => ({ text: `{{${w}}}`, correct: k === i })), item: { ar, who }, explanation: meaning });
      }
      out.push({ id: `es${i}-${hash(ar)}`, type: "speak", skill: "speaking", prompt: "Say it aloud.", item: { ar, who: "m" }, explanation: meaning });
    }
  }
  return out;
}

const bare = (s: string) => stripHarakat(s).replace(/[إآٱ]/g, "أ").replace(/[^\u0621-\u064A]/g, "");
const LETTER: Record<string, string> = Object.fromEntries(SOUNDS.filter((s) => s.id !== "long" && s.id !== "double").flatMap((s) => [[s.hard + s.easy, s.id], [s.easy + s.hard, s.id]]));
LETTER["عا"] = LETTER["اع"] = LETTER["عء"] = LETTER["ءع"] = "ayn";
LETTER["ظز"] = LETTER["ظض"] = LETTER["ضظ"] = "zah";
const WEAK = /[اوي]/;

/** The sounds that `got` has wrong where `want` was meant. Words with nothing in common say nothing about sounds. */
export function mixedUp(want: string, got: string): string[] {
  const a = bare(want), b = bare(got);
  if (!a || !b) return [];
  if (a === b) return /\u0651/.test(want) !== /\u0651/.test(got) ? ["double"] : [];
  const D = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)));
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    D[i]![j] = Math.min(D[i - 1]![j]! + 1, D[i]![j - 1]! + 1, D[i - 1]![j - 1]! + (a[i - 1] === b[j - 1] ? 0 : LETTER[a[i - 1]! + b[j - 1]!] ? 0.6 : 1));
  if (D[a.length]![b.length]! > Math.max(1, a.length * 0.5)) return [];
  const out = new Set<string>();
  for (let i = a.length, j = b.length; i > 0 || j > 0; ) {
    const x = a[i - 1], y = b[j - 1];
    const cost = i && j ? (x === y ? 0 : LETTER[x! + y!] ? 0.6 : 1) : Infinity;
    if (i && j && Math.abs(D[i]![j]! - (D[i - 1]![j - 1]! + cost)) < 1e-9) { if (x !== y && LETTER[x! + y!]) out.add(LETTER[x! + y!]!); i--; j--; }
    // A vowel letter missing or added inside the word is a mistake of length.
    else if (i && Math.abs(D[i]![j]! - (D[i - 1]![j]! + 1)) < 1e-9) { if (WEAK.test(x!) && i > 1) out.add("long"); i--; }
    else { if (WEAK.test(y!) && j > 1) out.add("long"); j--; }
  }
  return [...out];
}

/** The hard sounds that a text contains. */
export function soundsIn(ar: string): string[] {
  const t = stripHarakat(ar);
  return SOUNDS.filter((s) => (s.id === "double" ? /\u0651/.test(ar.replace(/\bال[\u0621-\u064A]\u0651/g, "")) : s.id === "long" ? /[\u0621-\u064A][اوي][\u0621-\u064A]/.test(t) : t.includes(s.hard))).map((s) => s.id);
}
