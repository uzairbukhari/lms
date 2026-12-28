import { audioKey, recordingOf, type Who } from "@lms/schema/adult";
import { canSpeak, speak } from "./speech";

/** Plays the course recordings, one at a time. Text without a recording is read by a voice on the device, if it has one. */
let player: HTMLAudioElement | null = null;
let playing = "";
const listeners = new Set<() => void>();
const set = (k: string) => { playing = k; listeners.forEach((f) => f()); };

export const onPlaying = (f: () => void) => { listeners.add(f); return () => { listeners.delete(f); }; };
export const nowPlaying = () => playing;
export const url = (key: string) => `/adult-audio/${key}.mp3`;
export const canHear = (ar: string, who?: Who) => !!recordingOf(ar, who) || canSpeak();
export const keyOf = audioKey;

export function stop() {
  player?.pause();
  window.speechSynthesis?.cancel();
  set("");
}

/** Resolves true when the sound has ended, false if it was stopped, replaced or could not start. */
export function play(key: string, rate: number | boolean = 1): Promise<boolean> {
  stop();
  const a = (player ??= new Audio());
  a.src = url(key);
  a.preservesPitch = true;
  a.playbackRate = rate === true ? 0.7 : Number(rate) || 1;
  set(key);
  return new Promise((done) => {
    const end = (ok: boolean) => { a.onended = a.onerror = a.onpause = null; if (playing === key) set(""); done(ok); };
    a.onended = () => end(true);
    a.onerror = () => end(false);
    a.onpause = () => { if (!a.ended) end(false); };
    // Browsers refuse sound before the first tap on the page. The play button is there for that.
    a.play().catch(() => end(false));
  });
}

export async function say(ar: string, who?: Who, rate: number | boolean = 1): Promise<boolean> {
  const key = recordingOf(ar, who);
  if (key) return play(key, rate);
  stop();
  speak(ar, rate === true ? 0.55 : 0.8 * (Number(rate) || 1));
  return true;
}
