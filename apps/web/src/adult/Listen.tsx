import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router";
import { recordingOf } from "@lms/schema/adult";
import { api } from "../api";
import { say, stop } from "./audio";
import { useKeys, useLoad, useSession } from "./context";
import { Drill } from "./Drill";
import { MicButton, Waves, checkSpeech, useMic, type Heard } from "./mic";
import { canRecord } from "./recorder";
import { Focus, sessionPath } from "./Session";
import { Ar, Rich, Tr } from "./Text";
import { useStudyTime } from "./time";
import type { SoundState, TalkCard, TalkView, Talks } from "./types";
import { Btn, BtnLink, Icon, PageState, plural } from "./ui";

const useTitle = (t: string) => useEffect(() => { document.title = `${t} · Study`; }, [t]);

export function TalkTile({ t, to, verb }: { t: TalkCard; to: string; verb: string }) {
  return (
    <Link to={to} className={`sx-talk ${t.kind} ${t.status ?? ""}`}>
      <span className="badge">{t.status === "done" ? <Icon name="check" size={20} /> : <Icon name={t.kind === "story" ? "play" : "speaking"} size={20} />}</span>
      <b>{t.title}</b><small>{t.summary}</small>
      <em>{t.status === "done" ? (t.best === null ? "Done" : `Done, ${t.best}%`) : t.status === "started" ? "Carry on" : `${verb} · ${plural(t.lines, t.kind === "story" ? "line" : "turn")}`}</em>
    </Link>
  );
}

export function SoundTile({ s }: { s: SoundState }) {
  const t = s.hear.total + s.say.total;
  return (
    <Link to={`/adult/sounds/${s.id}`} className={`sx-sound ${s.status}`}>
      <span className="pair"><Ar keep>{s.hard}</Ar><i /><Ar keep>{s.easy}</Ar></span>
      <b>{s.title}</b>
      <small>{s.status === "new" ? (t ? "Just begun" : s.met ? "Not tried yet" : "Later in the course") : [s.hear.percent !== null ? `Hear ${s.hear.percent}%` : "", s.say.percent !== null ? `Say ${s.say.percent}%` : ""].filter(Boolean).join(" · ")}</small>
    </Link>
  );
}

