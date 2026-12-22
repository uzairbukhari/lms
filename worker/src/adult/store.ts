// Where courses come from: the files bundled with the Worker, or a published copy saved in the portal.
import { parseCourse, type Course, type Manifest, type Problem } from "@lms/schema/adult";
import { BUILTIN } from "./builtin";

export type CourseFiles = { manifest: unknown; files: Record<string, string> };
export type CourseSource = "builtin" | "custom" | "edited";

const builtinBySlug = new Map<string, CourseFiles>(BUILTIN.map((b) => [(b.manifest as Manifest).slug, b]));
const cache = new Map<string, Course>();

export const isBuiltin = (slug: string) => builtinBySlug.has(slug);
export const builtinFiles = (slug: string) => builtinBySlug.get(slug);

function build(key: string, src: CourseFiles): Course | null {
  let c = cache.get(key);
  if (!c) {
    const r = parseCourse(src.manifest, src.files);
    // Saved courses are validated before they are stored, so problems here mean a lesson that cannot be shown.
    if (!r.course) return null;
    c = r.course;
    if (cache.size > 30) cache.clear();
    cache.set(key, c);
  }
  return c;
}

export function check(src: CourseFiles): { course?: Course; problems: Problem[] } {
  return parseCourse(src.manifest, src.files);
}

export async function storedFiles(db: D1Database, slug: string): Promise<(CourseFiles & { status: "draft" | "published"; updatedAt: string }) | null> {
  const row = await db.prepare("SELECT manifest_json AS m, status, updated_at AS u FROM adult_courses WHERE slug = ?").bind(slug).first<{ m: string; status: "draft" | "published"; u: string }>();
  if (!row) return null;
  const { results } = await db.prepare("SELECT name, body FROM adult_course_files WHERE slug = ?").bind(slug).all<{ name: string; body: string }>();
  return { manifest: JSON.parse(row.m), files: Object.fromEntries(results.map((r) => [r.name, r.body])), status: row.status, updatedAt: row.u };
}

/** The course a learner sees. A published saved copy wins over the built-in one. */
export async function getCourse(db: D1Database, slug: string): Promise<Course | null> {
  const row = await db.prepare("SELECT updated_at AS u FROM adult_courses WHERE slug = ? AND status = 'published'").bind(slug).first<{ u: string }>();
  if (row) {
    const hit = cache.get(`${slug}@${row.u}`);
    if (hit) return hit;
    const s = await storedFiles(db, slug);
    if (s) {
      const c = build(`${slug}@${row.u}`, s);
      if (c) return c;
    }
  }
  const b = builtinBySlug.get(slug);
  return b ? build(slug, b) : null;
}

export async function listCourses(db: D1Database): Promise<{ course: Course; source: CourseSource }[]> {
  const { results } = await db.prepare("SELECT slug FROM adult_courses WHERE status = 'published' ORDER BY slug").all<{ slug: string }>();
  const saved = new Set(results.map((r) => r.slug));
  const slugs = [...builtinBySlug.keys(), ...results.map((r) => r.slug).filter((s) => !builtinBySlug.has(s))];
  const out: { course: Course; source: CourseSource }[] = [];
  for (const slug of slugs) {
    const course = await getCourse(db, slug);
    if (course) out.push({ course, source: !saved.has(slug) ? "builtin" : builtinBySlug.has(slug) ? "edited" : "custom" });
  }
  // Built-in courses keep their intended order (the index lists them alphabetically).
  const ORDER = ["arabic", "forward-deployed-engineer", "claude-architect"];
  const rank = (s: string) => (ORDER.includes(s) ? ORDER.indexOf(s) : ORDER.length);
  return out.sort((a, b) => rank(a.course.slug) - rank(b.course.slug) || a.course.title.localeCompare(b.course.title));
}
