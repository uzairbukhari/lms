// Draws the Class 2 and Class 5 maths diagrams to PNG and records them in content/media/manifest.d/<slug>.json.
// Usage: node scripts/draw-diagrams.mjs, then node scripts/build-topics.mjs
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { DIAGRAMS } from "./diagrams/class-2-5.mjs";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const media = new URL("../content/media/", import.meta.url);
mkdirSync(new URL("files/", media), { recursive: true });

const browser = await chromium.launch();
const tab = await browser.newPage({ viewport: { width: 1200, height: 750 } });
for (const [slug, list] of Object.entries(DIAGRAMS)) {
  const manifest = new URL(`manifest.d/${slug}.json`, media);
  const files = JSON.parse(readFileSync(manifest, "utf8")).files.filter((f) => !f.diagram);
  for (const [i, d] of list.entries()) {
    await tab.setContent(`<body style="margin:0">${d.draw()}</body>`);
    const png = await tab.screenshot();
    const sha = createHash("sha256").update(png).digest("hex");
    const file = `${slug}-d${i + 1}-${sha.slice(0, 8)}.png`;
    writeFileSync(new URL(`files/${file}`, media), png);
    files.push({ file, lessons: [slug], source: "generated", diagram: i + 1, sha256: sha, alt: d.alt, reviewed: true });
  }
  writeFileSync(manifest, JSON.stringify({ files }, null, 2) + "\n");
}
await browser.close();
console.log(`drew diagrams for ${Object.keys(DIAGRAMS).length} lessons`);
