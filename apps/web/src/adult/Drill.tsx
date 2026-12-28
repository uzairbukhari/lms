import { useEffect, useRef, useState } from "react";
import { SKILL_NAMES, recordingOf, type Answer, type Arabic } from "@lms/schema/adult";
import { api } from "../api";
import { play, say, stop } from "./audio";
import { useKeys } from "./context";
import { QuestionView, filled } from "./Quiz";
import { MicButton, Waves, checkSpeech, useMic } from "./mic";
import { canRecord } from "./recorder";
import { Ar, Rich, Speak, Tr } from "./Text";
import type { Checked, PublicQuestion } from "./types";
import { Btn, Icon, Kbd } from "./ui";

export type Source = "mini" | "practice";
type Said = Omit<Checked, "words"> & { score?: number; heard?: string; words?: { text: string; ok: boolean }[] };

/** One exercise, start to finish: ask, mark, explain, go on. A single choice is marked as soon as it is tapped. */
export function Drill({ q, base, source, last, onResult, onNext }: { q: PublicQuestion; base: string; source: Source; last: boolean; onResult: (r: { correct: boolean; item?: Arabic; explanation?: string }) => void; onNext: () => void }) {
  const [answer, setAnswer] = useState<Answer>();
  const [result, setResult] = useState<Said>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const began = useRef(0);
  useEffect(() => {
    began.current = Date.now();
    if (q.audio) void play(q.audio);
    return stop;
  }, [q.audio]);

  const finish = (r: Said) => {
    setResult(r); onResult(r);
    // Hearing it again with the meaning in view is where the ear learns.
    if (r.item && q.type !== "speak" && recordingOf(r.item.ar, r.item.who)) void say(r.item.ar, r.item.who);
  };
  async function submit(a: Answer, self?: boolean) {
    if (busy || result) return;
    setBusy(true); setError("");
    try { finish(await api<Said>(`${base}/answer`, { body: { id: q.id, answer: a, self, source, seconds: (Date.now() - began.current) / 1000 } })); } catch (e) { setError(e instanceof Error ? e.message : "Could not save the answer. Try again."); setAnswer(undefined); }
    setBusy(false);
  }
  const ready = filled(q, answer);
  useKeys({ Enter: () => { if (result) onNext(); else if (ready) void submit(answer); }, ...(q.audio ? { " ": () => void play(q.audio!) } : {}) });

  return (
    <form className={`sx-drill ${q.skill}`} onSubmit={(e) => { e.preventDefault(); if (result) onNext(); else if (ready) void submit(answer); }}>
      <div className="body">
        <p className="skill"><Icon name={q.skill ?? "concepts"} size={15} />{SKILL_NAMES[q.skill ?? "concepts"]}</p>
        {q.type === "speak"
          ? <SayIt q={q} base={base} source={source} result={result} onDone={finish} onSelf={(ok) => void submit(undefined, ok)} />
          : <QuestionView q={q} answer={answer} result={result as Checked | undefined} onAnswer={(a) => { setAnswer(a); if (q.type === "single") void submit(a); }} />}
        {error && <p className="sx-error" role="alert">{error}</p>}
      </div>
      <div className={"sx-verdict" + (result ? (result.correct ? " right" : " wrong") : "")} role="status">
        {result ? <>
          <span className="mark"><Icon name={result.correct ? "check" : "close"} size={20} /></span>
          <div className="what"><b>{result.correct ? praise(q.id) : "Not quite"}</b>
            {result.item && q.type !== "speak" && <span className="item"><Ar>{result.item.ar}</Ar><Speak text={result.item.ar} who={result.item.who} /> <Tr>{result.item.tr}</Tr>{result.explanation && <span><Rich text={result.explanation} /></span>}</span>}
            {!result.item && result.explanation && <span className="why"><Rich text={result.explanation} tr /></span>}
          </div>
          <Btn type="submit" kind="primary" autoFocus>{last ? "Finish" : "Continue"} <Kbd>↵</Kbd></Btn>
        </> : q.type !== "single" && q.type !== "speak" ? <Btn type="submit" kind="primary" disabled={!ready || busy}>Check <Kbd>↵</Kbd></Btn> : null}
      </div>
    </form>
  );
}
const PRAISE = ["Correct", "That's it", "Well done", "Exactly", "Good ear"];
const praise = (id: string) => PRAISE[id.charCodeAt(id.length - 1) % (id.startsWith("l") ? 5 : 4)]!;

