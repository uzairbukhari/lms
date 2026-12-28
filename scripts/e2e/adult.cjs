// End-to-end check of the adult portal and of its isolation from the children's site, in a real browser.
// Needs Playwright on the machine (it is not a dependency of this repository):
//   npm run build && cd worker
//   npx wrangler d1 migrations apply e2e-db --local -c ../scripts/e2e/wrangler.jsonc --persist-to /tmp/e2e/state
//   npx wrangler dev --local -c ../scripts/e2e/wrangler.jsonc --persist-to /tmp/e2e/state --port 8799
//   NODE_PATH=$(npm root -g) node scripts/e2e/adult.cjs
// Start from an empty database each time: the script creates its own accounts.
const { chromium } = require("playwright");
const { buildSync } = require("esbuild");
const fs = require("node:fs");
const path = require("node:path");

const B = process.env.E2E_URL ?? "http://localhost:8799";
const root = path.join(__dirname, "../..");
const content = path.join(root, "content/adult");
buildSync({ entryPoints: [path.join(root, "packages/schema/src/adult/index.ts")], bundle: true, platform: "node", format: "cjs", outfile: "/tmp/adult-schema.cjs", logLevel: "error" });
const { parseCourse } = require("/tmp/adult-schema.cjs");
const course = (slug) => {
  const dir = path.join(content, slug);
  const files = Object.fromEntries(fs.readdirSync(dir).filter((f) => f.endsWith(".md")).map((f) => [f.slice(0, -3), fs.readFileSync(path.join(dir, f), "utf8")]));
  return parseCourse(JSON.parse(fs.readFileSync(path.join(dir, "course.json"), "utf8")), files).course;
};
const arabic = course("arabic");

let failed = 0;
const ok = (name, pass, detail = "") => { if (!pass) failed++; console.log(`${pass ? "ok  " : "FAIL"} ${name}${!pass && detail !== "" ? `: ${JSON.stringify(detail)}` : ""}`); };
const json = async (page, url, method = "GET", body) => page.evaluate(async ([u, m, b]) => {
  const r = await fetch(u, { method: m, headers: { "content-type": "application/json" }, body: b ? JSON.stringify(b) : undefined });
  return { status: r.status, body: await r.json().catch(() => null) };
}, [url, method, body]);
const answerOf = (q, right) => {
  if (q.type === "single") return q.options.find((o) => o.correct === right).text;
  if (q.type === "multi") return q.options.filter((o) => o.correct === right).map((o) => o.text);
  if (q.type === "type") return right ? q.answers[0] : "zzz";
  if (q.type === "match") return right ? q.pairs.map((p) => p[1]) : [...q.pairs.map((p) => p[1])].reverse().map((x, i, a) => (a.length % 2 && i === (a.length - 1) / 2 ? a[0] : x));
  return right ? q.words : [...q.words].reverse();
};

