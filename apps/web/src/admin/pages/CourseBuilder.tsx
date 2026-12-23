import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useParams } from "react-router";
import { api } from "../../api";
import { useCrumb } from "../Shell";
import { Button, Card, EmptyState, ErrorNote, PageHeader, RowMenu, Skeleton, StatusBadge, SUBJECT_NAMES, useFeedback, useLoad } from "../ui";
import { agesOf, type PickLesson } from "../lib/picker";
import { LessonPicker } from "./LessonPicker";

type Item = { lessonId: string; title: string; subject: string; status: string; section: string | null; ageMin: number | null; ageMax: number | null };
type Builder = { course: { id: string; title: string; subject: string | null }; items: Item[] };

/** One list of the course's lessons, a picker to add more, and the classes that get the course. */
export function CourseBuilder() {
  const { id = "" } = useParams();
  const built = useLoad<Builder>(`/api/admin/courses/${id}/builder`);
  const lib = useLoad<{ lessons: PickLesson[] }>("/api/admin/lessons");
  const { toast } = useFeedback();
  const isNew = (useLocation().state as { isNew?: boolean } | null)?.isNew === true;
  const [items, setItems] = useState<Item[]>([]);
  const [title, setTitle] = useState("");
  const [dirty, setDirty] = useState(false);
  const [picking, setPicking] = useState(isNew);
  const [dragging, setDragging] = useState<number | null>(null);
  const [over, setOver] = useState<number | null>(null);
  const [heading, setHeading] = useState<string | null>(null);
  useCrumb(built.data?.course.title);

  useEffect(() => { if (built.data) { setItems(built.data.items); setTitle(built.data.course.title); setDirty(false); } }, [built.data]);
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const taken = useMemo(() => new Set(items.map((i) => i.lessonId)), [items]);
  const change = (next: Item[]) => { setItems(next); setDirty(true); };
  const patch = (i: number, p: Partial<Item>) => change(items.map((x, k) => (k === i ? { ...x, ...p } : x)));
  /** Puts the lesson from place `from` at place `to`. */
  const move = (from: number, to: number) => { const n = [...items]; const [m] = n.splice(from, 1); n.splice(to, 0, m!); change(n); };
  const add = (picked: PickLesson[]) => {
    change([...items, ...picked.map((l) => ({ lessonId: l.id, title: l.title, subject: l.subject, status: l.status, section: null, ageMin: l.ageMin, ageMax: l.ageMax }))]);
    setPicking(false);
  };

  async function save() {
    try {
      await api(`/api/admin/courses/${id}/builder`, { method: "PUT", body: { title: title.trim() || undefined, items: items.map((i) => ({ lessonId: i.lessonId, section: i.section?.trim() || null })) } });
      toast("Course saved."); setDirty(false); await built.reload();
    } catch (e) { toast(e instanceof Error ? e.message : "Could not save.", true); }
  }

  if (built.loading && !built.data) return <Skeleton />;
  const addButton = <Button variant="primary" icon="plus" disabled={!lib.data} onClick={() => setPicking(true)}>Add lessons</Button>;
  return (
    <>
      <PageHeader title={<input className="a-input a-course-name" aria-label="Course name" value={title} onChange={(e) => { setTitle(e.target.value); setDirty(true); }} />}
        description="Add lessons, put them in order, then give the course to a class." />
      <ErrorNote error={built.error || lib.error} />
      <div className="a-grid split a-builder">
        <Card title={`Lessons (${items.length})`} actions={items.length > 0 ? addButton : undefined} flush>
          {items.length === 0 ? <EmptyState title="No lessons yet" action={addButton}>Tick all the lessons you want and add them together.</EmptyState> : (
            <ol className="a-course-list">
              {items.map((it, i) => (
                <li key={it.lessonId} className={over === i ? "over" : ""}
                  onDragOver={(e) => { e.preventDefault(); setOver(i); }} onDragLeave={() => setOver(null)}
                  onDrop={(e) => { e.preventDefault(); setOver(null); if (dragging !== null) move(dragging, i); setDragging(null); }}>
                  {(it.section !== null || heading === it.lessonId) && (
                    <input className="a-input a-course-heading" aria-label={`Heading above ${it.title}`} placeholder="Heading, for example Term 1" autoFocus={heading === it.lessonId}
                      value={it.section ?? ""} onChange={(e) => patch(i, { section: e.target.value })}
                      onBlur={() => { setHeading(null); if (it.section === "") patch(i, { section: null }); }} />
                  )}
                  <div className="a-course-row" draggable onDragStart={(e) => { e.dataTransfer.setData("text/plain", it.title); setDragging(i); }} onDragEnd={() => { setDragging(null); setOver(null); }}>
                    <b className="num">{i + 1}</b>
                    <div className="what">
                      <div className="a-cell-title">{it.title}</div>
                      <div className="a-cell-sub">{SUBJECT_NAMES[it.subject] ?? it.subject}{agesOf(it) ? ` · ages ${agesOf(it)}` : ""} {it.status !== "published" && <StatusBadge status={it.status} />}</div>
                    </div>
                    <div className="tools">
                      <Button size="sm" aria-label={`Move ${it.title} up`} disabled={i === 0} onClick={() => move(i, i - 1)}>↑</Button>
                      <Button size="sm" aria-label={`Move ${it.title} down`} disabled={i === items.length - 1} onClick={() => move(i, i + 1)}>↓</Button>
                      <RowMenu label={`Actions for ${it.title}`} items={[
                        { label: "Preview", onClick: () => window.open(`/admin/lessons/${it.lessonId}/preview`, "_blank", "noopener") },
                        it.section === null ? { label: "Add heading above", onClick: () => { setHeading(it.lessonId); patch(i, { section: "" }); } } : { label: "Remove heading", onClick: () => patch(i, { section: null }) },
                        { label: "Remove from course", danger: true, onClick: () => change(items.filter((_, k) => k !== i)) },
                      ]} />
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          )}
        </Card>
        <CourseClasses courseId={id} title={built.data?.course.title ?? ""} />
      </div>
      {dirty && (
        <div className="a-sticky-save" role="status">
          <span>Unsaved changes</span><span className="a-spacer" />
          <Button onClick={() => { if (built.data) { setItems(built.data.items); setTitle(built.data.course.title); setDirty(false); } }}>Undo</Button>
          <Button variant="primary" onClick={() => void save()}>Save course</Button>
        </div>
      )}
      {picking && lib.data && <LessonPicker lessons={lib.data.lessons} taken={taken} startSubject={built.data?.course.subject ?? ""} onAdd={add} onClose={() => setPicking(false)} />}
    </>
  );
}

/** Tick a class to give it this course. It saves straight away. */
function CourseClasses({ courseId, title }: { courseId: string; title: string }) {
  const classes = useLoad<{ classes: { id: string; name: string }[] }>("/api/admin/classes");
  const usage = useLoad<{ usage: { courseId: string; classId: string }[] }>("/api/admin/course-usage");
  const { toast, confirm } = useFeedback();
  const [busy, setBusy] = useState("");
  const has = new Set((usage.data?.usage ?? []).filter((u) => u.courseId === courseId).map((u) => u.classId));

  async function flip(c: { id: string; name: string }, on: boolean) {
    if (!on && !(await confirm({ title: `Take “${title}” away from ${c.name}?`, message: "The children in that class stop seeing it. Their scores are kept.", confirmLabel: "Take away", danger: true }))) return;
    setBusy(c.id);
    try { await api(`/api/admin/classes/${c.id}/courses/${courseId}`, { method: on ? "POST" : "DELETE" }); await usage.reload(); toast(on ? `${c.name} now has this course.` : `Taken away from ${c.name}.`); }
    catch (e) { toast(e instanceof Error ? e.message : "Could not change the class.", true); }
    finally { setBusy(""); }
  }

  return (
    <Card title="Classes with this course">
      <ErrorNote error={classes.error || usage.error} />
      {!classes.data || !usage.data ? <Skeleton rows={2} /> : classes.data.classes.length === 0 ? <p className="a-faint">No classes yet. <Link to="/admin/classes">Create one</Link>.</p> : (
        <div className="a-class-ticks">
          {classes.data.classes.map((c) => (
            <div key={c.id} className="a-row" style={{ justifyContent: "space-between", flexWrap: "nowrap" }}>
              <label className="a-check"><input type="checkbox" checked={has.has(c.id)} disabled={busy === c.id} onChange={(e) => void flip(c, e.target.checked)} /> {c.name}</label>
              {has.has(c.id) && <Link to={`/admin/classes/${c.id}`}>Unlock rules</Link>}
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
