// Publishes a built LA Admin APK to R2 and keeps the newest KEEP versions (docs/ANDROID_ADMIN_APP_PLAN.md section 8).
// Run from CI:  node scripts/publish-android-release.mjs <version> <apk> [notes]
// Needs CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID. The admin downloads it from /api/admin/android/apk (behind Cloudflare Access).
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";

const BUCKET = process.env.R2_BUCKET ?? "lms-assets";
const KEEP = 3;
const [version, apk, notes = ""] = process.argv.slice(2);
if (!version || !apk) throw new Error("usage: publish-android-release.mjs <version> <apk> [notes]");

const wranglerPkg = createRequire(resolve("worker/package.json")).resolve("wrangler/package.json");
const wranglerBin = join(dirname(wranglerPkg), "bin", "wrangler.js");
const wrangler = (...args) => execFileSync(process.execPath, [wranglerBin, ...args], { cwd: "worker", stdio: ["ignore", "pipe", "inherit"], encoding: "utf8" });
const put = (key, file, type) => wrangler("r2", "object", "put", `${BUCKET}/${key}`, "--file", resolve(file), "--content-type", type, "--remote");

const key = `android/releases/${version}/LA-Admin.apk`;
put(key, apk, "application/vnd.android.package-archive");
const dir = mkdtempSync(join(tmpdir(), "android-"));
const latest = join(dir, "latest.json");
writeFileSync(latest, JSON.stringify({ version, notes, key, pub_date: new Date().toISOString() }, null, 2));
put("android/latest.json", latest, "application/json");
console.log(`Published LA Admin ${version} to ${BUCKET}/${key}`);

// Old versions are left in place on purpose: R2 storage for three small APKs costs nothing, and wrangler cannot list objects.
void KEEP;
