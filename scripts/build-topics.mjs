// Builds content/topics/*.json (lesson format 3.0) from the authoring files in scripts/topics/.
//   node scripts/build-topics.mjs [slug-prefix ...]     for example: node scripts/build-topics.mjs maths-class-2 science-class-5
// WARNING: wrong-answer feedback, shorter texts and worksheets for Class 1 and Class 4 were added straight to content/topics/*.json, so
// rebuilding those files loses them. Without a prefix only Class 2 and Class 5 are built; name a Class 1 or 4 prefix only on purpose.
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { CLIP_SPECS } from "./topic-kit.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "content/topics");
mkdirSync(out, { recursive: true });
const wanted = process.argv.slice(2);
const chosen = (slug) => (wanted.length ? wanted.some((p) => slug.startsWith(p)) : /-class-(2|5)-/.test(slug));
let count = 0;
// Only rewrite a file when its content really changed (ignoring line endings), so building does not touch every lesson on Windows.
const same = (path, text) => existsSync(path) && readFileSync(path, "utf8").split(String.fromCharCode(13)).join("") === text;
const put = (path, text) => { if (!same(path, text)) writeFileSync(path, text); };
// Every file in scripts/topics/ (except helper files starting with _) exports `topics`; new topic files are picked up without editing this list.
for (const m of readdirSync(join(root, "scripts/topics")).filter((f) => f.endsWith(".mjs") && !f.startsWith("_")).sort()) {
  const { topics } = await import(`./topics/${m}`);
  for (const file of topics) { if (!chosen(file.lesson.slug)) continue; put(join(out, `${file.lesson.slug}.json`), JSON.stringify(file, null, 1) + "\n"); count++; }
}
console.log(`wrote ${count} topic lessons to content/topics`);
// A lesson authored with a `clip` spec also gets its spec written to content/clips/<slug>.json (render it with scripts/render-clip.mjs).
if (count) {
  const clips = join(root, "content/clips");
  mkdirSync(clips, { recursive: true });
  for (const [slug, spec] of CLIP_SPECS) if (chosen(slug)) put(join(clips, `${slug}.json`), JSON.stringify(spec, null, 1) + "\n");
  console.log(`wrote the matching clip specs to content/clips`);
}
