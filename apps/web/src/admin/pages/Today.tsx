import { useRef, useState, type PointerEvent } from "react";
import { Link } from "react-router";
import { api } from "../../api";
import { Badge, Button, Card, EmptyState, ErrorNote, haptic, Icon, PageHeader, Skeleton, useFeedback, useLoad } from "../ui";
import { pushSupported } from "../lib/push";

type Action = { label: string; href?: string; post?: { url: string; body?: unknown }; primary?: boolean };
type Item = { key: string; kind: string; title: string; body: string; at: string | null; href: string; actions: Action[] };
type TodayData = {
  students: {
    id: string; name: string; minutes: number; goalMinutes: number;
    partsToday: { topic: string; part: string }[];
    quizzesToday: { topic: string; percent: number | null; mode: string }[];
    rememberDone: boolean;
    alerts: { kind: string; text: string }[];
    nextLocked: { lessonId: string; title: string } | null;
  }[];
  inbox: Item[];
};

/** A card that can be swiped sideways to dismiss. The buttons do the same for anyone who prefers to tap. */
function NeedCard({ item, onGone }: { item: Item; onGone: (key: string, snooze?: number) => void }) {
  const { toast } = useFeedback();
  const [dx, setDx] = useState(0);
  const [busy, setBusy] = useState("");
  const start = useRef<{ x: number; y: number } | null>(null);
  const down = (e: PointerEvent) => { start.current = { x: e.clientX, y: e.clientY }; };
  const move = (e: PointerEvent) => { if (!start.current) return; const d = e.clientX - start.current.x; if (Math.abs(d) > 10 && Math.abs(e.clientY - start.current.y) < 40) setDx(d); };
  const up = () => { if (Math.abs(dx) > 110) { haptic(); onGone(item.key, dx > 0 ? 1 : undefined); } setDx(0); start.current = null; };
  async function run(a: Action) {
    if (!a.post) return;
    setBusy(a.label);
    try { await api(a.post.url, { method: "POST", body: a.post.body ?? {} }); haptic(); toast(`${a.label}: done.`); onGone(item.key, undefined); }
    catch (e) { toast(e instanceof Error ? e.message : "That did not work.", true); }
    setBusy("");
  }
  return (
    <div className={`a-need ${item.kind}`} style={{ transform: `translateX(${dx}px)`, opacity: 1 - Math.min(0.6, Math.abs(dx) / 300) }} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
      <h3>{item.title}</h3>
      <p>{item.body}</p>
      <div className="a-row">
        {item.actions.map((a) => a.href
          ? <Link key={a.label} to={a.href} className={`a-btn ${a.primary ? "primary" : ""}`}>{a.label}</Link>
          : <Button key={a.label} variant={a.primary ? "primary" : undefined} disabled={busy !== ""} onClick={() => void run(a)}>{busy === a.label ? "…" : a.label}</Button>)}
        <span className="a-spacer" />
        <Button variant="ghost" onClick={() => onGone(item.key, 1)}>Snooze</Button>
        <Button variant="ghost" icon="close" aria-label="Dismiss" onClick={() => onGone(item.key)} />
      </div>
    </div>
  );
}

/** Today: each child's minutes against the 45-minute goal, then everything that needs you, then what they did. */
export function Today() {
  const today = useLoad<TodayData>("/api/admin/today-home");
  const { toast } = useFeedback();
  const [opened, setOpened] = useState<Record<string, string>>({});
  const [gone, setGone] = useState<Set<string>>(new Set());

  async function openEarly(userId: string, lessonId: string, title: string) {
    try {
      await api("/api/admin/path-unlocks", { method: "POST", body: { lessonId, userId } });
      haptic();
      setOpened((o) => ({ ...o, [userId]: title }));
    } catch { setOpened((o) => ({ ...o, [userId]: "" })); }
  }
  async function dismiss(key: string, snooze?: number) {
    setGone((g) => new Set(g).add(key));
    try { await api("/api/admin/inbox/dismiss", { body: { key, ...(snooze ? { snoozeDays: snooze } : {}) } }); if (snooze) toast("Snoozed until tomorrow."); }
    catch { setGone((g) => { const n = new Set(g); n.delete(key); return n; }); toast("Could not dismiss that.", true); }
  }

  const students = today.data?.students ?? [];
  const items = (today.data?.inbox ?? []).filter((i) => !gone.has(i.key));
  const askNotifications = pushSupported() && Notification.permission === "default";
  return (
    <>
      <PageHeader title="Today" description="Minutes learnt against the 45-minute goal, and what needs you." />
      <ErrorNote error={today.error} />
      {askNotifications && (
        <div className="a-alert blue" role="note"><Icon name="bell" /> <span>Get a notification when a child is stuck or passes a topic. <Link to="/admin/notifications">Turn on</Link></span></div>
      )}
      {today.loading && !today.data ? <Card><Skeleton rows={4} /></Card> : students.length === 0 ? <EmptyState title="No students in a class yet" /> : (
        <div className="a-rings">
          {students.map((s) => {
            const pctDone = Math.min(100, Math.round((s.minutes / s.goalMinutes) * 100));
            return (
              <Link key={s.id} to={`/admin/students/${s.id}`} className="a-card a-ring-card" style={{ color: "inherit", textDecoration: "none" }} aria-label={`${s.name}: about ${s.minutes} of ${s.goalMinutes} minutes today`}>
                <div className={`a-ring ${pctDone >= 100 ? "done" : ""}`} style={{ ["--pct" as string]: pctDone }}><span>{s.minutes}</span></div>
                <div><div className="a-cell-title">{s.name.split(" ")[0]}</div><div className="a-cell-sub">of {s.goalMinutes} min today</div></div>
              </Link>
            );
          })}
        </div>
      )}

      <section aria-label="Needs you" className="a-needs">
        <h2 style={{ fontSize: 16 }}>Needs you {items.length > 0 && <Badge tone="amber" plain>{items.length}</Badge>}</h2>
        {today.data && items.length === 0 && <div className="a-card"><EmptyState title="All clear">Nothing is waiting for you. Swiped-away cards come back only if the situation changes.</EmptyState></div>}
        {items.map((i) => <NeedCard key={i.key} item={i} onGone={(k, s) => void dismiss(k, s)} />)}
      </section>

      {students.map((s) => {
        const busy = s.partsToday.length + s.quizzesToday.length > 0 || s.rememberDone;
        return (
          <Card key={s.id} title={`${s.name.split(" ")[0]} today`}>
            {!busy ? <p className="a-muted">No learning yet today.</p> : (
              <ul className="a-today-list" style={{ margin: 0, paddingLeft: 18 }}>
                {s.partsToday.map((p, i) => <li key={`p${i}`}>Finished {p.part} <span className="a-faint">({p.topic})</span></li>)}
                {s.quizzesToday.map((q, i) => <li key={`q${i}`}>{q.mode === "practice" ? "Practised" : "Took"} the {q.topic} quiz{q.percent === null ? "" : `: ${q.percent}%`}</li>)}
                {s.rememberDone && <li>Did the Remember round</li>}
              </ul>
            )}
            {s.nextLocked && (opened[s.id] === undefined
              ? <Button onClick={() => void openEarly(s.id, s.nextLocked!.lessonId, s.nextLocked!.title)}>Open “{s.nextLocked.title}” early</Button>
              : <p className="a-muted">{opened[s.id] ? `Opened “${opened[s.id]}” for ${s.name.split(" ")[0]}.` : "Could not open it. Try again."}</p>)}
          </Card>
        );
      })}
    </>
  );
}
