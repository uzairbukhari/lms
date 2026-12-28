import { useEffect, useState, type FormEvent } from "react";
import { Link, useParams, useSearchParams } from "react-router";
import type { Rating } from "@lms/schema/adult";
import { api } from "../api";
import { useKeys, useLoad, useSession } from "./context";
import { Display, Shortcuts } from "./Reader";
import { sessionPath } from "./Session";
import { Rich } from "./Text";
import type { Coach, CourseCard, CourseView, Dashboard, Day, Named, Spot } from "./types";
import { Btn, BtnLink, Icon, Kbd, PageState, Track, lessonPath, plural } from "./ui";

const useTitle = (t: string) => useEffect(() => { document.title = `${t} · Study`; }, [t]);

const min = (seconds: number) => Math.round(seconds / 60);
const total = (d: Day) => d.listening + d.speaking + d.other;

/** The day's plan: one session made for this learner, and what comes next. */
export function Today() {
  useTitle("Today");
  const { user, update } = useSession();
  const { data: d, error, reload } = useLoad<Dashboard>("/dashboard");
  const course = d?.courses.find((c) => c.slug === user.settings.course) ?? d?.courses[0];
  const coach = useLoad<Coach>(`/courses/${course?.slug ?? user.settings.course}/today`);
  useEffect(() => { if (course && course.slug !== user.settings.course) update({ course: course.slug }); }, [course, user.settings.course, update]);
  if (!d || !course || !coach.data) return <PageState error={error ?? (d ? coach.error : undefined)} onRetry={() => { void reload(); void coach.reload(); }} />;
  const c = coach.data, arabic = course.language === "ar", now = c.days.at(-1)!;
  const hour = new Date().getHours(), part = hour < 12 ? "morning" : hour < 18 ? "afternoon" : "evening";
  const fresh = c.begun === 0, next = course.next, session = sessionPath(course.slug);
  return (
    <main className="sx-wrap">
      <header className="sx-head"><h1>{fresh ? `Welcome, ${user.displayName}` : `Good ${part}, ${user.displayName}`}</h1>{d.streak > 0 && <span className="sx-streak"><b>{d.streak}</b> {d.streak === 1 ? "day" : "days"} in a row</span>}</header>
      <div className="sx-day">
        {fresh && next ? (
          <section className="sx-hero"><small>{course.title}</small><h2>{next.title}</h2><p>{next.summary}</p><div className="go"><BtnLink kind="primary" to={lessonPath(course.slug, next.id)}>Start the first lesson</BtnLink><span>{next.minutes} min</span></div></section>
        ) : (
          <section className={"sx-hero" + (c.done ? " done" : "")}>
            <small>{c.done ? "Today's session is done" : "Today's session"}</small>
            <h2>{c.done ? "Well done. More is a bonus." : arabic ? "Listen, remember, speak" : "Bring it back, then go further"}</h2>
            {c.session.count > 0 && <ol className="parts">{c.session.parts.map((x) => <li key={x.id} style={{ flexGrow: x.count }}><b>{x.title}</b><span>{x.count}</span></li>)}</ol>}
            <div className="go"><BtnLink kind="primary" to={session}>{c.done ? "Another session" : "Start"}</BtnLink><span>{plural(c.session.count, "exercise")}, about {c.session.minutes} min</span></div>
          </section>
        )}
        <Goal days={c.days} now={now} goal={user.settings.goal} arabic={arabic} />
      </div>

      {(next || c.next) && !(fresh && !c.next) && <section><h2>{fresh ? "Or start with your ears" : "Next for you"}</h2><div className="sx-nexts">
        {next && !fresh && <NextCard to={lessonPath(course.slug, next.id)} kind="lesson" icon="courses" label={next.status === "started" ? "Carry on with the lesson" : "New lesson"} title={next.title} text={next.summary} meta={`${next.minutes} min`} />}
        {c.next?.story && <NextCard to={`/adult/listen/${c.next.story.id}`} kind="listening" icon="listening" label="Listen to a story" title={c.next.story.title} text={c.next.story.summary} meta="4 min" />}
        {c.next?.scene && <NextCard to={`/adult/speak/${c.next.scene.id}`} kind="speaking" icon="speaking" label="Have a conversation" title={c.next.scene.title} text={c.next.scene.summary} meta="4 min" />}
      </div></section>}

      {c.spots.length > 0 && <section><div className="sx-h"><h2>Work on these</h2><BtnLink to="/adult/progress">All weak spots</BtnLink></div><Spots course={course.slug} spots={c.spots} /></section>}

      <div className="sx-cols">
        <section><h2>Your other courses</h2><ul className="sx-list">{d.courses.filter((x) => x !== course).map((x) => (
          <li key={x.slug}><Link to={`/adult/courses/${x.slug}`}><span><b>{x.title}</b><small>{x.done ? `${x.done} of ${x.total} lessons` : x.subtitle}</small></span><Track label={`${x.done} of ${x.total} lessons`} parts={[{ fill: x.done / x.total }]} /></Link></li>
        ))}</ul></section>
        <section><h2>Also here</h2><ul className="sx-list">
          <li><Link to="/adult/review"><span><b>Flashcards</b><small>{d.due ? "Words and key facts, turned one at a time" : "Nothing due"}</small></span>{d.due > 0 && <em>{d.due} due</em>}</Link></li>
          {d.missed.slice(0, 2).map((m) => <li key={m.lesson}><Link to={lessonPath(m.course, m.lesson) + "#quiz"}><span><b>{m.title}</b><small>Quiz questions to put right</small></span><em>{m.count}</em></Link></li>)}
          {d.bookmarks.slice(0, 2).map((m) => <li key={"b" + m.lesson}><Link to={lessonPath(m.course, m.lesson)}><span><b>{m.title}</b><small>Bookmarked, {m.courseTitle}</small></span></Link></li>)}
        </ul></section>
      </div>
    </main>
  );
}

