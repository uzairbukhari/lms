/** Reads Arabic aloud with a voice installed on the device. No voice, no button: nothing is sent anywhere by this code. */
let voice: SpeechSynthesisVoice | null = null;
const listeners = new Set<() => void>();

function pick() {
  const all = window.speechSynthesis?.getVoices() ?? [];
  voice = all.find((v) => /^ar/i.test(v.lang) && v.localService) ?? all.find((v) => /^ar/i.test(v.lang)) ?? null;
  listeners.forEach((f) => f());
}
if (typeof window !== "undefined" && "speechSynthesis" in window) {
  pick();
  window.speechSynthesis.addEventListener?.("voiceschanged", pick);
}

export const canSpeak = () => voice !== null;
export function onVoices(f: () => void) { listeners.add(f); return () => { listeners.delete(f); }; }

export function speak(text: string, rate = 0.8) {
  if (!voice) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.voice = voice;
  u.lang = voice.lang;
  u.rate = rate;
  window.speechSynthesis.speak(u);
}
