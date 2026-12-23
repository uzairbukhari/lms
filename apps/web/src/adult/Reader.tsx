import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { api } from "../api";
import { Blocks, slug } from "./Blocks";
import { useKeys, useLoad, useSession } from "./context";
import { Quiz } from "./Quiz";
import { Rich } from "./Text";
import type { LessonView } from "./types";
import { Btn, BtnLink, Dialog, Icon, Kbd, PageState, lessonPath } from "./ui";

export function Reader() {
  const { course = "", lesson = "" } = useParams();
  const { data, error, reload } = useLoad<LessonView>(`/courses/${course}/lessons/${lesson}`);
  if (!data) return <PageState error={error} onRetry={() => void reload()}><BtnLink kind="primary" to={`/adult/courses/${course}`}>Open the course</BtnLink></PageState>;
  return <LessonPage key={`${course}/${lesson}`} view={data} />;
}

type Panel = "outline" | "notes" | "display" | null;

function LessonPage({ view }: { view: LessonView }) {
  const { user, update } = useSession();
  const s = user.settings;
  const go = useNavigate();
  const arabic = view.course.language === "ar";
  const base = `/api/adult/courses/${view.course.slug}/lessons/${view.lesson.id}`;
  const [panel, setPanel] = useState<Panel>(null);
  const [marked, setMarked] = useState(view.bookmarked);
  const [status, setStatus] = useState(view.status);
  const [read, setRead] = useState(0);
  const article = useRef<HTMLElement>(null);
  const quiz = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.location.hash === "#quiz") quiz.current?.scrollIntoView(); else window.scrollTo(0, 0);
    document.title = `${view.lesson.title} · Study`;
    api(`${base}/open`, { method: "POST" }).catch(() => undefined);
    const on = () => {
      const el = article.current;
      if (el) setRead(Math.min(1, Math.max(0, (window.scrollY + window.innerHeight * 0.6 - el.offsetTop) / el.offsetHeight)));
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [base, view.lesson.title]);

  const jump = (dir: 1 | -1) => {
    const tops = [...(article.current?.querySelectorAll<HTMLElement>("h2:not(.plain)") ?? []), ...(quiz.current ? [quiz.current] : [])].map((h) => h.getBoundingClientRect().top + window.scrollY - 76);
    const y = window.scrollY;
    const to = dir === 1 ? tops.find((t) => t > y + 8) : tops.reverse().find((t) => t < y - 8) ?? 0;
    if (to !== undefined) window.scrollTo({ top: to, behavior: "smooth" });
  };
  const bookmark = () => { const on = !marked; setMarked(on); api(`${base}/bookmark`, { method: "PUT", body: { on } }).catch(() => setMarked(!on)); };
  const toggle = (p: Panel) => setPanel((x) => (x === p ? null : p));
  const [help, setHelp] = useState(false);

  useKeys({
    j: () => jump(1), k: () => jump(-1),
    n: () => { if (view.next?.open) void go(lessonPath(view.course.slug, view.next.id)); },
    p: () => { if (view.prev?.open) void go(lessonPath(view.course.slug, view.prev.id)); },
    b: bookmark, o: () => toggle("outline"), m: () => toggle("notes"), d: () => toggle("display"),
    q: () => { quiz.current?.scrollIntoView({ behavior: "smooth" }); quiz.current?.querySelector<HTMLButtonElement>(".sx-quiz.intro .primary")?.click(); },
    ...(arabic ? { h: () => update({ harakat: !s.harakat }), t: () => update({ translit: !s.translit }) } : {}),
    Escape: () => setPanel(null), "?": () => setHelp(true),
  });

  const sections = view.lesson.blocks.flatMap((b) => (b.type === "heading" && b.level === 2 ? [b.text] : []));

  return (
    <div className={"sx-reader" + (panel ? " with-panel" : "")} style={{ "--read": s.textSize + "px", "--ar": s.arabicSize + "px" } as React.CSSProperties}>
      <div className="sx-readbar">
        <Link to={`/adult/courses/${view.course.slug}`} className="crumb"><Icon name="left" size={16} />{view.course.title}</Link>
        <div className="tools">
          {arabic && <>
            <button type="button" className={"sx-toggle" + (s.harakat ? " on" : "")} aria-pressed={s.harakat} onClick={() => update({ harakat: !s.harakat })}>Vowels</button>
            <button type="button" className={"sx-toggle" + (s.translit ? " on" : "")} aria-pressed={s.translit} onClick={() => update({ translit: !s.translit })}>Latin</button>
          </>}
          <Btn kind="quiet" icon="outline" aria-label="Lesson outline" title="Outline (o)" aria-expanded={panel === "outline"} onClick={() => toggle("outline")} />
          <Btn kind="quiet" icon="note" aria-label="Notes" title="Notes (m)" aria-expanded={panel === "notes"} onClick={() => toggle("notes")} />
          <Btn kind="quiet" icon="bookmark" className={marked ? "marked" : ""} aria-label={marked ? "Remove bookmark" : "Bookmark"} title="Bookmark (b)" aria-pressed={marked} onClick={bookmark} />
          <Btn kind="quiet" icon="text" aria-label="Reading settings" title="Display (d)" aria-expanded={panel === "display"} onClick={() => toggle("display")} />
        </div>
        <div className="progress" style={{ transform: `scaleX(${read})` }} />
      </div>

      <div className="sx-readgrid">
        <main className="sx-page">
          <article ref={article} className="sx-article">
            <header>
              <p className="stage"><Rich text={view.stage} />{status === "done" && <span className="done"><Icon name="check" size={14} /> Completed</span>}</p>
              <h1><Rich text={view.lesson.title} /></h1>
              {view.lesson.summary && <p className="lede"><Rich text={view.lesson.summary} tr /></p>}
              {view.lesson.objectives.length > 0 && <div className="goals"><h2 className="plain">By the end you can</h2><ul>{view.lesson.objectives.map((o, i) => <li key={i}><Rich text={o} /></li>)}</ul></div>}
            </header>
            <Blocks blocks={view.lesson.blocks} />
          </article>
          <div ref={quiz} id="quiz" className="sx-quizwrap"><Quiz view={view} onDone={() => void api<LessonView>(base).then((v) => setStatus(v.status)).catch(() => undefined)} /></div>
          <nav className="sx-prevnext" aria-label="Lessons">
            {view.prev ? <Link to={lessonPath(view.course.slug, view.prev.id)}><small>Previous</small>{view.prev.title}</Link> : <span />}
            {view.next && (view.next.open ? <Link to={lessonPath(view.course.slug, view.next.id)} className="next"><small>Next</small>{view.next.title}</Link> : <span className="next locked"><small><Icon name="lock" size={12} /> Opens after this checkpoint</small>{view.next.title}</span>)}
          </nav>
        </main>
        {panel && (
          <aside className="sx-panel" aria-label={panel}>
            <Btn kind="quiet" icon="close" className="shut" aria-label="Close panel" onClick={() => setPanel(null)} />
            {panel === "outline" && <>
              <h2>In this lesson</h2>
              <ul>{sections.map((t) => <li key={t}><a href={`#${slug(t)}`}><Rich text={t} /></a></li>)}</ul>
              <h2>In this stage</h2>
              <ul>{view.outline.map((l) => <li key={l.id} className={l.id === view.lesson.id ? "here" : ""}>{l.open ? <Link to={lessonPath(view.course.slug, l.id)}>{l.status === "done" && <Icon name="check" size={13} />}{l.title}</Link> : <span className="soft">{l.title}</span>}</li>)}</ul>
            </>}
            {panel === "notes" && <Notes base={base} owner={user.id} initial={view.note} />}
            {panel === "display" && <Display arabic={arabic} />}
          </aside>
        )}
      </div>
      {help && <Dialog title="Keyboard" onClose={() => setHelp(false)}><Shortcuts arabic={arabic} /></Dialog>}
    </div>
  );
}

