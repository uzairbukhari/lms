import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { api } from "../api";
import { useKeys, useLoad, useSession } from "./context";
import { Pieces, useSlides, useSwipe } from "./Deck";
import { sectionOf, slideAt, type Piece, type Place } from "./deck";
import { MiniQuiz } from "./Drill";
import { Quiz } from "./Quiz";
import { Rich } from "./Text";
import { useStudyTime } from "./time";
import type { LessonView } from "./types";
import { Btn, BtnLink, Dialog, Icon, Kbd, PageState, lessonPath } from "./ui";

export function Reader() {
  const { course = "", lesson = "" } = useParams();
  const { data, error, reload } = useLoad<LessonView>(`/courses/${course}/lessons/${lesson}`);
  if (!data) return <PageState error={error} onRetry={() => void reload()}><BtnLink kind="primary" to={`/adult/courses/${course}`}>Open the course</BtnLink></PageState>;
  return <LessonPage key={`${course}/${lesson}`} view={data} reload={() => void reload()} />;
}

type Panel = "outline" | "notes" | "display" | null;
type Slide = { pieces?: Piece[]; stop?: number };
/** Where the reader is: the title slide, a place in the text, or the quiz. */
type Spot = "title" | "quiz" | `stop:${number}` | Place;

function LessonPage({ view, reload }: { view: LessonView; reload: () => void }) {
  const { user, update } = useSession();
  const s = user.settings;
  const go = useNavigate();
  useStudyTime(view.course.slug, "other");
  const arabic = view.course.language === "ar";
  const base = `/api/adult/courses/${view.course.slug}/lessons/${view.lesson.id}`;
  const [blocks] = useState(view.lesson.blocks);
  const [stops, setStops] = useState(view.stops);
  const [breaks] = useState(() => view.stops.map((x) => x.after));
  const [panel, setPanel] = useState<Panel>(null);
  const [marked, setMarked] = useState(view.bookmarked);
  const [help, setHelp] = useState(false);
  const slide = useRef<HTMLElement>(null);

  // The place is remembered on this device, under the account it belongs to.
  const placeKey = `lms-adult-place:${user.id}:${view.course.slug}:${view.lesson.id}`;
  const [spot, setSpot] = useState<Spot>(() => {
    if (window.location.hash === "#quiz") return "quiz";
    try {
      const saved = JSON.parse(localStorage.getItem(placeKey) ?? "null") as unknown;
      if (Array.isArray(saved) && Number(saved[0]) < blocks.length) return [Number(saved[0]), Number(saved[1])];
      if (typeof saved === "string" && /^stop:\d+$/.test(saved) && Number(saved.slice(5)) < view.stops.length) return saved as Spot;
      if (saved === "quiz" && view.status !== "done") return "quiz";
    } catch { /* unreadable: start at the beginning */ }
    return "title";
  });
  const { stage, slides, hidden } = useSlides(blocks, [s.textSize, s.arabicSize, s.harakat, s.translit, s.fullText].join(), breaks);
  // Text slides with each mini quiz after the part it asks about.
  const deck = useMemo(() => {
    const out: Slide[] = [];
    slides?.forEach((pieces, i) => {
      out.push({ pieces });
      const end = slides[i + 1]?.[0]!.i ?? blocks.length;
      breaks.forEach((after, n) => { if (after < end && after >= pieces[0]!.i && (slides[i + 1]?.[0]!.i ?? Infinity) > after) out.push({ stop: n }); });
    });
    return out;
  }, [slides, breaks, blocks.length]);
  const slideOf = (p: Place) => { const target = slides?.[slideAt(slides, p)]; return deck.findIndex((x) => x.pieces === target) + 1; };
  const quizAt = deck.length + 1;
  const at = spot === "title" ? 0 : spot === "quiz" ? quizAt : typeof spot === "string" ? deck.findIndex((x) => x.stop === Number(spot.slice(5))) + 1 : slides ? slideOf(spot) : 1;
  const pieces = deck[at - 1]?.pieces, mini = deck[at - 1]?.stop;

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `${view.lesson.title} · Study`;
    api(`${base}/open`, { method: "POST" }).catch(() => undefined);
  }, [base, view.lesson.title]);
  useEffect(() => {
    try { if (spot === "title") localStorage.removeItem(placeKey); else localStorage.setItem(placeKey, JSON.stringify(spot)); } catch { /* private mode */ }
  }, [spot, placeKey]);

  const show = (n: number) => {
    if (!slides) return;
    const to = Math.max(0, Math.min(quizAt, n));
    if (to === at) return;
    const x = deck[to - 1], p = x?.pieces?.[0];
    setSpot(to === 0 ? "title" : p ? [p.i, p.from] : x?.stop !== undefined ? `stop:${x.stop}` : "quiz");
  };
  const sections = blocks.flatMap((b, i) => (b.type === "heading" && b.level === 2 ? [{ text: b.text, slide: slides ? slideOf([i, 0]) : 0 }] : []));
  const jump = (dir: 1 | -1) => {
    const stops = [0, ...sections.map((x) => x.slide), quizAt];
    const to = dir === 1 ? stops.find((x) => x > at) : stops.reverse().find((x) => x < at);
    if (to !== undefined) show(to);
  };
  const bookmark = () => { const on = !marked; setMarked(on); api(`${base}/bookmark`, { method: "PUT", body: { on } }).catch(() => setMarked(!on)); };
  const toggle = (p: Panel) => setPanel((x) => (x === p ? null : p));
  const startQuiz = useRef(false);
  // Keep the keyboard and screen readers on the new slide. The quiz places its own focus.
  const before = useRef(at);
  useEffect(() => { if (before.current !== at && at !== quizAt) slide.current?.focus({ preventScroll: true }); before.current = at; }, [at, quizAt]);
  const startNow = () => slide.current?.querySelector<HTMLButtonElement>(".sx-quiz.intro .primary")?.click();
  useEffect(() => { if (at === quizAt && startQuiz.current) { startQuiz.current = false; startNow(); } });
  const swipe = useSwipe((by) => show(at + by));

  useKeys({
    ArrowRight: () => show(at + 1), ArrowLeft: () => show(at - 1), PageDown: () => show(at + 1), PageUp: () => show(at - 1), Home: () => show(0),
    j: () => jump(1), k: () => jump(-1),
    n: () => { if (view.next?.open) void go(lessonPath(view.course.slug, view.next.id)); },
    p: () => { if (view.prev?.open) void go(lessonPath(view.course.slug, view.prev.id)); },
    b: bookmark, o: () => toggle("outline"), m: () => toggle("notes"), d: () => toggle("display"),
    q: () => { if (at === quizAt) startNow(); else { startQuiz.current = true; show(quizAt); } },
    ...(arabic ? { h: () => update({ harakat: !s.harakat }), t: () => update({ translit: !s.translit }) } : {}),
    Escape: () => setPanel(null), "?": () => setHelp(true),
  });

  const running = pieces && sectionOf(blocks, pieces);

  return (
    <div className={"sx-reader" + (panel ? " with-panel" : "")} style={{ "--size": s.textSize + "px", "--arsize": s.arabicSize + "px" } as React.CSSProperties}>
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
        <div className="progress" aria-hidden="true">{Array.from({ length: quizAt + 1 }, (_, i) => { const n = deck[i - 1]?.stop, qs = n === undefined ? null : stops[n]!.questions; return <i key={i} className={(i <= at ? "on" : "") + (qs ? " stop" : i === quizAt ? " stop" : "") + (qs?.every((q) => q.last !== null) ? " done" : "")} />; })}</div>
      </div>

      <div className="sx-readgrid">
        <div ref={stage} className="sx-stagearea" {...swipe}>
          {hidden}
          {(slides || at === 0) && (
            <main ref={slide} key={at === quizAt ? "quiz" : at} className={"sx-slide" + (at === 0 ? " title" + (arabic ? " ar" : "") : at === quizAt ? " quiz" : mini !== undefined ? " mini" : "")} tabIndex={-1} aria-label={at === quizAt ? "Quiz" : `Slide ${at + 1} of ${quizAt + 1}`}>
              {at === quizAt ? <>
                <Quiz view={view} onDone={reload} />
                <nav className="sx-prevnext" aria-label="Lessons">
                  {view.prev ? <Link to={lessonPath(view.course.slug, view.prev.id)}><small>Previous lesson</small>{view.prev.title}</Link> : <span />}
                  {view.next && (view.next.open ? <Link to={lessonPath(view.course.slug, view.next.id)} className="next"><small>Next lesson</small>{view.next.title}</Link> : <span className="next locked"><small><Icon name="lock" size={12} /> Opens after this checkpoint</small>{view.next.title}</span>)}
                </nav>
              </> : mini !== undefined ? (
                <MiniQuiz base={base} questions={stops[mini]!.questions} onNext={() => show(at + 1)} onMark={(id, ok) => setStops((xs) => xs.map((x) => ({ ...x, questions: x.questions.map((q) => (q.id === id ? { ...q, last: ok } : q)) })))} />
              ) : <>
                {running && <p className="running"><Rich text={running} /></p>}
                <article className="sx-article">
                  {pieces ? <Pieces blocks={blocks} pieces={pieces} /> : (
                    <header>
                      <p className="stage"><Rich text={view.stage} />{view.status === "done" && <span className="done"><Icon name="check" size={14} /> Completed</span>}</p>
                      <h1><Rich text={view.lesson.title} /></h1>
                      {view.lesson.summary && <p className="lede"><Rich text={view.lesson.summary} tr /></p>}
                      {view.lesson.objectives.length > 0 && <div className="goals"><h2 className="plain">By the end you can</h2><ul>{view.lesson.objectives.map((o, i) => <li key={i}><Rich text={o} /></li>)}</ul></div>}
                    </header>
                  )}
                </article>
              </>}
            </main>
          )}
        </div>
        {panel && (
          <aside className="sx-panel" aria-label={panel}>
            <Btn kind="quiet" icon="close" className="shut" aria-label="Close panel" onClick={() => setPanel(null)} />
            {panel === "outline" && <>
              <h2>In this lesson</h2>
              <ul>{sections.map((x, i) => <li key={i} className={at >= x.slide && at < (sections[i + 1]?.slide ?? quizAt) ? "here" : ""}><button type="button" onClick={() => show(x.slide)}><Rich text={x.text} /></button></li>)}
                <li className={at === quizAt ? "here" : ""}><button type="button" onClick={() => show(quizAt)}>Quiz</button></li></ul>
              <h2>In this stage</h2>
              <ul>{view.outline.map((l) => <li key={l.id} className={l.id === view.lesson.id ? "here" : ""}>{l.open ? <Link to={lessonPath(view.course.slug, l.id)}>{l.status === "done" && <Icon name="check" size={13} />}{l.title}</Link> : <span className="soft">{l.title}</span>}</li>)}</ul>
            </>}
            {panel === "notes" && <Notes base={base} owner={user.id} initial={view.note} />}
            {panel === "display" && <Display arabic={arabic} />}
          </aside>
        )}
      </div>

      <nav className="sx-turn" aria-label="Slides">
        <Btn icon="left" disabled={at === 0} onClick={() => show(at - 1)}>Back</Btn>
        <span className="count" role="status">{slides ? `${at + 1} / ${quizAt + 1}` : ""}</span>
        {at < quizAt || !view.next?.open || view.status !== "done"
          ? <Btn kind={mini !== undefined ? undefined : "primary"} disabled={at === quizAt} onClick={() => show(at + 1)}>{at === quizAt - 1 ? "Quiz" : deck[at]?.stop !== undefined ? "Mini quiz" : mini !== undefined && stops[mini]!.questions.some((q) => q.last === null) ? "Skip" : "Next"} <Kbd>→</Kbd></Btn>
          : <BtnLink kind="primary" to={lessonPath(view.course.slug, view.next.id)}>Next lesson</BtnLink>}
      </nav>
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
      <label className="check"><input type="checkbox" checked={s.fullText} onChange={(e) => update({ fullText: e.target.checked })} />Show the full text on slides</label>
    </div>
  );
}

export function Shortcuts({ arabic = true }: { arabic?: boolean }) {
  const rows: [string, string][] = [["→ / ←", "Next or previous slide"], ["j / k", "Next or previous section"], ["Ctrl K", "Find any lesson"], ["n / p", "Next or previous lesson"], ["q", "Go to the quiz and start it"], ["1 to 9", "Choose an answer"], ["Enter", "Check, then continue"], ["Space", "In a mini quiz: play the sound, or start and stop recording"], ["m", "Notes"], ["o", "Outline"], ["b", "Bookmark"], ["d", "Display settings"], ...(arabic ? ([["h", "Vowel marks on or off"], ["t", "Transliteration on or off"]] as [string, string][]) : []), ["Space, 1 to 4", "In review: turn the card, then rate it"]];
  return <table className="sx-table keys"><tbody>{rows.map(([k, d]) => <tr key={k}><td><Kbd>{k}</Kbd></td><td>{d}</td></tr>)}</tbody></table>;
}

