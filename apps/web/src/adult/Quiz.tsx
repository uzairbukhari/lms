import { useEffect, useMemo, useRef, useState } from "react";
import type { Answer } from "@lms/schema/adult";
import { api } from "../api";
import { useKeys, useSession } from "./context";
import { play } from "./audio";
import { Ar, Rich, hasArabic } from "./Text";
import type { Checked, LessonView, PublicQuestion } from "./types";
import { Btn, BtnLink, Icon, Kbd, Track, lessonPath, plural } from "./ui";

const KEYS = ["ضصثقفغعهخحجد", "شسيبلاتنمكطذ", "ئءؤرىةوزظأإآ"].map((r) => [...r]);

export function ArabicKeyboard({ onKey, onBack }: { onKey: (k: string) => void; onBack: () => void }) {
  return (
    <div className="sx-keys" dir="rtl" aria-label="Arabic keyboard">
      {KEYS.map((row, i) => <div key={i}>{row.map((k) => <button key={k} type="button" lang="ar" onClick={() => onKey(k)}>{k}</button>)}</div>)}
      <div><button type="button" className="space" onClick={() => onKey(" ")}>space</button><button type="button" onClick={onBack} aria-label="Delete last letter">⌫</button></div>
    </div>
  );
}

export const filled = (q: PublicQuestion, a: Answer) =>
  q.type === "match" ? Array.isArray(a) && a.filter(Boolean).length === q.left!.length : Array.isArray(a) ? a.length > 0 : !!a?.trim();

/** One question. Once `result` is set it is locked and shows which options were right and why. */
export function QuestionView({ q, answer, onAnswer, result }: { q: PublicQuestion; answer: Answer; onAnswer: (a: Answer) => void; result?: Checked }) {
  const list = Array.isArray(answer) ? answer : answer ? [answer] : [];
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);

  const toggle = (o: string) => {
    if (result) return;
    if (q.type === "single") onAnswer(o);
    else onAnswer(list.includes(o) ? list.filter((x) => x !== o) : [...list, o]);
  };
  const keys = Object.fromEntries((q.options ?? []).map((o, i) => [String(i + 1), () => toggle(o)]));
  useKeys(keys, !result && !!q.options);

  return (
    <div className="sx-question">
      {q.context && <div className="sx-context"><Rich text={q.context} /></div>}
      <h3 className="prompt"><Rich text={q.prompt} /></h3>
      {q.audio && <div className="sx-hear"><button type="button" className="big" aria-label="Play" onClick={() => void play(q.audio!)}><Icon name="listening" size={34} /></button><Btn kind="quiet" onClick={() => void play(q.audio!, true)}>Slowly</Btn></div>}
      {q.show && <p className="show"><Ar keep>{q.show}</Ar></p>}
      {q.type === "multi" && !result && <p className="soft">Choose every correct answer.</p>}

      {q.options && (
        <div className={"sx-options" + (q.options.every((o) => /^\{\{[^}]*\}\}$/.test(o)) ? " arabic" : "")} role={q.type === "single" ? "radiogroup" : "group"} aria-label="Answers">
          {q.options.map((o, i) => {
            const chosen = list.includes(o);
            const info = result?.options?.find((x) => x.text === o);
            const state = !info ? "" : info.correct ? " right" : chosen ? " wrong" : " idle";
            return (
              <button key={o} type="button" role={q.type === "single" ? "radio" : "checkbox"} aria-checked={chosen} disabled={!!result} className={"sx-option" + (chosen ? " chosen" : "") + state} onClick={() => toggle(o)}>
                <span className="n">{info?.correct ? "✓" : info && chosen ? "✕" : i + 1}</span>
                <span className="body"><span><Rich text={o} /></span>{info?.why && <small><Rich text={info.why} tr /></small>}</span>
              </button>
            );
          })}
        </div>
      )}

      {q.type === "type" && (
        <>
          <input ref={input} className={"sx-input big" + (result ? (result.correct ? " right" : " wrong") : "")} dir="auto" lang={q.arabic ? "ar" : undefined} value={list[0] ?? ""} readOnly={!!result} autoFocus aria-label="Your answer" placeholder={q.arabic ? "Type in Arabic (vowel marks are optional)" : "Type your answer"} onChange={(e) => onAnswer(e.target.value)} />
          {q.arabic && !result && <ArabicKeyboard onKey={(k) => { onAnswer((list[0] ?? "") + k); input.current?.focus(); }} onBack={() => onAnswer((list[0] ?? "").slice(0, -1))} />}
          {result && !result.correct && <p className="answer">Answer: <strong><Rich text={result.answers![0]!} /></strong></p>}
        </>
      )}

      {q.type === "match" && (
        <div className="sx-match">
          <ol>{q.left!.map((l, i) => {
            const mine = list[i];
            const ok = result && mine === result.pairs![i]![1];
            return (
              <li key={i}><button type="button" disabled={!!result} className={(active === i && !result ? "active" : "") + (result ? (ok ? " right" : " wrong") : "")} onClick={() => setActive(i)}>
                <span><Rich text={l} /></span><span className="to">{mine ? <Rich text={mine} /> : "…"}{result && !ok && <em> → <Rich text={result.pairs![i]![1]} /></em>}</span>
              </button></li>
            );
          })}</ol>
          {!result && <div className="bank">{q.right!.map((r) => {
            const used = list.includes(r);
            return <button key={r} type="button" className={used ? "used" : ""} onClick={() => {
              const next = q.left!.map((_, i) => (list[i] === r ? "" : list[i] ?? ""));
              next[active] = r;
              onAnswer(next);
              const gap = next.findIndex((x) => !x);
              if (gap >= 0) setActive(gap);
            }}><Rich text={r} /></button>;
          })}</div>}
        </div>
      )}

      {q.type === "order" && <Order q={q} list={list} onAnswer={onAnswer} result={result} />}
      {result?.explanation && <div className={"sx-why " + (result.correct ? "right" : "wrong")}><Rich text={result.explanation} tr /></div>}
    </div>
  );
}

