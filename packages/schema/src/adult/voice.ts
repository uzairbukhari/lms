import index from "./audio.json";

/** Three recorded voices: a man, a woman, and a second man for conversations between men. */
export type Who = "m" | "f" | "n";

/** A short stable hash (53 bits, base 36): names a recording or an exercise by its text, so an edit makes a new one. */
export function hash(s: string): string {
  let a = 0xdeadbeef, b = 0x41c6ce57;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    a = Math.imul(a ^ c, 2654435761);
    b = Math.imul(b ^ c, 1597334677);
  }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
}

/** The name of a recording. Outside conversations the man and the woman share the material evenly. */
export function audioKey(ar: string, who?: Who): string {
  const text = ar.normalize("NFC").trim();
  const voice = who ?? (parseInt(hash(text).slice(-2), 36) % 2 ? "f" : "m");
  return voice + hash(`${voice}:${text}`);
}

const recorded = new Set<string>(index as string[]);
/** The key of the recording of this text, or undefined when there is none. */
export const recordingOf = (ar: string, who?: Who): string | undefined => {
  const key = audioKey(ar, who);
  return recorded.has(key) ? key : undefined;
};
