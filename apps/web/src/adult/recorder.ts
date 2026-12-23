/** Records from the microphone and gives back 16 kHz mono WAV, which speech recognition reads on every browser. */
export type Recording = { stop: () => void; level: () => number; done: Promise<Uint8Array<ArrayBuffer>> };
export const canRecord = () => typeof navigator !== "undefined" && !!navigator.mediaDevices?.getUserMedia && typeof MediaRecorder !== "undefined";

export async function record(maxSeconds: number): Promise<Recording> {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
  const live = new AudioContext();
  const meter = live.createAnalyser();
  meter.fftSize = 512;
  live.createMediaStreamSource(stream).connect(meter);
  const wave = new Float32Array(meter.fftSize);
  const level = () => { meter.getFloatTimeDomainData(wave); return Math.min(1, Math.sqrt(wave.reduce((n, x) => n + x * x, 0) / wave.length) * 6); };

  const rec = new MediaRecorder(stream);
  const chunks: Blob[] = [];
  rec.ondataavailable = (e) => chunks.push(e.data);
  const done = new Promise<Uint8Array<ArrayBuffer>>((ok, bad) => {
    rec.onstop = () => {
      stream.getTracks().forEach((t) => t.stop());
      void live.close();
      const ctx = new AudioContext({ sampleRate: 16000 });
      new Blob(chunks).arrayBuffer().then((b) => ctx.decodeAudioData(b)).then((b) => ok(wav(b.getChannelData(0)))).catch(bad).finally(() => void ctx.close());
    };
  });
  rec.start();
  const limit = setTimeout(() => stop(), maxSeconds * 1000);
  const stop = () => { clearTimeout(limit); if (rec.state === "recording") rec.stop(); };
  return { stop, level, done };
}

function wav(samples: Float32Array): Uint8Array<ArrayBuffer> {
  const out = new Uint8Array(44 + samples.length * 2);
  const v = new DataView(out.buffer);
  const str = (o: number, t: string) => [...t].forEach((ch, i) => v.setUint8(o + i, ch.charCodeAt(0)));
  str(0, "RIFF"); v.setUint32(4, 36 + samples.length * 2, true); str(8, "WAVEfmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, 16000, true); v.setUint32(28, 32000, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); str(36, "data"); v.setUint32(40, samples.length * 2, true);
  samples.forEach((s, i) => v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, s)) * 0x7fff, true));
  return out;
}
