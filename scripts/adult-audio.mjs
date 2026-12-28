#!/usr/bin/env node
// Records the Arabic of the adult course with ElevenLabs. Only what has no recording yet is made, so it can be stopped
// and run again, and an edited sentence is simply recorded anew. Texts marked `scripture: yes` are never voiced.
//
//   node scripts/adult-audio.mjs             lists what is missing and roughly what it costs; spends nothing
//   node scripts/adult-audio.mjs --record    records it (ELEVENLABS_API_KEY, and ffmpeg on the machine)
//   node scripts/adult-audio.mjs --record --limit 50
//
// Listen to new recordings before committing them: a synthetic voice can misread a vowel.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { buildSync } from "esbuild";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "apps/web/public/adult-audio");
const indexFile = path.join(root, "packages/schema/src/adult/audio.json");
const VOICES = { m: "G1HOkzin3NMwRHSq60UI", f: "qi4PkV9c01kb869Vh7Su", n: "IES4nrmZdUBHByLBde0P" };
const MODEL = "eleven_multilingual_v2";
const args = process.argv.slice(2);
const limit = args.includes("--limit") ? Number(args[args.indexOf("--limit") + 1]) : Infinity;

const tmp = mkdtempSync(path.join(tmpdir(), "adult-audio-"));
process.on("exit", () => rmSync(tmp, { recursive: true, force: true }));
buildSync({ entryPoints: [path.join(root, "packages/schema/src/adult/index.ts")], bundle: true, platform: "node", format: "esm", outfile: path.join(tmp, "schema.mjs"), logLevel: "error" });
const { SOUNDS, audioKey, letterCalled, parseCourse } = await import(pathToFileURL(path.join(tmp, "schema.mjs")).href);

const dir = path.join(root, "content/adult/arabic");
const files = Object.fromEntries(readdirSync(dir).filter((f) => f.endsWith(".md")).map((f) => [f.slice(0, -3), readFileSync(path.join(dir, f), "utf8")]));
const { course } = parseCourse(JSON.parse(readFileSync(path.join(dir, "course.json"), "utf8")), files);

/** Everything a Listen button can stand beside, once for each voice. */
const wanted = new Map();
const add = (a) => { if (a?.tr && !a.silent) wanted.set(audioKey(a.ar, a.who), a.ar); };
const walk = (blocks) => {
  for (const b of blocks) {
    for (const x of b.items ?? []) { add(x?.arabic); if (b.type === "letters") add({ ar: letterCalled(x.name.ar), tr: x.name.tr }); }
    for (const r of b.rows ?? []) add(r?.arabic);
    if (b.type === "breakdown") { add(b.arabic); for (const w of b.words) add(w.arabic); }
    if (b.blocks) walk(b.blocks);
  }
};
for (const l of Object.values(course.lessons)) walk(l.blocks);
const talks = Object.values(course.talks);
for (const t of talks) { t.lines.forEach((l) => add(l.arabic)); t.turns.forEach((x) => add(x.line.arabic)); }
// Ear training needs both voices: a sound is learned from more than one speaker.
for (const s of SOUNDS) for (const p of s.pairs) for (const ar of [p[0], p[2]]) for (const who of ["m", "f"]) add({ ar, tr: "x", who });
for (const t of talks) for (const x of t.turns) x.replies.forEach((r) => add(r.arabic));

const have = new Set(JSON.parse(readFileSync(indexFile, "utf8")));
const missing = [...wanted].filter(([key]) => !have.has(key));
const unused = [...have].filter((key) => !wanted.has(key));
console.log(`${wanted.size} recordings wanted, ${wanted.size - missing.length} made, ${missing.length} missing (about ${missing.reduce((n, [, ar]) => n + ar.length, 0)} characters), ${unused.length} no longer used`);
if (!args.includes("--record") || !missing.length) process.exit(0);

const key = process.env.ELEVENLABS_API_KEY;
if (!key) { console.error("Set ELEVENLABS_API_KEY first."); process.exit(1); }
mkdirSync(out, { recursive: true });
/** A full stop gives a single word a natural fall, and signs that are not speech are left out. */
const spoken = (ar) => { const s = ar.replace(/\s*←\s*/g, "، ").replace(/[…ـ]/g, " ").replace(/\s+/g, " ").trim(); return /[.!؟?]$/.test(s) ? s : `${s}.`; };
// Silence is trimmed at both ends, loudness evened, and the file kept small.
const FILTER = "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.06,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.12,areverse,loudnorm=I=-18:TP=-2:LRA=7,apad=pad_dur=0.1";

let made = 0;
try {
  for (const [name, ar] of missing.slice(0, limit)) {
    const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICES[name[0]]}?output_format=mp3_44100_64`, {
      method: "POST", headers: { "Content-Type": "application/json", "xi-api-key": key },
      body: JSON.stringify({ text: spoken(ar), model_id: MODEL, seed: 1, voice_settings: { stability: 0.7, similarity_boost: 0.8 } }),
    });
    if (!r.ok) throw new Error(`ElevenLabs answered ${r.status}: ${(await r.text()).slice(0, 300)}`);
    const raw = path.join(tmp, `${name}.mp3`);
    writeFileSync(raw, Buffer.from(await r.arrayBuffer()));
    execFileSync("ffmpeg", ["-v", "error", "-y", "-i", raw, "-af", FILTER, "-ar", "24000", "-ac", "1", "-b:a", "40k", "-map_metadata", "-1", path.join(out, `${name}.mp3`)]);
    have.add(name);
    made++;
    console.log(`${name}  ${ar}`);
  }
} catch (e) {
  console.error(e instanceof Error ? e.message : e);
  process.exitCode = 1;
}
// What was made before an error still counts.
writeFileSync(indexFile, JSON.stringify([...have].filter((k) => existsSync(path.join(out, `${k}.mp3`))).sort()));
console.log(`${made} recorded`);
