import { useEffect, useState, type FormEvent } from "react";
import { Link, useParams, useSearchParams } from "react-router";
import type { Rating } from "@lms/schema/adult";
import { api } from "../api";
import { useKeys, useLoad, useSession } from "./context";
import { Display, Shortcuts } from "./Reader";
import { SkillBars } from "./Practice";
import { Rich } from "./Text";
import type { CourseView, Dashboard, Named } from "./types";
import { Btn, BtnLink, Icon, Kbd, PageState, Track, lessonPath, plural } from "./ui";

const useTitle = (t: string) => useEffect(() => { document.title = `${t} · Study`; }, [t]);

export function Today() {
  useTitle("Today");
  const { user } = useSession();
  const { data: d, error, reload } = useLoad<Dashboard>("/dashboard");
  if (!d) return <PageState error={error} onRetry={() => void reload()} />;
  const active = d.courses.filter((c) => c.lastActivity).sort((a, b) => b.lastActivity!.localeCompare(a.lastActivity!));
  const current = active.find((c) => c.next) ?? d.courses[0];
  const others = d.courses.filter((c) => c !== current);
  return (
    <main className="sx-wrap">
      <header className="sx-head"><h1>{active.length ? `Welcome back, ${user.displayName}` : `Welcome, ${user.displayName}`}</h1></header>

      {current?.next && (
        <section className="sx-resume">
          <div>
            <p className="soft">{current.title}</p>
            <h2>{current.next.title}</h2>
            <p>{current.next.summary}</p>
            <BtnLink kind="primary" to={lessonPath(current.slug, current.next.id)}>{current.next.status === "started" ? "Continue" : "Start"} · {current.next.minutes} min</BtnLink>
          </div>
          <Link to={`/adult/courses/${current.slug}`} className="map">
            {current.stages.map((s) => <span key={s.title} className={s.open ? "" : "locked"}><b>{s.title}</b><Track label={`${s.done} of ${s.total} done`} parts={[{ fill: s.done / s.total, open: s.open }]} /><small>{s.done}/{s.total}</small></span>)}
          </Link>
        </section>
      )}

      {current && active.length > 0 && <section><div className="sx-h"><h2>{current.title}: your skills</h2><span className="sx-row"><BtnLink kind="primary" to={`/adult/courses/${current.slug}/practice`}>Practise ten</BtnLink><BtnLink to={`/adult/courses/${current.slug}/progress`}>Progress</BtnLink></span></div><SkillBars course={current.slug} skills={current.skills} /></section>}

      <section className="sx-stats four" aria-label="Your study">
        <div><strong>{d.streak}</strong><span>day streak</span><div className="week" aria-hidden="true">{d.week.map((w) => <i key={w.day} className={w.active ? "on" : ""} title={w.day} />)}</div></div>
        <div><strong>{d.answeredToday}</strong><span>{d.answeredToday === 1 ? "answer" : "answers"} today</span></div>
        <Link to="/adult/review"><strong>{d.due}</strong><span>{d.due === 1 ? "card" : "cards"} to review</span></Link>
        <div><strong>{d.accuracy === null ? "–" : `${d.accuracy}%`}</strong><span>{d.answered ? `accuracy over ${plural(d.answered, "answer")}` : "quiz accuracy"}</span></div>
      </section>

      <div className="sx-cols">
        <section><h2>{others.length ? "Other courses" : "Courses"}</h2>
          <ul className="sx-list">{others.map((c) => (
            <li key={c.slug}><Link to={`/adult/courses/${c.slug}`}><span><b>{c.title}</b><small>{c.done ? `${c.done} of ${c.total} lessons${c.accuracy !== null ? `, ${c.accuracy}% accuracy` : ""}` : c.subtitle}</small></span><Track label={`${c.done} of ${c.total} lessons`} parts={c.stages.map((s) => ({ fill: s.done / s.total, open: s.open }))} /></Link></li>
          ))}</ul>
        </section>
        {d.missed.length > 0 && <section><h2>Missed questions</h2><Names items={d.missed.map((m) => ({ ...m, extra: plural(m.count, "question") }))} hash /></section>}
        {d.recent.length > 0 && <section><h2>Recent quizzes</h2><Names items={d.recent.map((r) => ({ ...r, extra: `${r.correct}/${r.total}${r.mode === "missed" ? " retry" : ""}` }))} /></section>}
        {d.bookmarks.length > 0 && <section><h2>Bookmarks</h2><Names items={d.bookmarks} /></section>}
      </div>
    </main>
  );
}

function Names({ items, hash }: { items: (Named & { extra?: string })[]; hash?: boolean }) {
  return <ul className="sx-list">{items.map((x, i) => <li key={i}><Link to={lessonPath(x.course, x.lesson) + (hash ? "#quiz" : "")}><span><b>{x.title}</b><small>{x.courseTitle}</small></span>{x.extra && <em>{x.extra}</em>}</Link></li>)}</ul>;
}