function Notes({ base, owner, initial }: { base: string; owner: string; initial: string }) {
  // Two people may share a tablet: the draft is kept under the account it belongs to.
  const draftKey = `lms-adult-note:${owner}:${base}`;
  const [text, setText] = useState(() => sessionStorage.getItem(draftKey) ?? initial);
  const [state, setState] = useState<"saved" | "typing" | "error">("saved");
  const timer = useRef(0);
  const latest = useRef(text);
  const save = useCallback(async () => {
    try { await api(`${base}/note`, { method: "PUT", body: { body: latest.current } }); setState("saved"); } catch { setState("error"); }
  }, [base]);
  // Closing the panel or the lesson saves straight away rather than losing the last words typed.
  useEffect(() => () => { if (timer.current) { window.clearTimeout(timer.current); void save(); } }, [save]);
  return (
    <>
      <h2>Notes</h2>
      <textarea className="sx-notes" value={text} dir="auto" maxLength={20000} placeholder="Anything worth remembering. Saved to your account only." aria-label="Lesson notes" onChange={(e) => {
        setText(e.target.value); latest.current = e.target.value; setState("typing");
        // The open lesson keeps its first copy of the note, so remember edits for the next time the panel opens.
        sessionStorage.setItem(draftKey, e.target.value);
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => { timer.current = 0; void save(); }, 700);
      }} />
      <p className="soft" role="status">{state === "saved" ? "Saved" : state === "typing" ? "Saving…" : "Not saved. Check your connection, then type again."}</p>
    </>
  );
}

