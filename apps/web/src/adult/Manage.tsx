import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router";
import type { Manifest } from "@lms/schema/adult";
import { api, ApiError } from "../api";
import { useLoad } from "./context";
import { PROMPT, TEMPLATE } from "./template";
import { Btn, BtnLink, Dialog, PageState, plural } from "./ui";

type Problem = { file: string; line: number; message: string };
type Report = { problems: Problem[]; lessons?: number; questions?: number; slug?: string; title?: string };
type Bundle = { manifest: unknown; files: Record<string, string> };

function download(name: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: "application/json" }));
  Object.assign(document.createElement("a"), { href: url, download: name }).click();
  URL.revokeObjectURL(url);
}

/** Either one bundle file, or course.json together with its .md lesson files. */
async function readFiles(list: File[]): Promise<Bundle> {
  const texts = await Promise.all(list.map(async (f) => [f.name, await f.text()] as const));
  const json = texts.find(([n]) => n.endsWith(".json"));
  if (!json) throw new Error("Choose course.json as well as the lesson files, or a single course bundle.");
  let parsed: unknown;
  try { parsed = JSON.parse(json[1]); } catch { throw new Error(`${json[0]} is not valid JSON.`); }
  const md = texts.filter(([n]) => n.endsWith(".md"));
  if (!md.length && parsed && typeof parsed === "object" && "manifest" in parsed && "files" in parsed) return parsed as Bundle;
  return { manifest: parsed, files: Object.fromEntries(md.map(([n, t]) => [n.replace(/\.md$/, ""), t])) };
}

const Problems = ({ items }: { items: Problem[] }) => (
  <div className="sx-problems" role="alert"><p><b>{plural(items.length, "problem")} to fix. Nothing was saved.</b></p><ul>{items.map((p, i) => <li key={i}><code>{p.file}:{p.line}</code> {p.message}</li>)}</ul></div>
);

export function Manage() {
  useEffect(() => { document.title = "Manage courses · Study"; }, []);
  const { data, error, reload } = useLoad<{ courses: { slug: string; title: string; source: "builtin" | "custom" | "edited"; lessons: number; live: boolean; draft: boolean }[] }>("/manage/courses");
  const [adding, setAdding] = useState(false);
  const [removing, setRemoving] = useState<{ slug: string; title: string; source: string } | null>(null);
  const [message, setMessage] = useState("");
  if (!data) return <PageState error={error} onRetry={() => void reload()} />;
  const act = async (f: () => Promise<unknown>, done: string) => { try { await f(); setMessage(done); await reload(); } catch (e) { setMessage(e instanceof Error ? e.message : "That did not work."); } };
  return (
    <main className="sx-wrap">
      <header className="sx-head"><h1>Manage courses</h1><Btn kind="primary" icon="manage" onClick={() => setAdding(true)}>Add a course</Btn></header>
      {message && <p role="status" className="sx-flash">{message}</p>}
      <div className="sx-scroll"><table className="sx-table manage"><thead><tr><th>Course</th><th>Lessons</th><th>Status</th><th /></tr></thead><tbody>{data.courses.map((c) => (
        <tr key={c.slug}>
          <td><Link to={`/adult/manage/${c.slug}`}><b>{c.title}</b></Link><br /><small>{c.slug}</small></td><td>{c.lessons}</td>
          <td>{!c.live ? "Draft, not visible yet" : c.source === "builtin" ? "Built in" : c.source === "edited" ? "Built in, edited here" : "Published"}</td>
          <td className="acts">
            {c.draft && <Btn kind="primary" onClick={() => void act(() => api(`/api/adult/manage/courses/${c.slug}/publish`, { method: "POST" }), `${c.title} is published.`)}>Publish</Btn>}
            <Btn onClick={() => void act(async () => { const r = await api<Bundle>(`/api/adult/manage/courses/${c.slug}`); download(`${c.slug}.course.json`, JSON.stringify({ manifest: r.manifest, files: r.files }, null, 1)); }, "Downloaded.")}>Download</Btn>
            {c.source !== "builtin" && <Btn kind="danger" onClick={() => setRemoving(c)}>{c.source === "edited" ? "Undo edits" : "Delete"}</Btn>}
          </td>
        </tr>
      ))}</tbody></table></div>
      {adding && <AddCourse onClose={() => setAdding(false)} onSaved={async (t, published) => { setAdding(false); setMessage(published ? `${t} is published.` : `${t} is saved as a draft.`); await reload(); }} />}
      {removing && <Dialog title={removing.source === "edited" ? "Undo your edits?" : `Delete ${removing.title}?`} onClose={() => setRemoving(null)}>
        <p>{removing.source === "edited" ? "The course goes back to the built-in version. Everyone's progress is kept." : "The course's lessons are deleted for both of you. Download it first if you might want it again."}</p>
        <div className="sx-row"><Btn kind="danger" onClick={() => { const r = removing; setRemoving(null); void act(() => api(`/api/adult/manage/courses/${r.slug}`, { method: "DELETE" }), r.source === "edited" ? "Edits undone." : `${r.title} is deleted.`); }}>{removing.source === "edited" ? "Undo edits" : "Delete course"}</Btn><Btn onClick={() => setRemoving(null)}>Keep it</Btn></div>
      </Dialog>}
    </main>
  );
}

