// Adding and editing courses: validate, save as a draft, publish, export, remove.
import { Hono, type MiddlewareHandler } from "hono";
import { z } from "zod";
import { manifestSchema, type Manifest } from "@lms/schema/adult";
import { fail, parseBody } from "../lib/http";
import { requireAdult, type AdultEnv } from "./auth";
import { builtinFiles, check, isBuiltin, listCourses, storedFiles, type CourseFiles } from "./store";

const requireManager: MiddlewareHandler<AdultEnv> = async (c, next) => {
  if (!c.get("adult").canManage) return fail(c, 403, "not_allowed", "This account cannot manage courses.");
  await next();
};

export const manageRoutes = new Hono<AdultEnv>();
manageRoutes.use("*", requireAdult, requireManager);

const bundleSchema = z.object({
  manifest: z.unknown(),
  files: z.record(z.string().max(60), z.string().max(200_000)),
});

const summary = (src: CourseFiles) => {
  const { course, problems } = check(src);
  return {
    problems: problems.slice(0, 100),
    ...(course ? { lessons: Object.keys(course.lessons).length, questions: Object.values(course.lessons).reduce((n, l) => n + l.questions.length, 0), slug: course.slug, title: course.title } : {}),
  };
};

manageRoutes.get("/courses", async (c) => {
  const live = await listCourses(c.env.DB);
  const { results } = await c.env.DB.prepare("SELECT slug, manifest_json AS m, status, updated_at AS updatedAt FROM adult_courses").all<{ slug: string; m: string; status: string; updatedAt: string }>();
  const saved = new Map(results.map((r) => [r.slug, r]));
  const rows = live.map(({ course, source }) => ({ slug: course.slug, title: course.title, source, lessons: Object.keys(course.lessons).length, live: true, draft: saved.get(course.slug)?.status === "draft" }));
  for (const r of results) {
    if (rows.some((x) => x.slug === r.slug)) continue;
    const m = manifestSchema.safeParse(JSON.parse(r.m));
    rows.push({ slug: r.slug, title: m.success ? m.data.title : r.slug, source: "custom", lessons: m.success ? m.data.stages.flatMap((s) => s.lessons).length : 0, live: false, draft: true });
  }
  return c.json({ courses: rows });
});

manageRoutes.post("/validate", async (c) => c.json(summary(await parseBody(c, bundleSchema))));

async function save(db: D1Database, src: CourseFiles, status: "draft" | "published", by: string) {
  const m = src.manifest as Manifest;
  // A new timestamp every time: it is also the cache key for the parsed course.
  const at = `${new Date().toISOString()}#${crypto.randomUUID().slice(0, 6)}`;
  await db.batch([
    db.prepare("INSERT INTO adult_courses (slug, manifest_json, status, updated_at, updated_by) VALUES (?1, ?2, ?3, ?4, ?5) ON CONFLICT (slug) DO UPDATE SET manifest_json = ?2, status = ?3, updated_at = ?4, updated_by = ?5")
      .bind(m.slug, JSON.stringify(src.manifest), status, at, by),
    db.prepare("DELETE FROM adult_course_files WHERE slug = ?").bind(m.slug),
    ...Object.entries(src.files).map(([name, body]) => db.prepare("INSERT INTO adult_course_files (slug, name, body) VALUES (?, ?, ?)").bind(m.slug, name, body)),
  ]);
}

/** Import or update a whole course. Problems are reported and nothing is saved. */
manageRoutes.post("/courses", async (c) => {
  const body = await parseBody(c, bundleSchema.extend({ publish: z.boolean().default(false) }));
  const result = summary(body);
  if (result.problems.length) return c.json({ error: "invalid_course", message: "Fix the problems and import again.", ...result }, 422);
  await save(c.env.DB, body, body.publish ? "published" : "draft", c.get("adult").username);
  return c.json(result, 201);
});

/** The course's files, saved copy first, for download or editing. */
manageRoutes.get("/courses/:slug", async (c) => {
  const slug = c.req.param("slug");
  const saved = await storedFiles(c.env.DB, slug);
  const src = saved ?? builtinFiles(slug);
  if (!src) return fail(c, 404, "not_found");
  return c.json({ manifest: src.manifest, files: src.files, status: saved?.status ?? "published", source: saved ? (isBuiltin(slug) ? "edited" : "custom") : "builtin" });
});

/** Add or change one lesson. The course keeps its current status; editing a built-in course publishes at once. */
manageRoutes.put("/courses/:slug/lessons/:lesson", async (c) => {
  const { slug, lesson } = c.req.param();
  const { body, stage } = await parseBody(c, z.object({ body: z.string().max(200_000), stage: z.string().optional() }));
  const saved = await storedFiles(c.env.DB, slug);
  const src = saved ?? builtinFiles(slug);
  if (!src) return fail(c, 404, "not_found");
  const manifest = structuredClone(src.manifest) as Manifest;
  if (!manifest.stages.some((s) => s.lessons.includes(lesson))) {
    const target = manifest.stages.find((s) => s.id === stage);
    if (!target) return fail(c, 400, "invalid_input", "Choose the stage for the new lesson.");
    target.lessons.push(lesson);
  }
  const next = { manifest, files: { ...src.files, [lesson]: body } };
  const result = summary(next);
  if (result.problems.length) return c.json({ error: "invalid_course", message: "Fix the problems and save again.", ...result }, 422);
  await save(c.env.DB, next, saved?.status ?? "published", c.get("adult").username);
  return c.json(result);
});

manageRoutes.post("/courses/:slug/publish", async (c) => {
  const r = await c.env.DB.prepare("UPDATE adult_courses SET status = 'published', updated_at = ? WHERE slug = ?").bind(`${new Date().toISOString()}#p`, c.req.param("slug")).run();
  return r.meta.changes ? c.json({ ok: true }) : fail(c, 404, "not_found");
});

/** Removes the saved copy: a custom course disappears, an edited built-in course goes back to the original. */
manageRoutes.delete("/courses/:slug", async (c) => {
  const slug = c.req.param("slug");
  const [, r] = await c.env.DB.batch([
    c.env.DB.prepare("DELETE FROM adult_course_files WHERE slug = ?").bind(slug),
    c.env.DB.prepare("DELETE FROM adult_courses WHERE slug = ?").bind(slug),
  ]);
  return r!.meta.changes ? c.json({ ok: true }) : fail(c, 404, "not_found");
});