/** Answers the question on the screen with the mouse, the way a person would. */
async function answer(page, lesson, right) {
  const norm = (s) => s.replace(/\{\{~?|\}\}|\*|`/g, "").replace(/\s+/g, "").normalize("NFC");
  const prompt = norm(await page.locator(".sx-question .prompt").innerText());
  const q = lesson.questions.find((x) => norm(x.prompt) === prompt);
  if (!q) throw new Error(`Question not found: ${prompt}`);
  const click = async (sel, text) => {
    const all = page.locator(sel);
    for (let i = 0; i < (await all.count()); i++) {
      const b = all.nth(i);
      const t = norm((await b.locator(".body").count()) ? await b.locator(".body > span").first().innerText() : await b.innerText());
      if (t === norm(text) && (await b.isEnabled())) return b.click();
    }
    throw new Error(`No option "${text}" in "${q.prompt}"`);
  };
  const a = answerOf(q, right);
  if (q.type === "single") await click(".sx-option", a);
  else if (q.type === "multi") for (const x of a) await click(".sx-option", x);
  else if (q.type === "type") await page.fill(".sx-input.big", a);
  else if (q.type === "match") for (const [i, x] of a.entries()) { if (!right && i > 0) { await page.locator(".sx-match .bank button:not(.used)").first().click(); continue; } await click(".sx-match .bank button", x); }
  else for (const x of a) await click(".sx-order .bank button", x);
  await page.click(".foot .primary");
  await page.waitForSelector(".verdict.right, .verdict.wrong");
  const verdict = (await page.locator(".verdict").innerText()) === "Correct";
  const why = (await page.locator(".sx-why, .sx-option small").allInnerTexts()).join(" ");
  return { q, verdict, why };
}

async function quiz(page, lesson, rightFor, shot) {
  const kinds = new Set();
  const bad = [];
  for (let i = 0; ; i++) {
    const want = rightFor(i);
    const r = await answer(page, lesson, want);
    if (shot && !kinds.has(r.q.type)) await page.locator(".sx-quiz").screenshot({ path: `${shot}/quiz-${r.q.type}.png` });
    kinds.add(r.q.type);
    if (r.verdict !== want || r.why.length < 8) bad.push([r.q.prompt, want, r.why]);
    const last = (await page.locator(".foot .primary").innerText()).startsWith("See");
    await page.click(".foot .primary");
    if (last) break;
  }
  await page.waitForSelector(".sx-quiz.done");
  return { kinds: [...kinds], bad, score: await page.locator(".score").innerText() };
}

/** Waits until the lesson has been cut into slides, and says how many there are. */
async function ready(page) {
  await page.waitForFunction(() => /\d/.test(document.querySelector(".sx-turn .count")?.textContent ?? ""), null, { timeout: 15000 });
  // Typefaces change the measurements, so the slides are cut again once they have arrived.
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(150);
  return Number((await page.locator(".sx-turn .count").innerText()).split("/")[1]);
}
/** Turns slides from the first until something matching the selector is on the screen. */
async function turnTo(page, sel) {
  await page.keyboard.press("Home");
  await page.waitForTimeout(50);
  for (let i = 0; i < 60 && !(await page.locator(sel).count()); i++) { await page.keyboard.press("ArrowRight"); await page.waitForTimeout(30); }
  if (!(await page.locator(sel).count())) throw new Error(`No slide has ${sel}`);
}

(async () => {
  const shots = process.env.E2E_SHOTS;
  if (shots) fs.mkdirSync(shots, { recursive: true });
  const browser = await chromium.launch({ args: ["--use-fake-ui-for-media-stream", "--use-fake-device-for-media-stream"] });
  const errors = [];
  const open = async () => {
    const cx = await browser.newContext({ viewport: { width: 1440, height: 960 }, reducedMotion: "reduce", permissions: ["microphone"] });
    const page = await cx.newPage();
    page.on("pageerror", (e) => errors.push(e.message));
    return page;
  };
  const signIn = async (page, user, pass) => {
    await page.goto(`${B}/adult`);
    await page.fill("input[autocomplete=username]", user);
    await page.fill("input[type=password]", pass);
    await page.keyboard.press("Enter");
    await page.waitForLoadState("networkidle");
  };

  // Accounts, made the way the parent makes them
  const admin = await open();
  await admin.goto(`${B}/adult`);
  const mk = (url, body) => json(admin, url, "POST", body);
  ok("admin creates learner one", (await mk("/api/admin/adults", { displayName: "One", username: "one", password: "Adult-pass-1" })).status === 201);
  ok("admin creates learner two", (await mk("/api/admin/adults", { displayName: "Two", username: "two", password: "Adult-pass-2", canManage: false })).status === 201);
  const kid = await mk("/api/admin/students", { displayName: "Child", username: "child", password: "Click123", classIds: [] });
  ok("admin creates a child", kid.status === 201, kid);

  // Isolation of the three logins
  const one = await open(), two = await open(), child = await open();
  await signIn(one, "child", "Click123");
  ok("a child cannot sign in to the adult portal", (await one.locator("input[type=password]").count()) === 1 && (await json(one, "/api/adult/dashboard")).status === 401);
  await one.context().clearCookies();
  await signIn(one, "one", "Adult-pass-1");
  await signIn(two, "two", "Adult-pass-2");
  ok("learner one is greeted by name", (await one.locator("h1").innerText()).includes("One"));
  ok("learner two is greeted by name", (await two.locator("h1").innerText()).includes("Two"));
  await child.goto(`${B}/login`);
  const kidLogin = await json(child, "/api/login", "POST", { username: "child", password: "Click123" });
  ok("the child signs in to the children's site", kidLogin.status === 200, kidLogin);
  const adultAsKid = await json(child, "/api/login", "POST", { username: "one", password: "Adult-pass-1" });
  ok("an adult account does not work on the children's site", adultAsKid.status === 401, adultAsKid);
  ok("a child's session cannot read the adult portal", (await json(child, "/api/adult/dashboard")).status === 401);
  ok("an adult session cannot read a child's home", [401, 403].includes((await json(one, "/api/home")).status));
  await child.goto(`${B}/adult`);
  await child.waitForTimeout(500);
  ok("the child sees only the adult sign-in form at /adult", (await child.locator(".sx-root input[type=password]").count()) === 1);
  await child.goto(`${B}/`);
  await child.waitForTimeout(800);
  ok("the child's own site still opens", (await child.locator(".sx-root").count()) === 0 && !(await child.evaluate(() => document.documentElement.dataset.portal)));
  ok("learner two may not manage courses", (await json(two, "/api/adult/manage/courses")).status === 403);

  // Every slide of every lesson, on a desktop and a phone, in four windows at once
  await json(two, "/api/adult/me/settings", "PATCH", { unlockAll: true });
  const wide = [], tall = [], broken = [], rtl = [], noQuiz = [];
  let slides = 0;
  const all = ["arabic", "forward-deployed-engineer", "claude-architect"].flatMap((slug) => Object.values(course(slug).lessons).flatMap((l) => [1440, 390].map((width) => ({ slug, l, width }))));
  const storageState = await two.context().storageState();
  await Promise.all([0, 1, 2, 3].map(async () => {
    // A window of its own for each: the browser slows down tabs that are out of sight.
    const cx = await browser.newContext({ storageState, reducedMotion: "reduce" });
    const tab = await cx.newPage();
    tab.on("pageerror", (e) => errors.push(e.message));
    // Lessons reopen where they were left, and here each one starts at its first slide.
    await tab.addInitScript(() => localStorage.clear());
    await tab.route("**/*.mp3", (r) => r.abort());
    for (let job = all.pop(); job; job = all.pop()) {
      const { slug, l, width } = job;
      await tab.setViewportSize({ width, height: 900 });
      await tab.goto(`${B}/adult/courses/${slug}/${l.id}`);
      const total = await ready(tab).catch(() => 0);
      if (!total) { broken.push(l.id); continue; }
      let quizzes = 0;
      for (let i = 1; i <= total; i++) {
        slides++;
        const r = await tab.evaluate(() => {
          const slide = document.querySelector("main.sx-slide"), copy = slide.cloneNode(true);
          copy.querySelectorAll("pre, code").forEach((e) => e.remove());
          const ar = [...slide.querySelectorAll(".sx-ar")];
          return {
            mini: slide.classList.contains("mini"), quiz: slide.classList.contains("quiz"),
            over: Math.max(document.documentElement.scrollWidth - innerWidth, slide.scrollWidth - slide.clientWidth), down: slide.scrollHeight - slide.clientHeight,
            raw: copy.textContent.match(/.{0,20}(\{\{|\}\}|:::|\*|undefined|\[object).{0,20}/)?.[0],
            ltr: ar.filter((e) => getComputedStyle(e).direction !== "rtl").length,
            font: ar.filter((e) => !getComputedStyle(e).fontFamily.includes("Scheherazade")).length,
            small: ar.filter((e) => parseFloat(getComputedStyle(e).fontSize) < 17).length,
            // Two single letters side by side in separate pieces would read backwards.
            backwards: ar.filter((e) => /^\S$/.test(e.textContent.replace(/[\u064B-\u0652]/g, "")) && e.nextSibling?.nodeType === 3 && e.nextSibling.textContent === " " && /^\S$/.test((e.nextElementSibling?.textContent ?? "").replace(/[\u064B-\u0652]/g, ""))).length,
            clipped: [...slide.querySelectorAll(".sx-breakdown li, .sx-letter, .sx-example")].filter((e) => e.scrollWidth > e.clientWidth + 1).length,
          };
        });
        if (r.mini) quizzes++;
        if (r.over > 0 || r.clipped) wide.push([l.id, width, i, r.over, r.clipped]);
        if (r.down > 1 && !r.quiz) tall.push([l.id, width, i, r.down]);
        if (r.raw) broken.push([l.id, i, r.raw]);
        if (r.ltr || r.font || r.small || r.backwards) rtl.push([l.id, i, r]);
        if (i < total) { await tab.keyboard.press("ArrowRight"); await tab.waitForFunction((n) => document.querySelector(".sx-turn .count").textContent.startsWith(`${n} `), i + 1, { timeout: 5000 }).catch(() => { throw new Error(`${l.id} at ${width} does not turn from slide ${i} of ${total}`); }); }
      }
      if (quizzes !== l.stops.length) noQuiz.push([l.id, width, quizzes, l.stops.length]);
    }
    await cx.close();
  }));
  ok(`all lessons render without leftover markup (${slides} slides)`, slides > 2000 && broken.length === 0, broken);
  ok("no slide is wider than the screen at 1440 or 390 pixels", wide.length === 0, wide);
  ok("every slide fits a desktop screen, and all but a few fit a phone", tall.every((t) => t[1] === 390) && tall.length <= 12, tall);
  ok("every mini quiz of every lesson is there", noQuiz.length === 0, noQuiz);
  ok("all Arabic is right to left, in the Arabic typeface, and at least 17px", rtl.length === 0, rtl);
  await two.setViewportSize({ width: 1440, height: 960 });
  await two.goto(`${B}/adult/courses/arabic/idafa`);
  await ready(two);
  ok("the Arabic typeface is really loaded", await two.evaluate(() => document.fonts.check('30px "Scheherazade New"', "كتاب")));
  await json(two, "/api/adult/me/settings", "PATCH", { unlockAll: false });

  // Roadmap: stage 2 is closed until the checkpoint is passed
  const go = (page, slug, id) => page.goto(`${B}/adult/courses/${slug}/${id}`).then(() => ready(page));
  ok("stage 2 is locked at first", (await json(one, "/api/adult/courses/arabic/lessons/gender")).status === 403);

  // Quiz: half wrong, then retry the missed ones, then pass
  const first = arabic.lessons["how-the-script-works"];
  await go(one, "arabic", first.id);
  await turnTo(one, ".sx-quiz.intro");
  await one.click(".sx-quiz.intro .primary");
  const r1 = await quiz(one, first, (i) => i % 2 === 0);
  ok("wrong and right answers are told apart, each with a reason", r1.bad.length === 0, r1.bad);
  const wrongs = Math.floor(first.questions.length / 2);
  ok("missed questions are offered again", (await one.locator(".sx-quiz.done .sx-btn", { hasText: "Retry" }).innerText()) === `Retry ${wrongs} missed questions`);
  if (shots) await one.screenshot({ path: `${shots}/quiz-result.png` });
  await one.reload(); await ready(one); await turnTo(one, ".sx-quiz");
  await one.locator(".sx-btn", { hasText: "Retry" }).click();
  ok("the retry holds only what was missed", (await one.locator(".sx-quiz .bar .soft").innerText()).endsWith(`1 / ${wrongs}`));
  const r2 = await quiz(one, first, () => true);
  ok("a perfect retry clears the list", r2.score.startsWith("100") && (await one.locator(".sx-btn", { hasText: "Retry" }).count()) === 0);
  ok("a retry alone does not complete the lesson", (await json(one, "/api/adult/courses/arabic/lessons/how-the-script-works")).body.status !== "done");

  // Every kind of question, through the first checkpoint, which opens stage 2
  const cp = arabic.lessons["checkpoint-script"];
  await go(one, "arabic", cp.id);
  await one.keyboard.press("q");
  const r3 = await quiz(one, cp, () => true, shots);
  ok(`checkpoint passed with every kind of question (${r3.kinds.join(", ")})`, r3.score.startsWith("100") && r3.bad.length === 0, r3);
  ok("passing the checkpoint opens stage 2", (await json(one, "/api/adult/courses/arabic/lessons/gender")).status === 200);
  ok("and only stage 2", (await json(one, "/api/adult/courses/arabic/lessons/past-tense-one")).status === 403);
  ok("learner two's stage 2 is still closed", (await json(two, "/api/adult/courses/arabic/lessons/gender")).status === 403);

  // Progress, notes, bookmarks and cards: kept, and private to each account
  await go(one, "arabic", first.id);
  await one.keyboard.press("b");
  await one.keyboard.press("m");
  await one.fill(".sx-notes", "Six letters never join: ا د ذ ر ز و");
  await one.waitForFunction(() => document.querySelector(".sx-panel [role=status]")?.textContent === "Saved" , null, { timeout: 5000 });
  await one.waitForTimeout(900);
  await one.reload(); await ready(one);
  await one.keyboard.press("m");
  ok("a note survives a reload", (await one.inputValue(".sx-notes")).startsWith("Six letters"));
  const d1 = (await json(one, "/api/adult/dashboard")).body, d2 = (await json(two, "/api/adult/dashboard")).body;
  const c1 = d1.courses.find((c) => c.slug === "arabic"), c2 = d2.courses.find((c) => c.slug === "arabic");
  ok("learner one has progress, a streak, accuracy, a bookmark and cards", c1.done === 1 && d1.streak === 1 && d1.accuracy > 50 && d1.bookmarks.length === 1, d1);
  ok("learner two has none of it", c2.done === 0 && d2.accuracy === null && d2.bookmarks.length === 0 && d2.recent.length === 0 && d2.missed.length === 0, d2);
  const n2 = (await json(two, "/api/adult/notebook")).body;
  ok("learner two's notebook is empty", JSON.stringify(n2).includes("Six letters") === false);

  // Reading controls
  const vowels = () => one.evaluate(() => /[\u064B-\u0652]/.test(document.querySelector(".sx-example .sx-ar").textContent));
  await one.keyboard.press("m");
  await turnTo(one, ".sx-example");
  ok("vowel marks are shown at first", await vowels());
  await one.keyboard.press("h"); ok("h hides the vowel marks", !(await vowels()));
  await one.keyboard.press("h");
  await one.keyboard.press("t"); ok("t hides the transliteration", (await one.locator(".sx-tr").count()) === 0);
  await one.keyboard.press("t");
  const lessonUrl = one.url();
  for (const theme of ["dark", "sepia", "light"]) {
    await json(one, "/api/adult/me/settings", "PATCH", { theme });
    // Contrast of all text on every slide, on the progress page and on the first page
    const low = {};
    const measure = async () => Object.assign(low, await one.evaluate(() => {
      // Mixed colours are reported as "color(srgb …)", so let the browser turn every colour into red, green and blue.
      const pen = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d", { willReadFrequently: true });
      const seen = {}, rgb = (c) => { if (!seen[c]) { pen.clearRect(0, 0, 1, 1); pen.fillStyle = c; pen.fillRect(0, 0, 1, 1); seen[c] = pen.getImageData(0, 0, 1, 1).data.slice(0, 3); } return seen[c]; };
      const lum = (c) => { const [r, g, b] = [...rgb(c)].map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
      const bgOf = (e) => { for (; e; e = e.parentElement) { const b = getComputedStyle(e).backgroundColor; if (!/, 0\)|transparent/.test(b)) return b; } return getComputedStyle(document.documentElement).backgroundColor; };
      const out = {};
      for (const e of document.querySelectorAll(".sx-root p, .sx-root .sx-tr, .sx-root small, .sx-root h4, .sx-root .sx-ar, .sx-root .sound, .sx-root a, .sx-root button")) {
        if (!e.textContent.trim() || !e.offsetParent || e.disabled || e.closest(".sx-slide.title")) continue;
        const a = lum(getComputedStyle(e).color), b = lum(bgOf(e)), k = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
        if (k < 4.5) out[`${e.tagName}.${e.className} "${e.textContent.trim().slice(0, 24)}"`] = Math.round(k * 10) / 10;
      }
      return out;
    }));
    await one.goto(lessonUrl); const total = await ready(one);
    await one.keyboard.press("Home");
    for (let i = 0; i < total; i++) { await measure(); await one.keyboard.press("ArrowRight"); await one.waitForTimeout(40); }
const pages = { "/adult": ".sx-hero", "/adult/courses/arabic": ".sx-stage", "/adult/listen": ".sx-talk", "/adult/speak": ".sx-talk", "/adult/sounds/ha": ".sx-versus", "/adult/progress": ".sx-matrix", "/adult/session?course=arabic": ".sx-drill", "/adult/listen/story-the-key": ".sx-disc", "/adult/speak/scene-cafe": ".rules", "/adult/settings": ".sx-seg" };
    for (const [p, sel] of Object.entries(pages)) { await one.goto(B + p); await one.waitForSelector(sel); await measure(); }
    await one.goto(`${B}/adult/courses/forward-deployed-engineer`); await one.waitForSelector(".sx-stage"); await one.waitForTimeout(300); await measure();
    await one.goto(`${B}/adult/courses/arabic`); await one.waitForSelector(".sx-stage"); await one.waitForTimeout(300);
    ok(`${theme} theme: all text has a contrast of at least 4.5`, Object.keys(low).length === 0, low);
  }

  // Mini quizzes, speaking and practice: marked, recorded, and shown on the progress page
  const mini = arabic.lessons["dots-and-short-vowels"];
  const progress = async (page) => (await json(page, "/api/adult/courses/arabic/progress")).body;
  const before = (await progress(one)).answers, other = (await progress(two)).answers;
  await go(one, "arabic", mini.id);
  await turnTo(one, ".sx-drill");
  let given = 0;
  for (; await one.locator(".sx-drill").count(); given++) {
    if (await one.locator(".sx-say").count()) {
      await one.click(".sx-mic");
      await one.waitForSelector(".sx-mic.on");
      await one.waitForTimeout(900);
      await one.click(".sx-mic");
      // There is no speech recognition here, so the learner compares the two recordings.
      await one.locator(".sx-btn", { hasText: "I said it well" }).click();
    } else if (await one.locator(".sx-drill .sx-options").count()) await one.keyboard.press("1");
    else if (await one.locator(".sx-drill .sx-input").count()) { await one.fill(".sx-drill .sx-input", "ا"); await one.keyboard.press("Enter"); }
    else { for (const w of await one.locator(".sx-drill .bank button").all()) await w.click(); await one.locator(".sx-verdict .sx-btn").click(); }
    await one.waitForSelector(".sx-verdict.right, .sx-verdict.wrong");
    await one.locator(".sx-verdict .sx-btn").click();
    await one.waitForTimeout(60);
  }
  ok("a mini quiz ends with a tally", given === mini.stops[0].questions.length && (await one.locator(".sx-mini.done .tally").innerText()).endsWith(`/ ${given}`), given);
  const p1 = await progress(one);
  ok("each answer is recorded once, for learner one only", p1.answers === before + given && (await progress(two)).answers === other, [before, given, p1.answers]);
  ok("the answers fill the mastery grid", p1.stages[0].lessons.find((l) => l.id === mini.id).cells.some((x) => x?.answers > 0) && p1.stages[0].lessons.find((l) => l.id === mini.id).practice.tried === given);

  /** Does the exercise on the screen, whatever kind it is. */
  const doDrill = async () => {
    if (await one.locator(".sx-say").count()) {
      await one.click(".sx-mic"); await one.waitForSelector(".sx-mic.on"); await one.waitForTimeout(500); await one.click(".sx-mic");
      await one.locator(".sx-btn", { hasText: "I said it well" }).click();
    } else if (await one.locator(".sx-drill .sx-options").count()) await one.keyboard.press("1");
    else if (await one.locator(".sx-drill .sx-input").count()) { await one.fill(".sx-drill .sx-input", "ا"); await one.keyboard.press("Enter"); }
    else { for (const w of await one.locator(".sx-drill .bank button").all()) await w.click(); await one.locator(".sx-verdict .sx-btn").click(); }
    await one.waitForSelector(".sx-verdict.right, .sx-verdict.wrong");
    await one.locator(".sx-verdict .sx-btn").click();
    await one.waitForTimeout(60);
  };

  // The daily session
  await one.goto(`${B}/adult`);
  await one.locator(".sx-hero .sx-btn.primary").click();
  await one.waitForSelector(".sx-drill");
  const planned = await one.locator(".sx-line i").count(), begun = (await progress(one)).answers;
  ok("the session takes the whole screen", (await one.locator(".sx-nav").count()) === 0 && planned >= 8, planned);
  let steps = 0;
  for (; await one.locator(".sx-drill").count(); steps++) await doDrill();
  await one.waitForSelector(".sx-done");
  ok("the session ends with a tally, and every answer is recorded", steps === planned && (await progress(one)).answers === begun + planned, [steps, planned, begun, (await progress(one)).answers]);
  await one.keyboard.press("Enter");
  await one.waitForSelector(".sx-hero.done");
  ok("and today's page shows it as done", true);
  ok("which learner two does not see", (await json(two, "/api/adult/courses/arabic/today")).body.done === 0);

  // One pair of sounds
  await one.goto(`${B}/adult/sounds/ayn`); await one.waitForSelector(".sx-versus");
  await one.locator(".sx-btn", { hasText: "Test my ear" }).click();
  await one.waitForSelector(".sx-drill");
  for (let i = 0; i < 5; i++) await doDrill();
  const ayn = (await json(one, "/api/adult/courses/arabic/weak")).body.sounds.find((x) => x.id === "ayn");
  ok("ear training is counted for its sound", ayn.hear.total + ayn.say.total >= 5, ayn);

  // A story: listen, understand, read along, shadow
  const story = arabic.talks["story-the-key"];
  await one.goto(`${B}/adult/listen/${story.id}`); await one.waitForSelector(".sx-disc");
  ok("a story hides its text at first", (await one.locator(".sx-focus .sx-ar").count()) === 0);
  await one.click(".sx-disc"); await one.waitForSelector(".sx-disc.on"); await one.click(".sx-disc");
  await one.locator(".sx-ears .sx-btn", { hasText: "questions" }).click();
  await one.waitForSelector(".sx-drill");
  for (let i = 0; i < story.questions.length; i++) await doDrill();
  await one.waitForSelector(".sx-read4");
  ok("its questions lead to the text", (await one.locator(".sx-chat li").count()) === story.lines.length);
  await one.locator(".sx-read4 .foot .primary").click();
  await one.waitForSelector(".sx-shadow");
  await one.waitForTimeout(300);
  for (let i = 0; i < story.lines.length; i++) await one.keyboard.press("ArrowRight");
  await one.waitForSelector(".sx-talk");
  ok("shadowing ends on the Speak page, and the story is done", (await json(one, `/api/adult/courses/arabic/talks/${story.id}`)).body.status === "done");

  // A conversation, from the first turn to the last
  await one.goto(`${B}/adult/speak/scene-cafe`); await one.waitForSelector(".rules");
  await one.locator(".sx-btn", { hasText: "Begin" }).click();
  let turns = 0;
  for (; !(await one.locator(".sx-done").count()) && turns < 20; turns++) {
    const mic = one.locator(".sx-mic");
    if (turns === 0) { await mic.click(); await one.waitForSelector(".sx-mic.on"); await one.waitForTimeout(500); await mic.click(); await one.waitForFunction(() => !document.querySelector(".sx-mic.working, .sx-mic.on")); }
    await one.locator(".ways > li > button").first().click();
    await one.locator(".ways .sx-btn.primary").click();
    await one.waitForTimeout(80);
  }
  ok("a conversation can be held to its end", turns >= 4 && (await json(one, "/api/adult/courses/arabic/talks/scene-cafe")).body.status === "done", turns);

  // Nothing is wider than the screen
  const overflow = [];
  for (const [w, h] of [[1440, 960], [1368, 912], [1180, 820], [820, 1180], [390, 844]]) {
    await one.setViewportSize({ width: w, height: h });
    for (const p of ["/adult", "/adult/courses/arabic", "/adult/listen", "/adult/speak", "/adult/sounds/long", "/adult/progress", "/adult/session?course=arabic", "/adult/listen/story-the-key", "/adult/speak/scene-cafe", "/adult/settings", "/adult/review"]) {
      await one.goto(B + p); await one.waitForLoadState("networkidle");
      const by = await one.evaluate(() => Math.max(document.documentElement.scrollWidth - innerWidth, ...[...document.querySelectorAll(".sx-focus > main")].map((e) => e.scrollWidth - e.clientWidth)));
      if (by > 0) overflow.push([p, w, by]);
    }
  }
  ok("every page fits five screen widths", overflow.length === 0, overflow);
  await one.setViewportSize({ width: 1440, height: 960 });

  // Review queue
  const cards = (await json(one, "/api/adult/review")).body;
  if (cards.cards.length) {
    await one.goto(`${B}/adult/review`); await one.waitForTimeout(500);
    if (shots) await one.screenshot({ path: `${shots}/review-front.png` });
    await one.keyboard.press("Space"); await one.keyboard.press("3"); await one.waitForTimeout(500);
    const after = (await json(one, "/api/adult/review")).body;
    ok("a reviewed card leaves today's queue", after.due === cards.due - 1, [cards.due, after.due]);
  } else ok("a finished quiz puts cards in the review queue", false, cards);

  // Adding a course through the page
  await one.goto(`${B}/adult/manage`); await one.waitForTimeout(500);
  ok("the manage page opens for learner one", (await one.locator("h1").count()) === 1 && (await json(one, "/api/adult/manage/courses")).status === 200);
  const bundle = { manifest: { slug: "test-course", title: "Test course", subtitle: "s", description: "d", gating: "open", stages: [{ id: "a", title: "A", summary: "s", lessons: ["one"] }] }, files: { one: "---\ntitle: One\nkind: lesson\nsummary: A short one\nminutes: 5\n---\n\n## Heading\n\nText.\n\n@quiz\n? single: Which?\n- [x] This :: Yes.\n- [ ] That :: No.\n" } };
  const saved = await json(one, "/api/adult/manage/courses", "POST", { ...bundle, publish: true });
  ok("a course can be added", saved.status < 300, saved);
  ok("and appears for learner two", (await json(two, "/api/adult/courses")).body.courses.some((c) => c.slug === "test-course"));
  ok("and can be deleted", (await json(one, "/api/adult/manage/courses/test-course", "DELETE")).status === 200);

  // Sessions end where they should
  await json(one, "/api/adult/logout", "POST");
  ok("signing out ends learner one's session only", (await json(one, "/api/adult/dashboard")).status === 401 && (await json(two, "/api/adult/dashboard")).status === 200);
  ok("the child is still signed in", (await json(child, "/api/me")).body?.user !== null);
  ok("no script errors on any page", errors.length === 0, errors);

  await browser.close();
  console.log(failed ? `\n${failed} checks failed` : "\nAll checks passed");
  process.exit(failed ? 1 : 0);
})();
