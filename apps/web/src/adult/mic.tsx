import { useEffect, useRef, useState } from "react";
import { ApiError } from "../api";
import { stop, url } from "./audio";
import { canRecord, record, type Recording } from "./recorder";
import { Icon } from "./ui";

/** What the recogniser made of a recording, or why it could not. */
export type Heard = { correct: boolean; score: number; heard: string; words: { text: string; ok: boolean }[]; reply?: number };

/** Sends a recording to be checked. Throws "off" when the machine cannot listen and the learner should judge. */
export async function checkSpeech<T = Heard>(path: string, wav: Uint8Array<ArrayBuffer>): Promise<T> {
  const res = await fetch(path, { method: "POST", body: wav, credentials: "same-origin", headers: { "Content-Type": "application/octet-stream" } });
  const data = (await res.json().catch(() => ({}))) as T & { error?: string; message?: string };
  if (!res.ok) throw new ApiError(res.status, data.error ?? "failed", data.message ?? "That could not be checked. Try again.");
  return data;
}

export type MicState = "idle" | "on" | "working" | "self";
/** One microphone: tap to start, tap to stop, then `send` receives the recording. */
export function useMic(send: (wav: Uint8Array<ArrayBuffer>, mine: string) => Promise<void>, max = 12) {
  const [state, setState] = useState<MicState>(() => (canRecord() ? "idle" : "self"));
  const [note, setNote] = useState("");
  const [mine, setMine] = useState("");
  const [level, setLevel] = useState(0);
  const rec = useRef<Recording | null>(null);
  const gone = useRef(false);
  const urls = useRef<string[]>([]);
  useEffect(() => { gone.current = false; const made = urls.current; return () => { gone.current = true; rec.current?.stop(); made.forEach((u) => URL.revokeObjectURL(u)); }; }, []);
  useEffect(() => {
    if (state !== "on") return;
    const t = setInterval(() => setLevel(rec.current?.level() ?? 0), 60);
    return () => clearInterval(t);
  }, [state]);

  async function toggle(during?: () => void) {
    if (state === "on") { rec.current?.stop(); return; }
    if (state === "working" || !canRecord()) return;
    stop(); setNote("");
    try { rec.current = await record(max); } catch { setNote("The microphone is blocked. Allow it in the browser's address bar, or listen, say it aloud and mark yourself."); setState("self"); return; }
    if (gone.current) { rec.current.stop(); return; }
    setState("on");
    during?.();
    try {
      const wav = await rec.current.done;
      if (gone.current) return;
      const at = URL.createObjectURL(new Blob([wav], { type: "audio/wav" }));
      urls.current.push(at);
      setMine(at); setState("working");
      await send(wav, at);
      if (!gone.current) setState("idle");
    } catch (e) {
      if (gone.current) return;
      setNote(e instanceof ApiError ? e.message : "The recording could not be read. Try again.");
      setState(e instanceof ApiError && e.code === "listen_off" ? "self" : "idle");
    }
  }
  return { state, note, mine, level, toggle, clear: () => { setMine(""); setNote(""); } };
}
export type Mic = ReturnType<typeof useMic>;

export function MicButton({ mic, onPress }: { mic: Mic; onPress?: () => void }) {
  if (!canRecord()) return null;
  return <button type="button" className={"sx-mic " + mic.state} style={{ "--level": mic.level } as React.CSSProperties} disabled={mic.state === "working"} aria-label={mic.state === "on" ? "Stop recording" : "Record"} onClick={onPress ?? (() => void mic.toggle())}><Icon name={mic.state === "on" ? "stop" : "speaking"} size={30} /></button>;
}

const BARS = 56;
async function shape(src: string): Promise<number[]> {
  const ctx = new OfflineAudioContext(1, 1, 16000);
  const data = (await ctx.decodeAudioData(await (await fetch(src)).arrayBuffer())).getChannelData(0);
  const loud = (a: number, b: number) => { let n = 0; for (let i = a; i < b; i++) n += data[i]! * data[i]!; return Math.sqrt(n / Math.max(1, b - a)); };
  // Leave out the silence before and after, so that the two begin together.
  const win = 320, all = Array.from({ length: Math.floor(data.length / win) }, (_, i) => loud(i * win, (i + 1) * win));
  const top = Math.max(...all, 0.001), from = all.findIndex((x) => x > top * 0.08), to = all.length - [...all].reverse().findIndex((x) => x > top * 0.08);
  const cut = all.slice(Math.max(0, from), to);
  return Array.from({ length: BARS }, (_, i) => { const a = Math.floor((i * cut.length) / BARS), b = Math.max(a + 1, Math.floor(((i + 1) * cut.length) / BARS)); return Math.max(...cut.slice(a, b), 0) / top; });
}
/** The recording and the learner's own voice drawn one above the other: the rhythm shows where a vowel was cut short. */
export function Waves({ model, mine }: { model?: string; mine: string }) {
  const [waves, setWaves] = useState<number[][]>([]);
  useEffect(() => {
    let live = true;
    Promise.all([model ? url(model) : "", mine].filter(Boolean).map(shape)).then((w) => { if (live) setWaves(w); }).catch(() => undefined);
    return () => { live = false; };
  }, [model, mine]);
  if (!waves.length) return null;
  return (
    <div className="sx-waves" role="img" aria-label="The shape of the recording above your own">
      {waves.map((w, i) => <div key={i} className={i === waves.length - 1 ? "mine" : ""}><small>{i === waves.length - 1 ? "You" : "Model"}</small><svg viewBox={`0 0 ${BARS * 4} 28`} preserveAspectRatio="none" aria-hidden="true">{w.map((h, k) => <rect key={k} x={k * 4} width={2.6} rx={1.3} y={14 - Math.max(1, h * 13)} height={Math.max(2, h * 26)} />)}</svg></div>)}
    </div>
  );
}