function Order({ q, list, onAnswer, result }: { q: PublicQuestion; list: string[]; onAnswer: (a: Answer) => void; result?: Checked }) {
  const rtl = hasArabic(q.words!.join(""));
  // Words can repeat, so count how many of each are still in the bank.
  const left = [...q.words!];
  const used = q.words!.map(() => false);
  for (const w of list) { const i = left.findIndex((x, k) => x === w && !used[k]); if (i >= 0) used[i] = true; }
  return (
    <div className="sx-order" dir={rtl ? "rtl" : "ltr"}>
      <div className={"line" + (result ? (result.correct ? " right" : " wrong") : "")} aria-label="Your sentence">
        {list.length === 0 && <span className="soft" dir="ltr">Tap the words in order</span>}
        {list.map((w, i) => <button key={i} type="button" disabled={!!result} onClick={() => onAnswer(list.filter((_, k) => k !== i))}>{rtl ? <Ar>{w}</Ar> : w}</button>)}
      </div>
      {!result && <div className="bank">{q.words!.map((w, i) => <button key={i} type="button" disabled={used[i]} onClick={() => onAnswer([...list, w])}>{rtl ? <Ar>{w}</Ar> : w}</button>)}</div>}
      {result && !result.correct && <p className="answer">{rtl ? <Ar size="lg">{result.words!.join(" ")}</Ar> : <strong>{result.words!.join(" ")}</strong>}</p>}
    </div>
  );
}

type Result = { grade: number | null; practice: { right: number; total: number }; results: Checked[]; correct: number; total: number; percent: number; passed: boolean; passPercent: number };
type Draft = { mode: "full" | "missed"; answers: Record<string, Answer>; checked: Record<string, Checked>; at: number; began?: number };

