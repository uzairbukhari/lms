import { useEffect, useMemo, useRef, useState } from "react";
import { SUBJECTS } from "@lms/schema";
import { Button, ChipRow, Modal, SearchBox, StatusBadge, SUBJECT_NAMES } from "../ui";
import { agesIn, pickGroups, type PickLesson } from "../lib/picker";

/** Tick as many lessons as you like, then add them in one go. They arrive in topic order. */
export function LessonPicker({ lessons, taken, startSubject, onAdd, onClose }: {
  lessons: PickLesson[]; taken: Set<string>; startSubject: string; onAdd: (picked: PickLesson[]) => void; onClose: () => void;
}) {
  const [q, setQ] = useState("");
  const [subject, setSubject] = useState(startSubject);
  const [age, setAge] = useState("");
  const [unusedOnly, setUnusedOnly] = useState(false);
  const [picked, setPicked] = useState<Set<string>>(new Set());
  const groups = useMemo(() => pickGroups(lessons, taken, { q, subject, age, unusedOnly }), [lessons, taken, q, subject, age, unusedOnly]);
  const shown = groups.reduce((n, g) => n + g.lessons.length, 0);
  const ages = useMemo(() => agesIn(lessons), [lessons]);

  const set = (ids: string[], on: boolean) => setPicked((p) => { const n = new Set(p); for (const id of ids) if (on) n.add(id); else n.delete(id); return n; });
  // In the order on screen (teaching order), including ticks that a later filter has hidden.
  const add = () => onAdd(pickGroups(lessons, taken, { q: "", subject: "", age: "", unusedOnly: false }).flatMap((g) => g.lessons).filter((l) => picked.has(l.id)));

  return (
    <Modal wide title="Add lessons" onClose={onClose} footer={<>
      <span className="a-faint a-pick-count" aria-live="polite">{picked.size} ticked</span>
      <Button onClick={onClose}>Cancel</Button>
      <Button variant="primary" disabled={picked.size === 0} onClick={add}>{picked.size ? `Add ${picked.size} ${picked.size === 1 ? "lesson" : "lessons"}` : "Add lessons"}</Button>
    </>}>
      <div className="a-pick-filters">
        <SearchBox value={q} onChange={setQ} placeholder="Search by name, topic or course" />
        <ChipRow label="Subject" value={subject as never} onChange={setSubject} options={SUBJECTS.map((s) => ({ id: s, label: SUBJECT_NAMES[s] ?? s }))} />
        <div className="a-row">
          <ChipRow label="Age" value={age as never} onChange={setAge} options={ages.map((a) => ({ id: String(a), label: `Age ${a}` }))} />
          <label className="a-check"><input type="checkbox" checked={unusedOnly} onChange={(e) => setUnusedOnly(e.target.checked)} /> Only lessons not in any course</label>
        </div>
      </div>
      {shown === 0 && <p className="a-faint" style={{ padding: "24px 0", textAlign: "center" }}>No lessons match. Try clearing a filter.</p>}
      {groups.map((g) => {
        const ids = g.lessons.map((l) => l.id);
        const ticked = ids.filter((id) => picked.has(id)).length;
        return (
          <section key={g.key} className="a-pick-group">
            <label className="a-pick-head">
              <GroupBox all={ticked === ids.length} some={ticked > 0} onChange={(on) => set(ids, on)} />
              <span>{SUBJECT_NAMES[g.subject] ?? g.subject}{g.ages ? ` · ages ${g.ages}` : ""}</span>
              <span className="a-faint">{ticked ? `${ticked} of ${ids.length}` : ids.length}</span>
            </label>
            <ul>
              {g.lessons.map((l) => (
                <li key={l.id} className={picked.has(l.id) ? "on" : ""}>
                  <label>
                    <input type="checkbox" checked={picked.has(l.id)} onChange={(e) => set([l.id], e.target.checked)} />
                    <span style={{ minWidth: 0 }}>
                      <span className="a-cell-title">{l.title}</span> {l.status !== "published" && <StatusBadge status={l.status} />}
                      <span className="a-cell-sub">{[l.unit, l.slots.length ? `In ${l.slots.map((s) => s.courseTitle).join(", ")}` : "Not in a course"].filter(Boolean).join(" · ")}</span>
                    </span>
                  </label>
                  <a className="a-pick-preview" href={`/admin/lessons/${l.id}/preview`} target="_blank" rel="noopener" aria-label={`Preview ${l.title}`}>Preview</a>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </Modal>
  );
}

/** The tick box beside a group: ticks or clears the whole group, and shows a dash when only some are ticked. */
function GroupBox({ all, some, onChange }: { all: boolean; some: boolean; onChange: (on: boolean) => void }) {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => { if (ref.current) ref.current.indeterminate = some && !all; }, [some, all]);
  return <input ref={ref} type="checkbox" checked={all} onChange={(e) => onChange(e.target.checked)} />;
}
