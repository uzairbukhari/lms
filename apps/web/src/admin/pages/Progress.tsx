import { useState } from "react";
import { api } from "../../api";
import { Card, EmptyState, ErrorNote, PageHeader, Skeleton, useLoad } from "../ui";

type Digest = {
  students: { id: string; name: string; partsFinished: number; quizzes: number; averagePercent: number | null; newKeepsakes: string[]; mastery: { mastered: number; gotIt: number; gettingThere: number; trying: number }; alerts: { kind: string; text: string }[] }[];
  email: { configured: boolean };
};
type MapData = { students: { id: string; name: string }[]; topics: { lessonId: string; title: string; subject: string; parts: { subId: string; title: string }[] }[]; cells: Record<string, Record<string, { level: number; label: string }>> };

const SHADE = ["#eef0f3", "#fde7c8", "#fcd34d", "#86efac", "#22c55e"];
const LETTER = ["", "T", "G", "✓", "★"];

/** This week at a glance: who needs a look, and a heatmap of how well each part is known. Words as well as colour. */
export function Progress() {
  const digest = useLoad<Digest>("/api/admin/digest");
  const map = useLoad<MapData>("/api/admin/mastery-map");
  const [note, setNote] = useState("");
  async function send() {
    try {
      const r = await api<{ sent: boolean; reason?: string }>("/api/admin/digest/send", { method: "POST" });
      setNote(r.sent ? "Sent. Check your inbox." : r.reason === "not_configured" ? "Email is not set up yet (see docs/DIGEST_EMAIL.md). This page shows the same summary." : "Sending failed. Try again later.");
    } catch { setNote("Sending failed. Try again later."); }
  }
  const students = digest.data?.students ?? [];
  return (
    <>
      <PageHeader title="Progress" description="This week at a glance, and how well each part of each topic is known." actions={<button className="a-btn" onClick={send}>Email me this summary</button>} />
      <ErrorNote error={digest.error || map.error} />
      {note && <p className="a-note">{note}</p>}
      {digest.loading ? <Skeleton rows={4} /> : students.length === 0 ? <EmptyState title="No active learners yet" /> : students.map((s) => (
        <Card key={s.id}>
          <h3>{s.name}</h3>
          <p>{s.partsFinished} part{s.partsFinished === 1 ? "" : "s"} finished and {s.quizzes} quiz{s.quizzes === 1 ? "" : "zes"} this week{s.averagePercent === null ? "" : ` (average ${s.averagePercent}%)`}. Skills: {s.mastery.mastered} mastered, {s.mastery.gotIt} got it, {s.mastery.gettingThere} getting there, {s.mastery.trying} trying.</p>
          {s.newKeepsakes.length > 0 && <p>New keepsakes: {s.newKeepsakes.join(", ")}.</p>}
          {s.alerts.length ? <ul>{s.alerts.map((a, i) => <li key={i}>{a.text}</li>)}</ul> : <p>Nothing needs your attention.</p>}
        </Card>
      ))}
      <Card flush>
        <h3 style={{ padding: "12px 16px 0" }}>Mastery heatmap</h3>
        <p style={{ padding: "0 16px" }}>T trying, G getting there, ✓ got it, ★ mastered. Blank means not started.</p>
        {map.loading ? <Skeleton rows={6} /> : !map.data || map.data.topics.length === 0 ? <EmptyState title="Nothing practised yet" /> : (
          <div className="a-table-wrap"><table className="a-table">
            <thead><tr><th>Topic part</th>{map.data.students.map((s) => <th key={s.id}>{s.name}</th>)}</tr></thead>
            <tbody>{map.data.topics.flatMap((t) => [
              <tr key={t.lessonId}><td colSpan={map.data!.students.length + 1}><b>{t.title}</b></td></tr>,
              ...t.parts.map((p) => (
                <tr key={`${t.lessonId}::${p.subId}`}><td>{p.title}</td>{map.data!.students.map((s) => {
                  const c = map.data!.cells[s.id]?.[`${t.lessonId}::${p.subId}`];
                  return <td key={s.id} title={c?.label ?? "Not started"} style={{ background: SHADE[c?.level ?? 0], textAlign: "center", fontWeight: 600 }}>{LETTER[c?.level ?? 0]}</td>;
                })}</tr>
              )),
            ])}</tbody>
          </table></div>
        )}
      </Card>
    </>
  );
}