/** The whole assessment: one question at a time with instant feedback, then a summary with "Retry missed questions". */
export function Quiz({ view, onDone }: { view: LessonView; onDone: () => void }) {
  const { user } = useSession();
  const base = `/api/adult/courses/${view.course.slug}/lessons/${view.lesson.id}`;
  const key = `lms-adult-quiz:${user.id}:${view.course.slug}:${view.lesson.id}`;
  const [draft, setDraft] = useState<Draft | null>(() => {
    try { return JSON.parse(localStorage.getItem(key) ?? "null") as Draft | null; } catch { return null; }
  });
  const [missed, setMissed] = useState(view.missed);
  const [result, setResult] = useState<Result | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    try { if (draft) localStorage.setItem(key, JSON.stringify(draft)); else localStorage.removeItem(key); } catch { /* private mode: the quiz still works, it just is not remembered */ }
  }, [draft, key]);

  const questions = useMemo(() => (draft?.mode === "missed" ? view.questions.filter((q) => missed.includes(q.id)) : view.questions), [draft?.mode, view.questions, missed]);
  const start = (mode: Draft["mode"]) => { setResult(null); setError(""); setDraft({ mode, answers: {}, checked: {}, at: 0, began: Date.now() }); };

  const q = draft ? questions[draft.at] : undefined;
  const checked = q && draft ? draft.checked[q.id] : undefined;
  const ready = !!q && filled(q, draft!.answers[q.id]);

  async function advance() {
    if (!draft || !q || busy) return;
    setError("");
    if (!checked) {
      if (!ready) return;
      setBusy(true);
      try {
        const r = await api<Checked>(`${base}/check`, { body: { id: q.id, answer: draft.answers[q.id] } });
        setDraft({ ...draft, checked: { ...draft.checked, [q.id]: r } });
      } catch (e) { setError(e instanceof Error ? e.message : "Could not check the answer."); }
      setBusy(false);
      return;
    }
    if (draft.at < questions.length - 1) { setDraft({ ...draft, at: draft.at + 1 }); return; }
    setBusy(true);
    try {
      const r = await api<Result>(`${base}/quiz`, { body: { mode: draft.mode, answers: draft.answers, seconds: draft.began ? Math.min(3600, (Date.now() - draft.began) / 1000) : 0 } });
      const wrong = new Set(r.results.filter((x) => !x.correct).map((x) => x.id));
      const right = new Set(r.results.filter((x) => x.correct).map((x) => x.id));
      setMissed([...new Set([...missed.filter((id) => !right.has(id)), ...wrong])]);
      setResult(r);
      setDraft(null);
      onDone();
    } catch (e) { setError(e instanceof Error ? e.message : "Could not save your score. Try again."); }
    setBusy(false);
  }
  useKeys({ Enter: () => void advance() }, !!q);

  if (result) {
    const wrong = result.results.filter((r) => !r.correct);
    return (
      <section className="sx-quiz done" aria-live="polite">
        <p className="score">{result.percent}<small>%</small></p>
        <h2>{result.passed ? "Passed" : missed.length === 0 ? "Every missed question corrected" : `${result.correct} of ${result.total} correct`}</h2>
        <p className="soft">{result.passed ? `${result.correct} of ${result.total} correct. This lesson is complete and its flashcards are in your review queue.` : missed.length === 0 ? `Take the full quiz again to pass at ${result.passPercent}%.` : `You need ${result.passPercent}% on the full quiz to complete this lesson.`}</p>
        {result.practice.total > 0 && view.questions.length === result.total && result.grade !== null && <p className="soft">Lesson grade so far: <b>{result.grade}%</b>, with {result.practice.right} of {result.practice.total} mini quiz answers right.</p>}
        <div className="sx-row">
          {missed.length > 0 && <Btn kind={result.passed ? undefined : "primary"} onClick={() => start("missed")}>Retry {plural(missed.length, "missed question")}</Btn>}
          {result.passed && view.next && <BtnLink kind="primary" to={lessonPath(view.course.slug, view.next.id)}>Next: {view.next.title}</BtnLink>}
          <Btn onClick={() => start("full")}>Take the full quiz again</Btn>
        </div>
        {wrong.length > 0 && <div className="wrongs"><h3>What to look at again</h3>{wrong.map((r) => {
          const qq = view.questions.find((x) => x.id === r.id)!;
          const right = r.options?.filter((o) => o.correct);
          return (
            <div key={r.id}>
              <p><strong><Rich text={qq.prompt} /></strong></p>
              <p>{right ? right.map((o) => o.text).map((t, i) => <span key={i}>{i > 0 && "; "}<Rich text={t} /></span>) : r.answers ? <Rich text={r.answers[0]!} /> : r.words ? <Rich text={r.words.join(" ")} /> : r.pairs!.map((p, i) => <span key={i}>{i > 0 && "; "}<Rich text={p[0]} /> = <Rich text={p[1]} /></span>)}</p>
              <p className="soft"><Rich text={r.explanation ?? right?.[0]?.why ?? ""} tr /></p>
            </div>
          );
        })}</div>}
      </section>
    );
  }

  if (!draft || !q) {
    return (
      <section className="sx-quiz intro">
        <h2>{view.lesson.kind === "checkpoint" ? "Stage checkpoint" : view.lesson.kind === "capstone" ? "Final assessment" : "Check your understanding"}</h2>
        <p className="soft">{plural(view.questions.length, "question")}, with an explanation after each one. 70% completes it.{view.best !== null && ` Your best so far: ${view.best}%.`}</p>
        <div className="sx-row">
          <Btn kind="primary" onClick={() => start("full")}>Start the quiz <Kbd>q</Kbd></Btn>
          {missed.length > 0 && <Btn onClick={() => start("missed")}>Retry {plural(missed.length, "missed question")}</Btn>}
        </div>
      </section>
    );
  }

  const last = draft.at === questions.length - 1;
  return (
    <section className="sx-quiz">
      <div className="bar">
        <Track label={`Question ${draft.at + 1} of ${questions.length}`} parts={questions.map((x) => ({ fill: draft.checked[x.id] ? 1 : 0 }))} />
        <span className="soft">{draft.mode === "missed" && "Missed questions · "}{draft.at + 1} / {questions.length}</span>
        <Btn kind="quiet" icon="close" aria-label="Leave the quiz" onClick={() => setDraft(null)} />
      </div>
      <form onSubmit={(e) => { e.preventDefault(); void advance(); }}>
        <QuestionView key={q.id + draft.mode} q={q} answer={draft.answers[q.id]} result={checked} onAnswer={(a) => setDraft({ ...draft, answers: { ...draft.answers, [q.id]: a } })} />
        {error && <p className="sx-error" role="alert">{error}</p>}
        <div className="sx-row foot">
          <span className={"verdict " + (checked ? (checked.correct ? "right" : "wrong") : "")} role="status">{checked && (checked.correct ? "Correct" : "Not quite")}</span>
          <Btn type="submit" kind="primary" disabled={busy || (!checked && !ready)}>{!checked ? "Check" : last ? "See your score" : "Continue"} <Kbd>↵</Kbd></Btn>
        </div>
      </form>
    </section>
  );
}