export function Courses() {
  useTitle("Courses");
  const { user } = useSession();
  const { data, error, reload } = useLoad<{ courses: { slug: string; title: string; subtitle: string; description: string; total: number; done: number }[] }>("/courses");
  if (!data) return <PageState error={error} onRetry={() => void reload()} />;
  return (
    <main className="sx-wrap">
      <header className="sx-head"><h1>Courses</h1>{user.canManage && <BtnLink to="/adult/manage">Add or manage courses</BtnLink>}</header>
      <ul className="sx-courses">{data.courses.map((c) => (
        <li key={c.slug}><Link to={`/adult/courses/${c.slug}`}><h2>{c.title}</h2><p className="sub">{c.subtitle}</p><p>{c.description}</p><footer><Track label={`${c.done} of ${c.total}`} parts={[{ fill: c.done / c.total }]} /><small>{c.done} of {c.total} lessons</small></footer></Link></li>
      ))}</ul>
    </main>
  );
}

/** The roadmap: every stage in order, every lesson a stop on the line. */
export function CoursePage() {
  const { course = "" } = useParams();
  const { data: v, error, reload } = useLoad<CourseView>(`/courses/${course}`);
  useTitle(v?.course.title ?? "Course");
  if (!v) return <PageState error={error} onRetry={() => void reload()} />;
  return (
    <main className="sx-wrap">
      <header className="sx-coursehead">
        <h1>{v.course.title}</h1>
        <p className="sub">{v.course.subtitle}</p>
        <p>{v.course.description}</p>
        <Track label={`${v.done} of ${v.total} lessons done`} parts={v.stages.map((s) => ({ fill: s.lessons.filter((l) => l.status === "done").length / s.lessons.length, open: s.open, title: s.title }))} />
        <div className="sx-row">{v.done + (v.next?.status ? 1 : 0) > 0 && <><BtnLink to={`/adult/courses/${course}/practice`}>Practise</BtnLink><BtnLink to={`/adult/courses/${course}/progress`}>Progress and grades</BtnLink></>}{v.next && <BtnLink kind="primary" to={lessonPath(course, v.next.id)}>{v.done || v.next.status ? "Continue" : "Start"}: {v.next.title}</BtnLink>}<span className="soft">{v.done} of {v.total} lessons, about {Math.round(v.stages.flatMap((s) => s.lessons).reduce((n, l) => n + l.minutes, 0) / 60)} hours in all</span></div>
      </header>
      {v.stages.map((s, i) => (
        <section key={s.id} className={"sx-stage" + (s.open ? "" : " locked")}>
          <div className="about"><h2>{s.title}</h2><p>{s.summary}</p>{!s.open && <p className="lock"><Icon name="lock" size={14} /> Opens when you pass the checkpoint in {v.stages[i - 1]!.title}. Know this already? The checkpoint is open: take it to skip ahead.</p>}</div>
          <ol>{s.lessons.map((l) => {
            const inner = <><span className={`stop ${l.status ?? ""} ${l.kind}`}>{l.status === "done" ? <Icon name="check" size={12} /> : l.kind !== "lesson" ? <Icon name="flag" size={12} /> : null}</span><span className="t"><b>{l.title}</b><small>{l.summary}</small></span><small className="m">{l.best !== null ? `${l.best}%` : `${l.minutes} min`}</small></>;
            return <li key={l.id} className={v.next?.id === l.id ? "next" : ""}>{l.open ? <Link to={lessonPath(course, l.id)}>{inner}</Link> : <span className="closed">{inner}</span>}</li>;
          })}</ol>
        </section>
      ))}
    </main>
  );
}

type ReviewData = { cards: { course: string; key: string; lesson: string; courseTitle: string; lessonTitle: string; front: string; back: string; reps: number }[]; due: number; totalCards: number; nextDue: string | null };
const RATINGS: [Rating, string][] = [["again", "Forgot"], ["hard", "Hard"], ["good", "Good"], ["easy", "Easy"]];