export function Display({ arabic = true }: { arabic?: boolean }) {
  const { user: { settings: s }, update } = useSession();
  return (
    <div className="sx-display">
      <h2>Display</h2>
      <fieldset><legend>Page</legend><div className="sx-seg">{(["system", "light", "sepia", "dark"] as const).map((t) => <button key={t} type="button" aria-pressed={s.theme === t} onClick={() => update({ theme: t })}>{t === "system" ? "Auto" : t[0]!.toUpperCase() + t.slice(1)}</button>)}</div></fieldset>
      <label>Text size<input type="range" min={14} max={24} value={s.textSize} onChange={(e) => update({ textSize: Number(e.target.value) })} /></label>
      {arabic && <>
        <label>Arabic size<input type="range" min={22} max={48} value={s.arabicSize} onChange={(e) => update({ arabicSize: Number(e.target.value) })} /></label>
        <label className="check"><input type="checkbox" checked={s.harakat} onChange={(e) => update({ harakat: e.target.checked })} />Show vowel marks</label>
        <label className="check"><input type="checkbox" checked={s.translit} onChange={(e) => update({ translit: e.target.checked })} />Show Latin transliteration</label>
      </>}
    </div>
  );
}

export function Shortcuts({ arabic = true }: { arabic?: boolean }) {
  const rows: [string, string][] = [["Ctrl K", "Find any lesson"], ["j / k", "Next or previous section"], ["n / p", "Next or previous lesson"], ["q", "Go to the quiz and start it"], ["1 to 9", "Choose an answer"], ["Enter", "Check, then continue"], ["m", "Notes"], ["o", "Outline"], ["b", "Bookmark"], ["d", "Display settings"], ...(arabic ? ([["h", "Vowel marks on or off"], ["t", "Transliteration on or off"]] as [string, string][]) : []), ["Space, 1 to 4", "In review: turn the card, then rate it"]];
  return <table className="sx-table keys"><tbody>{rows.map(([k, d]) => <tr key={k}><td><Kbd>{k}</Kbd></td><td>{d}</td></tr>)}</tbody></table>;
}