function AddCourse({ onClose, onSaved }: { onClose: () => void; onSaved: (title: string, published: boolean) => void }) {
  const [bundle, setBundle] = useState<Bundle | null>(null);
  const [paste, setPaste] = useState("");
  const [report, setReport] = useState<Report | null>(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  async function check(b: Bundle) {
    setBundle(b); setError(""); setReport(null);
    try { setReport(await api<Report>("/api/adult/manage/validate", { body: b })); } catch (e) { setError(e instanceof Error ? e.message : "Could not check the course."); }
  }
  async function save(publish: boolean) {
    try { const r = await api<Report>("/api/adult/manage/courses", { body: { ...bundle, publish } }); onSaved(r.title ?? "The course", publish); } catch (e) { setError(e instanceof Error ? e.message : "Could not save."); }
  }
  return (
    <Dialog title="Add a course" onClose={onClose} wide>
      <ol className="sx-steps">
        <li><b>Write it.</b> Start from the template, or copy the instructions into Claude with your topic and it will write the course in the right format.
          <div className="sx-row"><Btn onClick={() => download("template.course.json", JSON.stringify(TEMPLATE, null, 1))}>Download template</Btn><Btn onClick={() => void navigator.clipboard.writeText(PROMPT).then(() => setCopied(true)).catch(() => setError("Copying was blocked by the browser."))}>{copied ? "Copied" : "Copy instructions for Claude"}</Btn></div></li>
        <li><b>Bring it in.</b> Choose one bundle (.json), or course.json together with its .md lessons.
          <input type="file" multiple accept=".json,.md" aria-label="Course files" onChange={(e) => { const f = [...(e.target.files ?? [])]; if (f.length) readFiles(f).then(check).catch((x: Error) => { setReport(null); setError(x.message); }); }} />
          <details><summary>Or paste a bundle</summary><textarea className="sx-notes code" aria-label="Course bundle" value={paste} onChange={(e) => setPaste(e.target.value)} /><Btn disabled={!paste.trim()} onClick={() => { try { const b = JSON.parse(paste.replace(/^```\w*\n|\n```\s*$/g, "")) as Bundle; void check(b); } catch { setError("That is not valid JSON."); } }}>Check it</Btn></details></li>
        <li><b>Check and publish.</b>
          {error && <p className="sx-error" role="alert">{error}</p>}
          {report && (report.problems.length ? <Problems items={report.problems} /> : <><p role="status">{report.title}: {plural(report.lessons!, "lesson")}, {plural(report.questions!, "question")}. No problems found.</p><div className="sx-row"><Btn kind="primary" onClick={() => void save(true)}>Publish</Btn><Btn onClick={() => void save(false)}>Save as draft</Btn></div></>)}
        </li>
      </ol>
    </Dialog>
  );
}

/** Edit a course's lesson files in the browser, with the same checks as an import. */
export function ManageCourse() {
  const { course = "" } = useParams();
  const { data, error, reload } = useLoad<Bundle & { source: string }>(`/manage/courses/${course}`);
  const manifest = data?.manifest as Manifest | undefined;
  const ids = useMemo(() => manifest?.stages.flatMap((s) => s.lessons) ?? [], [manifest]);
  const [open, setOpen] = useState<string | null>(null);
  const [text, setText] = useState("");
  const [stage, setStage] = useState("");
  const [fresh, setFresh] = useState("");
  const [problems, setProblems] = useState<Problem[]>([]);
  const [msg, setMsg] = useState("");
  if (!data || !manifest) return <PageState error={error} onRetry={() => void reload()} />;
  const load = (id: string, body: string) => { setOpen(id); setText(body); setProblems([]); setMsg(""); };
  const dirty = open !== null && text !== (data.files[open] ?? "");
  async function save() {
    setProblems([]); setMsg("");
    try {
      await api(`/api/adult/manage/courses/${course}/lessons/${open}`, { method: "PUT", body: { body: text, ...(stage ? { stage } : {}) } });
      setMsg("Saved."); await reload();
    } catch (e) {
      if (e instanceof ApiError && Array.isArray(e.body.problems)) setProblems(e.body.problems as Problem[]);
      else setMsg(e instanceof Error ? e.message : "Could not save.");
    }
  }
  return (
    <main className="sx-wrap wide">
      <header className="sx-head"><div><Link className="soft" to="/adult/manage">Manage courses</Link><h1>{manifest.title}</h1></div><BtnLink to={`/adult/courses/${course}`}>Open the course</BtnLink></header>
      <div className="sx-editor">
        <nav aria-label="Lessons">{manifest.stages.map((s) => <div key={s.id}><h2>{s.title}</h2>{s.lessons.map((id) => <button key={id} type="button" className={open === id ? "on" : ""} disabled={dirty && open !== id} title={dirty && open !== id ? "Save or discard your changes first" : undefined} onClick={() => { setStage(""); load(id, data.files[id] ?? ""); }}>{/^title:\s*(.*)$/m.exec(data.files[id] ?? "")?.[1] ?? id}</button>)}</div>)}
          <form className="new" onSubmit={(e) => { e.preventDefault(); const id = fresh.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); if (!id || ids.includes(id)) { setMsg("Choose a new, different name."); return; } setStage(stage || manifest.stages[0]!.id); load(id, TEMPLATE.files["first-lesson"]!.replace(/^title: .*$/m, `title: ${fresh.trim()}`)); setFresh(""); }}>
            <h2>New lesson</h2><input className="sx-input" aria-label="New lesson title" placeholder="Title" value={fresh} onChange={(e) => setFresh(e.target.value)} />
            <select className="sx-input" aria-label="Stage" value={stage || manifest.stages[0]!.id} onChange={(e) => setStage(e.target.value)}>{manifest.stages.map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}</select><Btn type="submit" disabled={dirty || !fresh.trim()}>Write it</Btn>
          </form>
        </nav>
        {open === null ? <div className="sx-empty"><p>Choose a lesson to edit. Changes go live when you save, after the format is checked.</p></div> : (
          <section>
            <textarea className="sx-notes code" dir="auto" spellCheck={false} aria-label={`Source of ${open}`} value={text} onChange={(e) => setText(e.target.value)} />
            <div className="sx-row"><Btn kind="primary" disabled={!dirty} onClick={() => void save()}>Save</Btn><Btn disabled={!dirty} onClick={() => setText(data.files[open] ?? "")}>Discard changes</Btn>{ids.includes(open) && !dirty && <BtnLink to={`/adult/courses/${course}/${open}`}>View lesson</BtnLink>}<span role="status">{msg}</span></div>
            {problems.length > 0 && <Problems items={problems} />}
          </section>
        )}
      </div>
    </main>
  );
}