export function Review() {
  useTitle("Review");
  const [params] = useSearchParams();
  const only = params.get("course");
  const { data, error, reload } = useLoad<ReviewData>(`/review${only ? `?course=${encodeURIComponent(only)}` : ""}`);
  const [queue, setQueue] = useState<ReviewData["cards"]>([]);
  const [shown, setShown] = useState(false);
  const [count, setCount] = useState(0);
  const [failed, setFailed] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => { if (data) setQueue(data.cards); }, [data]);
  const card = queue[0];

  async function rate(rating: Rating) {
    if (!card || !shown || busy) return;
    setBusy(true); setFailed("");
    try {
      await api("/api/adult/review", { body: { course: card.course, key: card.key, rating } });
      setCount((n) => n + 1);
      setShown(false);
      // A forgotten card comes round again in this session.
      const rest = queue.slice(1);
      const next = rating === "again" ? [...rest, card] : rest;
      setQueue(next);
      if (!next.length) await reload();
    } catch (e) { setFailed(e instanceof Error ? e.message : "Could not save. Try again."); }
    setBusy(false);
  }
  useKeys({ " ": () => setShown(true), Enter: () => setShown(true), "1": () => void rate("again"), "2": () => void rate("hard"), "3": () => void rate("good"), "4": () => void rate("easy") }, !!card);

  if (!data) return <PageState error={error} onRetry={() => void reload()} />;
  if (!card) return (
    <main className="sx-wrap narrow"><div className="sx-empty">
      <h1>{count ? `${plural(count, "card")} reviewed` : "Nothing to review"}</h1>
      <p>{data.totalCards === 0 ? "Finish a lesson quiz and its vocabulary and key facts arrive here, spaced out so you see each one just before you would forget it." : data.due > 0 ? "More cards are waiting." : `Next card due ${data.nextDue}.`}</p>
      {data.due > 0 ? <Btn kind="primary" onClick={() => void reload()}>Load more</Btn> : <BtnLink kind="primary" to="/adult">Back to today</BtnLink>}
    </div></main>
  );
  return (
    <main className="sx-wrap narrow">
      <header className="sx-head"><h1>Review</h1><span className="soft">{queue.length} left</span></header>
      <section className="sx-card" aria-live="polite">
        <Link className="soft" to={lessonPath(card.course, card.lesson)}>{card.courseTitle}: {card.lessonTitle}</Link>
        <div className="front"><Rich text={card.front} /></div>
        {shown ? <div className="back"><Rich text={card.back} /></div> : <Btn onClick={() => setShown(true)}>Show answer <Kbd>space</Kbd></Btn>}
      </section>
      {failed && <p className="sx-error" role="alert">{failed}</p>}
      {shown && <div className="sx-rate">{RATINGS.map(([r, label], i) => <Btn key={r} disabled={busy} className={r} onClick={() => void rate(r)}>{label} <Kbd>{i + 1}</Kbd></Btn>)}</div>}
    </main>
  );
}

export function Notebook() {
  useTitle("Notebook");
  const { data, error, reload } = useLoad<{ notes: (Named & { body: string; at: string })[]; bookmarks: Named[] }>("/notebook");
  if (!data) return <PageState error={error} onRetry={() => void reload()} />;
  return (
    <main className="sx-wrap">
      <header className="sx-head"><h1>Notebook</h1></header>
      {!data.notes.length && !data.bookmarks.length && <div className="sx-empty"><p>Notes you write beside a lesson (<Kbd>m</Kbd>) and lessons you bookmark (<Kbd>b</Kbd>) are collected here.</p></div>}
      {data.bookmarks.length > 0 && <section><h2>Bookmarks</h2><Names items={data.bookmarks} /></section>}
      {data.notes.length > 0 && <section><h2>Notes</h2>{data.notes.map((n) => <article key={n.course + n.lesson} className="sx-note"><Link to={lessonPath(n.course, n.lesson)}><b>{n.title}</b> <small>{n.courseTitle}, {n.at.slice(0, 10)}</small></Link><p dir="auto">{n.body}</p></article>)}</section>}
    </main>
  );
}

export function SettingsPage() {
  useTitle("Settings");
  const { user, update, signOut } = useSession();
  const [cur, setCur] = useState("");
  const [next, setNext] = useState("");
  const [msg, setMsg] = useState("");
  async function change(e: FormEvent) {
    e.preventDefault();
    try { await api("/api/adult/me/password", { body: { currentPassword: cur, newPassword: next } }); setMsg("Password changed. Other devices are signed out."); setCur(""); setNext(""); } catch (x) { setMsg(x instanceof Error ? x.message : "Could not change it."); }
  }
  return (
    <main className="sx-wrap narrow">
      <header className="sx-head"><h1>Settings</h1><Btn icon="out" onClick={signOut}>Sign out</Btn></header>
      <section className="sx-box"><Display /></section>
      <section className="sx-box sx-display"><h2>Course order</h2><label className="check"><input type="checkbox" checked={user.settings.unlockAll} onChange={(e) => update({ unlockAll: e.target.checked })} />Open everything</label><p className="soft">Skips the checkpoint that normally opens the next stage of a course.</p></section>
      <section className="sx-box"><h2>Password</h2><form className="sx-form" onSubmit={(e) => void change(e)}>
        <label>Current password<input className="sx-input" type="password" autoComplete="current-password" required value={cur} onChange={(e) => setCur(e.target.value)} /></label>
        <label>New password<input className="sx-input" type="password" autoComplete="new-password" minLength={6} required value={next} onChange={(e) => setNext(e.target.value)} /></label>
        <Btn type="submit">Change password</Btn>{msg && <p role="status">{msg}</p>}
      </form></section>
      <section className="sx-box"><h2>Keyboard</h2><Shortcuts /></section>
    </main>
  );
}