/** Say a sentence, and see which words came through. `recall` hides the Arabic, so it has to come from memory. */
function SayIt({ q, base, source, result, onDone, onSelf }: { q: PublicQuestion; base: string; source: Source; result?: Said; onDone: (r: Said) => void; onSelf: (ok: boolean) => void }) {
  const [again, setAgain] = useState<Said>();
  const [hint, setHint] = useState(false);
  const item = q.item!;
  const mic = useMic(async (wav) => {
    setAgain(undefined);
    const data = await checkSpeech<Said>(`${base}/say/${q.id}?source=${source}`, wav);
    if (data.correct) onDone(data); else setAgain(data);
  });
  useKeys({ " ": () => void mic.toggle() }, !result && canRecord());

  const shown = result ?? again;
  const hidden = !!q.recall && !hint && !shown && mic.state !== "self";
  const near = (result?.score ?? again?.score);
  return (
    <div className="sx-say">
      <h3 className="prompt"><Rich text={q.prompt} /></h3>
      {hidden ? <p className="line hush"><Btn kind="quiet" icon="hint" onClick={() => setHint(true)}>Show me the Arabic</Btn></p> : <>
        <p className="line" lang="ar" dir="rtl">{shown?.words ? shown.words.map((w, i) => <span key={i} className={w.ok ? "ok" : "miss"}><Ar>{w.text}</Ar> </span>) : <Ar>{item.ar}</Ar>}</p>
        <Tr>{item.tr}</Tr>
        {!q.recall && q.explanation && <p className="soft"><Rich text={q.explanation} /></p>}
        <div className="sx-row acts">
          <Btn icon="listening" onClick={() => void say(item.ar, item.who)}>Listen</Btn>
          <Btn onClick={() => void say(item.ar, item.who, true)}>Slowly</Btn>
          {mic.mine && <Btn icon="speaking" onClick={() => { stop(); void new Audio(mic.mine).play(); }}>My voice</Btn>}
        </div>
      </>}
      {mic.mine && !hidden && mic.state !== "on" && <Waves model={recordingOf(item.ar, item.who)} mine={mic.mine} />}
      {!result && <MicButton mic={mic} />}
      <p className="hint" role="status">{mic.note || (mic.state === "on" ? "Speak now, then tap to stop." : mic.state === "working" ? "Listening to your recording…" : near !== undefined ? `Match: ${near}%.${result ? "" : " The marked words were not clear. Listen once more and try again."}` : result ? "" : canRecord() ? "Tap the microphone and say it." : "Listen, say it aloud, then mark yourself.")}</p>
      {!result && mic.state === "self" && <div className="sx-row acts"><Btn onClick={() => onSelf(false)}>Not yet</Btn><Btn kind="primary" onClick={() => onSelf(true)}>I said it well</Btn></div>}
      {!result && again && <div className="sx-row acts"><Btn kind="quiet" onClick={() => onDone(again)}>Move on</Btn></div>}
    </div>
  );
}

/** The dots above a set of questions: which one this is and how the others went. */
export function Dots({ marks, at }: { marks: (boolean | null)[]; at: number }) {
  return <div className="sx-dots" role="img" aria-label={`Question ${Math.min(at + 1, marks.length)} of ${marks.length}`}>{marks.map((m, i) => <i key={i} className={(m === null ? "" : m ? "right" : "wrong") + (i === at ? " at" : "")} />)}</div>;
}

export type StopQuestion = PublicQuestion & { last: boolean | null };
/** A mini quiz between two parts of a lesson. */
export function MiniQuiz({ questions, base, onMark, onNext }: { questions: StopQuestion[]; base: string; onMark: (id: string, ok: boolean) => void; onNext: () => void }) {
  const [run, setRun] = useState<StopQuestion[]>(() => (questions.every((q) => q.last !== null) ? [] : questions));
  const [at, setAt] = useState(0);
  const [marks, setMarks] = useState<Record<string, boolean>>({});
  const q = run[at];
  const wrong = questions.filter((x) => x.last === false);
  const start = (qs: StopQuestion[]) => { setRun(qs); setAt(0); setMarks({}); };
  useKeys({ Enter: onNext }, !q);

  if (q) return (
    <section className="sx-mini" aria-label="Mini quiz">
      <header><h2>Mini quiz</h2><Dots marks={run.map((x) => marks[x.id] ?? null)} at={at} /></header>
      <Drill key={q.id + at} q={q} base={base} source="mini" last={at === run.length - 1} onResult={(r) => { setMarks((m) => ({ ...m, [q.id]: r.correct })); onMark(q.id, r.correct); }} onNext={() => setAt(at + 1)} />
    </section>
  );
  const right = questions.length - wrong.length;
  return (
    <section className="sx-mini done" aria-label="Mini quiz result">
      <p className="tally"><b>{right}</b> / {questions.length}</p>
      <h2>{wrong.length === 0 ? "All correct" : wrong.length === 1 ? "One to go over" : `${wrong.length} to go over`}</h2>
      <p className="soft">These answers count towards your grade for the lesson. A second try replaces the first.</p>
      <div className="sx-row">
        {wrong.length > 0 && <Btn kind="primary" onClick={() => start(wrong)}>Try the missed {wrong.length === 1 ? "one" : "ones"} again</Btn>}
        <Btn kind={wrong.length ? undefined : "primary"} onClick={onNext}>Carry on <Kbd>↵</Kbd></Btn>
        <Btn kind="quiet" onClick={() => start(questions)}>Repeat all</Btn>
      </div>
    </section>
  );
}