export function ListenHub() {
  useTitle("Listen");
  const { user } = useSession();
  const { data, error, reload } = useLoad<Talks>(`/courses/${user.settings.course}/talks`);
  const [all, setAll] = useState(false);
  if (!data) return <PageState error={error} onRetry={() => void reload()} />;
  const n = data.next.story;
  const sounds = [...data.sounds].sort((a, b) => ORDER.indexOf(a.status) - ORDER.indexOf(b.status) || Number(b.met) - Number(a.met));
  return (
    <main className="sx-wrap">
      <header className="sx-head"><div><h1>Listen</h1><p className="lead">First only with your ears, then with the text, then in your own voice.</p></div></header>
      {n && <section className="sx-band listening"><div><small>Next for you</small><h2>{n.title}</h2><p>{n.summary}</p><BtnLink kind="primary" to={`/adult/listen/${n.id}`}>Listen</BtnLink></div><Bars /></section>}
      <section><div className="sx-h"><h2>Sounds that are easy to mix up</h2><span className="sx-row"><BtnLink to={sessionPath(user.settings.course, "skill:listening")}>Listening practice</BtnLink><Btn aria-expanded={all} onClick={() => setAll(!all)}>{all ? "Show fewer" : `All ${sounds.length} sounds`}</Btn></span></div><div className="sx-sounds">{(all ? sounds : sounds.slice(0, 5)).map((s) => <SoundTile key={s.id} s={s} />)}</div></section>
      {data.stages.map((st) => { const xs = data.talks.filter((t) => t.kind === "story" && t.stage === st.id); return xs.length > 0 && <section key={st.id}><h2>{st.title}</h2><div className="sx-talks">{xs.map((t) => <TalkTile key={t.id} t={t} to={`/adult/listen/${t.id}`} verb="Listen" />)}</div></section>; })}
    </main>
  );
}
const ORDER = ["weak", "shaky", "new", "good"];
export const Bars = () => <div className="sx-bars" aria-hidden="true">{[34, 62, 45, 88, 58, 100, 72, 40, 66, 92, 50, 30, 74, 54, 26].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>;

/** Plays the lines of a conversation one after another. */
function useLines(lines: TalkView["talk"]["lines"], rate: number) {
  const [at, setAt] = useState<number | null>(null);
  const run = useRef(0);
  useEffect(() => () => { run.current++; stop(); }, []);
  const halt = () => { run.current++; stop(); setAt(null); };
  async function from(i: number, only = false): Promise<boolean> {
    const mine = ++run.current;
    for (let k = i; k < lines.length; k++) {
      setAt(k);
      const { ar, who } = lines[k]!.arabic;
      const ok = await say(ar, who, rate);
      if (run.current !== mine) return false;
      if (!ok || only) { setAt(null); return ok; }
      await new Promise((r) => setTimeout(r, 350));
      if (run.current !== mine) return false;
    }
    setAt(null);
    return true;
  }
  return { at, from, halt };
}

const STEPS = [["ear", "Listen"], ["ask", "Understand"], ["read", "Read along"], ["shadow", "Shadow"]] as const;
type Step = (typeof STEPS)[number][0];
export function StoryPage() {
  const { id = "" } = useParams();
  const { user } = useSession();
  const [params] = useSearchParams();
  const { data, error, reload } = useLoad<TalkView>(`/courses/${user.settings.course}/talks/${id}`);
  if (!data) return <div className="sx-focus"><PageState error={error} onRetry={() => void reload()}><BtnLink to="/adult/listen">All stories</BtnLink></PageState></div>;
  return <Story key={id} v={data} start={params.get("step") === "shadow" ? "shadow" : "ear"} />;
}

function Story({ v, start }: { v: TalkView; start: Step }) {
  const go = useNavigate();
  const [step, setStep] = useState<Step>(start);
  const [rate, setRate] = useState(1);
  const [plays, setPlays] = useState(0);
  const { talk } = v, course = v.course.slug, base = `/api/adult/courses/${course}/talks/${talk.id}`;
  useStudyTime(course, step === "shadow" ? "speaking" : "listening");
  const save = (done: boolean, percent: number | null) => { api(`${base}/progress`, { body: { done, percent } }).catch(() => undefined); };
  useEffect(() => { api(`${base}/progress`, { body: { done: false } }).catch(() => undefined); }, [base]);
  const speed = <div className="sx-seg speed" role="group" aria-label="Speed">{[0.7, 0.85, 1].map((r) => <button key={r} type="button" aria-pressed={rate === r} onClick={() => setRate(r)}>{r === 1 ? "Natural" : r === 0.85 ? "Relaxed" : "Slow"}</button>)}</div>;
  return (
    <Focus title={talk.title} back="/adult/listen" tools={<span />}>
      <nav className="sx-steps4" aria-label="Steps">{STEPS.map(([k, label], i) => <button key={k} type="button" aria-current={step === k ? "step" : undefined} onClick={() => { stop(); setStep(k); }}><i>{i + 1}</i>{label}</button>)}</nav>
      {step === "ear" && <Ears v={v} rate={rate} speed={speed} plays={plays} onPlayed={() => setPlays((n) => n + 1)} onNext={() => setStep("ask")} />}
      {step === "ask" && <Ask v={v} base={base} onDone={(p) => { save(true, p); setStep("read"); }} />}
      {step === "read" && <ReadAlong v={v} rate={rate} speed={speed} onNext={() => setStep("shadow")} />}
      {step === "shadow" && <Shadow v={v} base={base} rate={rate} speed={speed} onDone={() => { save(true, null); void go("/adult/speak"); }} />}
    </Focus>
  );
}

function Ears({ v, rate, speed, plays, onPlayed, onNext }: { v: TalkView; rate: number; speed: React.ReactNode; plays: number; onPlayed: () => void; onNext: () => void }) {
  const { at, from, halt } = useLines(v.talk.lines, rate);
  const toggle = () => { if (at !== null) halt(); else void from(0).then((ok) => { if (ok) onPlayed(); }); };
  useKeys({ " ": toggle, Enter: () => { if (plays) onNext(); } });
  return (
    <section className="sx-ears">
      <h1>{v.talk.title}</h1>
      <p className="lead">{plays === 0 ? "Listen to the whole conversation without any text. You do not need every word: who is speaking, and what about?" : plays === 1 ? "Once more. You will hear things you missed the first time." : "You are ready for the questions."}</p>
      <button type="button" className={"sx-disc" + (at !== null ? " on" : "")} aria-label={at !== null ? "Stop" : "Play"} onClick={toggle}><Icon name={at !== null ? "pause" : "play"} size={44} /></button>
      <ol className="dots" aria-hidden="true">{v.talk.lines.map((l, i) => <li key={i} className={`${l.arabic.who} ${at !== null && i <= at ? "on" : ""}`} style={{ flexGrow: l.arabic.ar.length }} />)}</ol>
      {speed}
      <Btn kind={plays ? "primary" : undefined} onClick={() => { halt(); onNext(); }}>{plays ? "To the questions" : "Skip to the questions"}</Btn>
    </section>
  );
}

function Ask({ v, base, onDone }: { v: TalkView; base: string; onDone: (percent: number) => void }) {
  const [at, setAt] = useState(0);
  const [right, setRight] = useState(0);
  const { from, at: playing, halt } = useLines(v.talk.lines, 1);
  const q = v.questions[at]!;
  return (
    <section className="sx-mini sess">
      <p className="sx-part ear"><b>What did you understand?</b><span>{at + 1} of {v.questions.length}</span><Btn icon={playing !== null ? "stop" : "play"} onClick={() => { if (playing !== null) halt(); else void from(0); }}>{playing !== null ? "Stop" : "Play it again"}</Btn></p>
      <Drill key={q.id} q={q} base={base} source="practice" last={at === v.questions.length - 1} onResult={(r) => { halt(); if (r.correct) setRight((n) => n + 1); }} onNext={() => { stop(); if (at === v.questions.length - 1) onDone((100 * right) / v.questions.length); else setAt(at + 1); }} />
    </section>
  );
}

function ReadAlong({ v, rate, speed, onNext }: { v: TalkView; rate: number; speed: React.ReactNode; onNext: () => void }) {
  const { lines } = v.talk;
  const { at, from, halt } = useLines(lines, rate);
  const [english, setEnglish] = useState(true);
  const row = useRef<HTMLLIElement>(null);
  useEffect(() => { row.current?.scrollIntoView({ block: "nearest", behavior: "smooth" }); }, [at]);
  const toggle = () => { if (at !== null) halt(); else void from(0); };
  useKeys({ " ": toggle });
  const first = lines[0]!.arabic.who;
  return (
    <section className="sx-read4">
      <div className="bar"><Btn kind="primary" icon={at !== null ? "stop" : "play"} onClick={toggle}>{at !== null ? "Stop" : "Play all"}</Btn>{speed}<Btn icon="eye" aria-pressed={english} onClick={() => setEnglish(!english)}>{english ? "Hide English" : "Show English"}</Btn></div>
      <ol className="sx-chat">{lines.map((l, i) => <li key={i} ref={at === i ? row : undefined} className={(l.arabic.who === first ? "a" : "b") + (at === i ? " now" : "")}><button type="button" onClick={() => void from(i, true)} aria-label={`Listen: ${l.arabic.tr}`}><Ar size="lg">{l.arabic.ar}</Ar><Tr>{l.arabic.tr}</Tr>{english && <span className="en">{l.meaning}</span>}</button></li>)}</ol>
      <div className="foot"><p className="soft">Tap any line to hear it alone.</p><Btn kind="primary" icon="speaking" onClick={() => { halt(); onNext(); }}>Now shadow it</Btn></div>
    </section>
  );
}

/** Line by line in the learner's own voice: straight after the speaker, or together with them. */
function Shadow({ v, base, rate, speed, onDone }: { v: TalkView; base: string; rate: number; speed: React.ReactNode; onDone: () => void }) {
  const { lines } = v.talk;
  const [at, setAt] = useState(0);
  const [together, setTogether] = useState(false);
  const [hide, setHide] = useState(false);
  const [best, setBest] = useState<Record<number, number>>({});
  const [res, setRes] = useState<Heard>();
  const line = lines[at]!, { ar, who, tr } = line.arabic, id = v.say[at];
  const mic = useMic(async (wav) => {
    if (!id) return;
    const r = await checkSpeech(`${base}/say/${id}?source=practice`, wav);
    setRes(r); setBest((b) => ({ ...b, [at]: Math.max(b[at] ?? 0, r.score) }));
  }, 15);
  const move = (to: number) => { stop(); setAt(to); setRes(undefined); mic.clear(); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { void say(ar, who, rate); return stop; }, [at]);
  const press = () => void mic.toggle(together ? () => void say(ar, who, rate) : undefined);
  const next = () => { if (at < lines.length - 1) move(at + 1); else onDone(); };
  useKeys({ " ": press, ArrowRight: next, ArrowLeft: () => { if (at) move(at - 1); }, r: () => void say(ar, who, rate) });
  return (
    <section className="sx-shadow">
      <div className="bar"><div className="sx-seg" role="group" aria-label="When to speak"><button type="button" aria-pressed={!together} onClick={() => setTogether(false)}>After the speaker</button><button type="button" aria-pressed={together} onClick={() => setTogether(true)}>Together</button></div>{speed}<Btn icon="eye" aria-pressed={hide} onClick={() => setHide(!hide)}>{hide ? "Show text" : "Hide text"}</Btn></div>
      <ol className="dots" aria-hidden="true">{lines.map((_, i) => <li key={i} className={(best[i] !== undefined ? (best[i]! >= 70 ? "good" : "some") : "") + (i === at ? " at" : "")} />)}</ol>
      <div className="sx-say">
        <p className="line" lang="ar" dir="rtl">{hide && !res ? <span className="veil">…</span> : res ? res.words.map((w, i) => <span key={i} className={w.ok ? "ok" : "miss"}><Ar>{w.text}</Ar> </span>) : <Ar>{ar}</Ar>}</p>
        {!hide && <Tr>{tr}</Tr>}
        <p className="soft"><Rich text={line.meaning} /></p>
        <div className="sx-row acts"><Btn icon="listening" onClick={() => void say(ar, who, rate)}>Listen</Btn>{mic.mine && <Btn icon="speaking" onClick={() => { stop(); void new Audio(mic.mine).play(); }}>My voice</Btn>}</div>
        {mic.mine && mic.state !== "on" && <Waves model={recordingOf(ar, who)} mine={mic.mine} />}
        <MicButton mic={mic} onPress={press} />
        <p className="hint" role="status">{mic.note || (mic.state === "on" ? (together ? "Speak along with the voice, a breath behind it." : "Speak now, then tap to stop.") : mic.state === "working" ? "Listening to your recording…" : res ? `Match: ${res.score}%.${res.correct ? " Go on, or make it smoother." : " The marked words were not clear."}` : !canRecord() ? "This browser has no microphone. Say it aloud and compare by ear." : together ? "Put headphones on, tap, and speak with the voice." : "Listen, then tap and say it the same way.")}</p>
      </div>
      <div className="foot"><Btn icon="left" disabled={!at} onClick={() => move(at - 1)}>Back</Btn><span className="count">{at + 1} / {lines.length}</span><Btn kind={res?.correct || mic.state === "self" ? "primary" : undefined} onClick={next}>{at < lines.length - 1 ? "Next line" : "Finish"}</Btn></div>
    </section>
  );
}