function NextCard({ to, kind, icon, label, title, text, meta }: { to: string; kind: string; icon: string; label: string; title: string; text: string; meta: string }) {
  return <Link to={to} className={`sx-nextcard ${kind}`}><span className="k"><Icon name={icon} size={18} />{label}</span><b>{title}</b><small>{text}</small><em>{meta}</em></Link>;
}

/** Minutes against the daily goal, with listening and speaking apart, and the last seven days. */
function Goal({ days, now, goal, arabic }: { days: Day[]; now: Day; goal: number; arabic: boolean }) {
  const done = min(total(now)), r = 52, round = 2 * Math.PI * r, week = days.slice(-7), top = Math.max(goal * 60, ...week.map(total));
  return (
    <section className="sx-goal" aria-label="Time today">
      <div className="dial"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r={r} /><circle cx="60" cy="60" r={r} className="on" strokeDasharray={`${round * Math.min(1, total(now) / (goal * 60))} ${round}`} /></svg><p><b>{done}</b><span>of {goal} min</span></p></div>
      {arabic ? <dl><div className="listening"><dt>Listening</dt><dd>{min(now.listening)} min</dd></div><div className="speaking"><dt>Speaking</dt><dd>{min(now.speaking)} min</dd></div><div><dt>Everything else</dt><dd>{min(now.other)} min</dd></div></dl> : <p className="soft">{done >= goal ? "Goal reached for today." : `${goal - done} more minutes to today's goal.`}</p>}
      <ol className="week" aria-label="The last seven days">{week.map((x) => <li key={x.day} title={`${min(total(x))} min`}><i className={total(x) >= goal * 60 ? "full" : ""} style={{ height: `${Math.max(total(x) ? 8 : 0, (100 * total(x)) / top)}%` }} /><small>{"SMTWTFS"[new Date(`${x.day}T00:00:00Z`).getUTCDay()]}</small></li>)}</ol>
    </section>
  );
}

const SPOT_ICON = { sound: "listening", words: "vocabulary", topic: "grammar", skill: "practice" };
export function Spots({ course, spots }: { course: string; spots: Spot[] }) {
  return <ul className="sx-spots">{spots.map((s) => <li key={s.focus}><Link to={sessionPath(course, s.focus)}><span className="ic"><Icon name={SPOT_ICON[s.kind]} size={20} /></span><span><b>{s.title}</b><small>{s.percent !== null ? `${s.percent}%, ${s.detail}` : s.detail}</small></span><em>Practise</em></Link></li>)}</ul>;
}

function Names({ items, hash }: { items: (Named & { extra?: string })[]; hash?: boolean }) {
  return <ul className="sx-list">{items.map((x, i) => <li key={i}><Link to={lessonPath(x.course, x.lesson) + (hash ? "#quiz" : "")}><span><b>{x.title}</b><small>{x.courseTitle}</small></span>{x.extra && <em>{x.extra}</em>}</Link></li>)}</ul>;
}

export function Courses() {
  useTitle("Courses");
  const { user } = useSession();
  const { data, error, reload } = useLoad<{ courses: CourseCard[] }>("/courses");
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
  // The menu follows the course that is being looked at.
  const { user, update } = useSession();
  const slug = v?.course.slug;
  useEffect(() => { if (slug && slug !== user.settings.course) update({ course: slug }); }, [slug]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!v) return <PageState error={error} onRetry={() => void reload()} />;
  return (
    <main className="sx-wrap">
      <header className="sx-coursehead">
        <h1>{v.course.title}</h1>
        <p className="sub">{v.course.subtitle}</p>
        <p>{v.course.description}</p>
        <Track label={`${v.done} of ${v.total} lessons done`} parts={v.stages.map((s) => ({ fill: s.lessons.filter((l) => l.status === "done").length / s.lessons.length, open: s.open, title: s.title }))} />
        <div className="sx-row">{v.next && <BtnLink kind="primary" to={lessonPath(course, v.next.id)}>{v.done || v.next.status ? "Continue" : "Start"}: {v.next.title}</BtnLink>}<span className="soft">{v.done} of {v.total} lessons, about {Math.round(v.stages.flatMap((s) => s.lessons).reduce((n, l) => n + l.minutes, 0) / 60)} hours in all</span></div>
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
  useTitle("Flashcards");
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
      <h1>{count ? `${plural(count, "card")} reviewed` : "No cards due"}</h1>
      <p>{data.totalCards === 0 ? "Finish a lesson quiz and its vocabulary and key facts arrive here, spaced out so you see each one just before you would forget it." : data.due > 0 ? "More cards are waiting." : `Next card due ${data.nextDue}.`}</p>
      {data.due > 0 ? <Btn kind="primary" onClick={() => void reload()}>Load more</Btn> : <BtnLink kind="primary" to="/adult">Back to today</BtnLink>}
    </div></main>
  );
  return (
    <main className="sx-wrap narrow">
      <header className="sx-head"><h1>Flashcards</h1><span className="soft">{queue.length} left</span></header>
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
      <section className="sx-box sx-display"><h2>Daily goal</h2><fieldset><legend>Minutes a day</legend><div className="sx-seg">{[10, 15, 20, 30, 45].map((n) => <button key={n} type="button" aria-pressed={user.settings.goal === n} onClick={() => update({ goal: n })}>{n}</button>)}</div></fieldset><p className="soft">The daily session is built to fill about half of it. Lessons, stories and conversations fill the rest.</p></section>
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
