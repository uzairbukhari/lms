import { useState } from "react";
import { api } from "../../api";
import { Card, EmptyState, ErrorNote, PageHeader, Skeleton, useLoad } from "../ui";

type TodayData = {
  students: {
    id: string; name: string;
    partsToday: { topic: string; part: string }[];
    quizzesToday: { topic: string; percent: number | null; mode: string }[];
    rememberDone: boolean;
    alerts: { kind: string; text: string }[];
    nextLocked: { lessonId: string; title: string } | null;
  }[];
};

/** Today at a glance: what each child did, who needs a look, and a one-click way to open the next topic early. */
export function Today() {
  const today = useLoad<TodayData>("/api/admin/today");
  const [opened, setOpened] = useState<Record<string, string>>({});
  async function openEarly(userId: string, lessonId: string, title: string) {
    try {
      await api("/api/admin/path-unlocks", { method: "POST", body: { lessonId, userId } });
      setOpened((o) => ({ ...o, [userId]: title }));
    } catch { setOpened((o) => ({ ...o, [userId]: "" })); }
  }
  const students = today.data?.students ?? [];
  return (
    <>
      <PageHeader title="Today" description="What each child did today, who needs a look, and the next topic you can open early." />
      <ErrorNote error={today.error} />
      {today.loading ? <Skeleton rows={4} /> : students.length === 0 ? <EmptyState title="No students in a class yet" /> : students.map((s) => {
        const busy = s.partsToday.length + s.quizzesToday.length > 0 || s.rememberDone;
        return (
          <Card key={s.id}>
            <h3>{s.name}</h3>
            {!busy ? <p>No learning yet today.</p> : (
              <ul>
                {s.partsToday.map((p, i) => <li key={`p${i}`}>Finished {p.part} ({p.topic})</li>)}
                {s.quizzesToday.map((q, i) => <li key={`q${i}`}>{q.mode === "practice" ? "Practised" : "Took"} the {q.topic} quiz{q.percent === null ? "" : `: ${q.percent}%`}</li>)}
                {s.rememberDone && <li>Did the Remember round</li>}
              </ul>
            )}
            {s.alerts.length > 0 && <ul>{s.alerts.map((a, i) => <li key={i}><b>Look at:</b> {a.text}</li>)}</ul>}
            {s.nextLocked && (opened[s.id] === undefined
              ? <button className="a-btn" onClick={() => void openEarly(s.id, s.nextLocked!.lessonId, s.nextLocked!.title)}>Open "{s.nextLocked.title}" early for {s.name}</button>
              : <p className="a-note">{opened[s.id] ? `Opened "${opened[s.id]}" for ${s.name}.` : "Could not open it. Try again."}</p>)}
          </Card>
        );
      })}
    </>
  );
}
