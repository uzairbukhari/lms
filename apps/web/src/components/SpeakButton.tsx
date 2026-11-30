import { useRef, useState } from "react";
import { ApiError } from "../api";

/** Tap, say the answer, tap again. The words come back as text she can check and change before submitting. */
export function SpeakButton({ onText }: { onText: (text: string) => void }) {
  const [state, setState] = useState<"idle" | "listening" | "working">("idle");
  const [note, setNote] = useState("");
  const rec = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);
  if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") return null;

  const stop = () => rec.current?.stop();
  const start = async () => {
    setNote("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const r = new MediaRecorder(stream);
      chunks.current = [];
      r.ondataavailable = (e) => chunks.current.push(e.data);
      r.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        setState("working");
        try {
          // Whisper wants plain audio samples, so decode the recording and send 16 kHz 16-bit mono.
          const ctx = new AudioContext({ sampleRate: 16000 });
          const buf = await ctx.decodeAudioData(await new Blob(chunks.current).arrayBuffer());
          void ctx.close();
          const samples = buf.getChannelData(0);
          const wav = new Uint8Array(44 + samples.length * 2);
          const v = new DataView(wav.buffer);
          const str = (o: number, t: string) => [...t].forEach((ch, i) => v.setUint8(o + i, ch.charCodeAt(0)));
          str(0, "RIFF"); v.setUint32(4, 36 + samples.length * 2, true); str(8, "WAVEfmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
          v.setUint32(24, 16000, true); v.setUint32(28, 32000, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); str(36, "data"); v.setUint32(40, samples.length * 2, true);
          samples.forEach((s, i) => v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, s)) * 0x7fff, true));
          const res = await fetch("/api/ai/listen", { method: "POST", body: wav, credentials: "same-origin", headers: { "Content-Type": "application/octet-stream" } });
          const data = (await res.json().catch(() => ({}))) as { text?: string; message?: string };
          if (!res.ok || !data.text) throw new ApiError(res.status, "listen", data.message ?? "I could not listen just now. Type your answer instead.", data);
          onText(data.text);
        } catch (e) {
          setNote(e instanceof Error ? e.message : "I could not listen just now.");
        }
        setState("idle");
      };
      rec.current = r;
      r.start();
      setState("listening");
      setTimeout(() => { if (r.state === "recording") r.stop(); }, 20000);
    } catch {
      setNote("I need the microphone to listen. You can type your answer instead.");
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button type="button" className="btn !min-h-14 !px-5 text-xl" disabled={state === "working"} onClick={state === "listening" ? stop : start} aria-pressed={state === "listening"}>
        {state === "listening" ? "⏹ Done speaking" : state === "working" ? "Listening…" : "🎤 Say it"}
      </button>
      {note && <span role="status" className="text-muted">{note}</span>}
    </div>
  );
}
