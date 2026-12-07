import { useMemo, useState } from "react";
import { SUBJECTS } from "@lms/schema";
import { api } from "../../api";
import { LessonOutline } from "../LessonOutline";
import {
  ActionSheet, Badge, Button, Card, ChipRow, Icon, compare, Drawer, EmptyState, ErrorNote, LinkButton, PageHeader, RowMenu, SearchBox, Sheet, Skeleton, SortTh, StatusBadge,
  SUBJECT_NAMES, ago, useFeedback, useIsPhone, useLoad, useSort,
} from "../ui";

type LessonRow = {
  id: string; slug: string; title: string; subject: string; status: "draft" | "published" | "archived";
  version: number; unit: string | null; ageBand: string; ageMin: number | null; ageMax: number | null; tags: { id: string; kind: string; label: string }[]; questionCount: number; updatedAt: string | null;
  slots: { courseTitle: string; semester: number | null; week: number | null; classIds: string[] }[];
  /** Printable worksheet: ready, stale (the lesson changed since), none (not made yet) or ineligible (not in a published course). */
  worksheet: { state: "ready" | "stale" | "none" | "ineligible"; pages: number | null; questions: number | null; updatedAt: string | null };
};

export function Lessons() {
  const lessons = useLoad<{ lessons: LessonRow[]; classes: { id: string; name: string }[] }>("/api/admin/lessons");
  const { toast, confirm } = useFeedback();
  const [q, setQ] = useState("");
  const [subject, setSubject] = useState("");
  const [status, setStatus] = useState("");
  const [cls, setCls] = useState("");
  const [tag, setTag] = useState("");
  const [age, setAge] = useState("");
  const [sheet, setSheet] = useState("");
  const [tagFor, setTagFor] = useState<LessonRow | null>(null);
  const tagList = useLoad<{ tags: { id: string; kind: string; label: string }[] }>("/api/admin/tags");
  const [outline, setOutline] = useState<LessonRow | null>(null);
  const sort = useSort<"title" | "subject" | "updated">("subject");
  const phone = useIsPhone();
  const [limit, setLimit] = useState(30);
  const [actionsFor, setActionsFor] = useState<LessonRow | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const rows = useMemo(() => {
    const list = (lessons.data?.lessons ?? []).filter((l) =>
      (!q || `${l.title} ${l.unit ?? ""}`.toLowerCase().includes(q.toLowerCase())) && (!subject || l.subject === subject) && (status ? l.status === status : l.status !== "archived") && (!tag || l.tags.some((t) => t.id === tag)) && (!sheet || l.worksheet.state === sheet) && (!age || (l.ageMin !== null && l.ageMax !== null && Number(age) >= l.ageMin && Number(age) <= l.ageMax)) &&
      (!cls ? true : l.slots.some((s) => s.classIds.includes(cls))));
    const val = (l: LessonRow) => (sort.key === "title" ? l.title : sort.key === "subject" ? `${SUBJECT_NAMES[l.subject] ?? l.subject}${l.title}` : l.updatedAt);
    return list.sort((a, b) => compare(val(a), val(b)) * sort.dir);
  }, [lessons.data, q, subject, status, tag, sheet, age, cls, sort.key, sort.dir]);

  async function setLessonStatus(l: LessonRow, next: LessonRow["status"]) {
    if (next === "archived" && l.slots.length > 0 && !(await confirm({ title: `Archive “${l.title}”?`, message: `It is in ${l.slots.length} course${l.slots.length === 1 ? "" : "s"}. Children will stop seeing it, but their scores are kept and you can restore it any time.`, confirmLabel: "Archive", danger: true }))) return;
    try { await api(`/api/admin/lessons/${l.id}`, { method: "PATCH", body: { status: next } }); toast(`"${l.title}" is now ${next}.`); await lessons.reload(); }
    catch (e) { toast(e instanceof Error ? e.message : "Could not update the lesson.", true); }
  }
  async function copySource(l: LessonRow) {
    try {
      const r = await api<{ lesson: { file: unknown } }>(`/api/admin/lessons/${l.id}`);
      await navigator.clipboard.writeText(JSON.stringify(r.lesson.file, null, 2));
      toast("Lesson JSON copied. Paste it to Claude to change it, then import the new version.");
    } catch { toast("Could not copy the lesson.", true); }
  }

  const download = (l: LessonRow, file: "worksheet.pdf" | "answers.pdf") => { window.location.assign(`/api/admin/lessons/${l.id}/${file}`); };
  const previewSheet = (l: LessonRow) => { window.open(`/api/admin/lessons/${l.id}/worksheet`, "_blank", "noopener"); };

  const all = lessons.data?.lessons ?? [];
  const shown = rows.slice(0, limit);
  const lessonItems = (l: LessonRow) => [
    { label: "Preview", onClick: () => window.open(`/admin/lessons/${l.id}/preview`, "_blank", "noopener") },
    { label: "Edit", to: `/admin/lessons/${l.id}/edit` },
    { label: "Outline", onClick: () => setOutline(l) },
    { label: "Videos", to: `/admin/lessons/${l.id}/videos` },
    { label: l.tags.length ? "Edit tags" : "Add tags", onClick: () => setTagFor(l) },
    ...(l.worksheet.state === "ready" || l.worksheet.state === "stale" ? [{ label: "Download worksheet (PDF)", onClick: () => download(l, "worksheet.pdf") }, { label: "Download answer key (PDF)", onClick: () => download(l, "answers.pdf") }] : []),
    ...(l.status !== "published" ? [{ label: "Publish", onClick: () => void setLessonStatus(l, "published") }] : [{ label: "Unpublish", onClick: () => void setLessonStatus(l, "draft") }]),
    ...(l.status !== "archived" ? [{ label: "Archive", danger: true, onClick: () => void setLessonStatus(l, "archived") }] : [{ label: "Restore as draft", onClick: () => void setLessonStatus(l, "draft") }]),
    { label: "Copy JSON", onClick: () => void copySource(l) },
  ];
  const sheetCounts = { ready: all.filter((l) => l.worksheet.state === "ready").length, stale: all.filter((l) => l.worksheet.state === "stale").length, none: all.filter((l) => l.worksheet.state === "none").length };
  return (
    <>
      <PageHeader title="Lessons" description="Everything you have imported from Claude. Publish a lesson to make it available to its classes." actions={<LinkButton to="/admin/lessons/import" variant="primary" icon="plus">Import lesson</LinkButton>} />
      <ErrorNote error={lessons.error} />
      <Card flush>
        {phone && (
          <div className="a-toolbar" style={{ flexDirection: "column", alignItems: "stretch", overflow: "visible" }}>
            <div className="a-row" style={{ flexWrap: "nowrap" }}>
              <div className="a-search" style={{ flex: 1 }}><Icon name="search" /><input className="a-input" type="search" aria-label="Search lessons" placeholder="Search lessons" value={q} onChange={(e) => { setQ(e.target.value); setLimit(30); }} /></div>
              <Button icon="settings" aria-label="More filters" onClick={() => setFiltersOpen(true)} />
            </div>
            <ChipRow label="Subject" value={subject as never} onChange={(v) => { setSubject(v); setLimit(30); }} options={SUBJECTS.map((s) => ({ id: s, label: SUBJECT_NAMES[s] ?? s }))} />
            <ChipRow label="Status" value={status as never} onChange={(v) => { setStatus(v); setLimit(30); }} options={[{ id: "published", label: "Published" }, { id: "draft", label: "Draft" }, { id: "archived", label: "Archived" }]} />
            <span className="a-faint">{rows.length} of {all.length} lessons</span>
          </div>
        )}
        {!phone && <div className="a-toolbar">
          <SearchBox value={q} onChange={setQ} placeholder="Search lessons" />
          <select className="a-select" aria-label="Subject" value={subject} onChange={(e) => setSubject(e.target.value)}>
            <option value="">All subjects</option>{SUBJECTS.map((s) => <option key={s} value={s}>{SUBJECT_NAMES[s]}</option>)}
          </select>
          <select className="a-select" aria-label="Status" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">Not archived</option><option value="published">Published</option><option value="draft">Draft</option><option value="archived">Archived only</option>
          </select>
          <select className="a-select" aria-label="Tag" value={tag} onChange={(e) => setTag(e.target.value)}>
            <option value="">Any tag</option>{(tagList.data?.tags ?? []).map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
          </select>
          <select className="a-select" aria-label="Age" value={age} onChange={(e) => setAge(e.target.value)}>
            <option value="">Any age</option>{[5, 6, 7, 8, 9, 10, 11].map((n) => <option key={n} value={n}>Age {n}</option>)}
          </select>
          <select className="a-select" aria-label="Worksheet" value={sheet} onChange={(e) => setSheet(e.target.value)}>
            <option value="">Worksheet: any</option><option value="ready">Worksheet ready</option><option value="stale">Worksheet out of date</option><option value="none">Worksheet not made yet</option>
          </select>
          <select className="a-select" aria-label="Class" value={cls} onChange={(e) => setCls(e.target.value)}>
            <option value="">All classes</option>{(lessons.data?.classes ?? []).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <span className="a-spacer" /><span className="a-faint">{rows.length} of {all.length} · worksheets: {sheetCounts.ready} ready, {sheetCounts.stale} out of date, {sheetCounts.none} not made yet</span>
        </div>}
        {lessons.loading && !lessons.data ? <Skeleton /> : rows.length === 0 ? (
          <EmptyState title={all.length === 0 ? "No lessons yet" : "No lessons match"} action={all.length === 0 ? <LinkButton to="/admin/lessons/import" variant="primary" icon="plus">Import your first lesson</LinkButton> : undefined}>
            {all.length === 0 ? "Ask Claude to write a lesson in the LMS format, then paste the JSON here." : "Try different filters."}
          </EmptyState>
        ) : phone ? (
          <>
            <ul className="a-list">{shown.map((l) => (
              <li key={l.id} style={{ padding: 0 }}>
                <button type="button" className="a-lesson-row" onClick={() => setActionsFor(l)} aria-label={`Actions for ${l.title}`}>
                  <span style={{ minWidth: 0 }}>
                    <span className="a-cell-title" style={{ display: "block" }}>{l.title}</span>
                    <span className="a-cell-sub">{SUBJECT_NAMES[l.subject] ?? l.subject} · ages {l.ageMin !== null ? `${l.ageMin}-${l.ageMax}` : l.ageBand} · {l.questionCount} Qs · {ago(l.updatedAt)}</span>
                  </span>
                  <StatusBadge status={l.status} />
                </button>
              </li>
            ))}</ul>
            {rows.length > shown.length && <div className="a-card-body"><Button onClick={() => setLimit((n) => n + 30)}>Show 30 more ({rows.length - shown.length} left)</Button></div>}
          </>
        ) : (
          <div className="a-table-wrap"><table className="a-table">
            <thead><tr><SortTh label="Lesson" k="title" sort={sort} /><SortTh label="Subject" k="subject" sort={sort} /><th>Status</th><th className="num">Qs</th><th>Placement</th><SortTh label="Updated" k="updated" sort={sort} /><th /></tr></thead>
            <tbody>{shown.map((l) => (
              <tr key={l.id}>
                <td><div className="a-cell-title">{l.title}</div><div className="a-cell-sub">v{l.version} · ages {l.ageMin !== null ? `${l.ageMin}-${l.ageMax}` : l.ageBand}{l.unit ? ` · ${l.unit}` : ""}</div><div className="a-row" style={{ gap: 4, marginTop: 4 }}>{l.tags.map((t) => <Badge key={t.id} plain>{t.label}</Badge>)}<button type="button" className="a-btn sm ghost" onClick={() => setTagFor(l)}>{l.tags.length ? "Edit tags" : "+ Tags"}</button></div></td>
                <td>{SUBJECT_NAMES[l.subject] ?? l.subject}</td>
                <td><StatusBadge status={l.status} /></td>
                <td className="num">{l.questionCount}</td>
                <td>{l.slots.length === 0 ? <span className="a-faint">Not in a course</span> : l.slots.map((s, i) => <div key={i}>{s.courseTitle} </div>)}</td>
                <td className="a-muted">{ago(l.updatedAt)}</td>
                <td className="actions"><div className="a-row" style={{ flexWrap: "nowrap", justifyContent: "flex-end" }}>
                  <LinkButton to={`/admin/lessons/${l.id}/preview`} size="sm" newWindow>Preview</LinkButton>
                  <LinkButton to={`/admin/lessons/${l.id}/edit`} size="sm">Edit</LinkButton>
                  <Button size="sm" onClick={() => setOutline(l)}>Outline</Button>
                  <LinkButton to={`/admin/lessons/${l.id}/videos`} size="sm">Videos</LinkButton>
                  {l.worksheet.state === "ready" || l.worksheet.state === "stale"
                    ? <Button size="sm" icon="download" onClick={() => download(l, "worksheet.pdf")} title={l.worksheet.state === "stale" ? "The lesson changed after this worksheet was made. It still downloads; ask Claude to make a new one." : `${l.worksheet.pages} page${l.worksheet.pages === 1 ? "" : "s"}, ${l.worksheet.questions} questions`}>{l.worksheet.state === "stale" ? "Worksheet (out of date)" : "Worksheet"}</Button>
                    : <Button size="sm" disabled title={l.worksheet.state === "none" ? "No worksheet yet. Ask Claude to make it." : "Worksheets are made for lessons in a published course."}>{l.worksheet.state === "none" ? "Worksheet not made yet" : "No worksheet"}</Button>}
                  {l.status !== "published" && <Button size="sm" variant="primary" onClick={() => void setLessonStatus(l, "published")}>Publish</Button>}
                  <RowMenu label={`Actions for ${l.title}`} items={[
                    ...(l.worksheet.state === "ready" || l.worksheet.state === "stale" ? [{ label: "Download worksheet (PDF)", onClick: () => download(l, "worksheet.pdf") }, { label: "Download answer key (PDF)", onClick: () => download(l, "answers.pdf") }] : []),
                    { label: "Preview worksheet", onClick: () => previewSheet(l) },
                    ...(l.status === "published" ? [{ label: "Unpublish", onClick: () => void setLessonStatus(l, "draft") }] : []),
                    ...(l.status !== "archived" ? [{ label: "Archive", onClick: () => void setLessonStatus(l, "archived") }] : [{ label: "Restore as draft", onClick: () => void setLessonStatus(l, "draft") }]),
                    { label: "Copy JSON", onClick: () => void copySource(l) },
                  ]} />
                </div></td>
              </tr>
            ))}</tbody>
          </table>{rows.length > shown.length && <div className="a-card-body"><Button onClick={() => setLimit((n) => n + 30)}>Show 30 more ({rows.length - shown.length} left)</Button></div>}</div>
        )}
      </Card>
      {actionsFor && <ActionSheet title={actionsFor.title} items={lessonItems(actionsFor)} onClose={() => setActionsFor(null)} />}
      {filtersOpen && (
        <Sheet title="Filters" onClose={() => setFiltersOpen(false)}>
          <div className="a-card-body">
            <label className="a-field"><span className="lab">Tag</span><select className="a-select" value={tag} onChange={(e) => setTag(e.target.value)}><option value="">Any tag</option>{(tagList.data?.tags ?? []).map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}</select></label>
            <label className="a-field"><span className="lab">Age</span><select className="a-select" value={age} onChange={(e) => setAge(e.target.value)}><option value="">Any age</option>{[5, 6, 7, 8, 9, 10, 11].map((n) => <option key={n} value={n}>Age {n}</option>)}</select></label>
            <label className="a-field"><span className="lab">Worksheet</span><select className="a-select" value={sheet} onChange={(e) => setSheet(e.target.value)}><option value="">Any</option><option value="ready">Ready</option><option value="stale">Out of date</option><option value="none">Not made yet</option></select></label>
            <label className="a-field"><span className="lab">Class</span><select className="a-select" value={cls} onChange={(e) => setCls(e.target.value)}><option value="">All classes</option>{(lessons.data?.classes ?? []).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
            <Button variant="primary" onClick={() => setFiltersOpen(false)}>Show {rows.length} lessons</Button>
          </div>
        </Sheet>
      )}
      {tagFor && <TagEditor lesson={tagFor} all={tagList.data?.tags ?? []} onClose={() => setTagFor(null)} onSaved={async () => { setTagFor(null); await Promise.all([lessons.reload(), tagList.reload()]); }} />}
      {outline && <Drawer title={`What “${outline.title}” teaches`} onClose={() => setOutline(null)} footer={<Button onClick={() => setOutline(null)}>Close</Button>}><LessonOutline lessonId={outline.id} /></Drawer>}
    </>
  );
}

function TagEditor({ lesson, all, onClose, onSaved }: { lesson: LessonRow; all: { id: string; kind: string; label: string }[]; onClose: () => void; onSaved: () => void | Promise<void> }) {
  const { toast } = useFeedback();
  const [picked, setPicked] = useState(new Set(lesson.tags.map((t) => t.id)));
  const [fresh, setFresh] = useState("");
  const flip = (id: string) => setPicked((p) => { const n = new Set(p); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  async function save() {
    try {
      const ids = [...picked];
      if (fresh.trim()) ids.push((await api<{ id: string }>("/api/admin/tags", { method: "POST", body: { kind: "custom", label: fresh.trim() } })).id);
      await api(`/api/admin/lessons/${lesson.id}/tags`, { method: "PUT", body: { tagIds: ids } });
      toast("Tags saved."); await onSaved();
    } catch (e) { toast(e instanceof Error ? e.message : "Could not save tags.", true); }
  }
  return (
    <Drawer title={`Tags for “${lesson.title}”`} onClose={onClose} footer={<><Button onClick={onClose}>Cancel</Button><Button variant="primary" onClick={() => void save()}>Save tags</Button></>}>
      <div className="a-row" style={{ gap: 6 }}>
        {all.map((t) => <button type="button" key={t.id} className={"a-btn sm " + (picked.has(t.id) ? "primary" : "")} aria-pressed={picked.has(t.id)} onClick={() => flip(t.id)}>{t.label}</button>)}
        {all.length === 0 && <span className="a-faint">No tags yet. Add the first one below.</span>}
      </div>
      <input className="a-input" style={{ marginTop: 16 }} placeholder="New tag, for example Fractions" value={fresh} onChange={(e) => setFresh(e.target.value)} aria-label="New tag" />
    </Drawer>
  );
}
