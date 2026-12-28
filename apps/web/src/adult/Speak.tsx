import { Fragment, useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { SOUNDS, type Turn } from "@lms/schema/adult";
import { api } from "../api";
import { say, stop } from "./audio";
import { useKeys, useLoad, useSession } from "./context";
import { SoundTile, TalkTile } from "./Listen";
import { MicButton, checkSpeech, useMic, type Heard } from "./mic";
import { Focus, sessionPath } from "./Session";
import { Ar, Rich, Speak, Tr } from "./Text";
import { useStudyTime } from "./time";
import type { TalkView, Talks, Weak } from "./types";
import { Btn, BtnLink, Icon, PageState } from "./ui";

const useTitle = (t: string) => useEffect(() => { document.title = `${t} · Study`; }, [t]);

export function SpeakHub() {
  useTitle("Speak");
  const { user } = useSession(), course = user.settings.course;
  const { data, error, reload } = useLoad<Talks>(`/courses/${course}/talks`);
  if (!data) return <PageState error={error} onRetry={() => void reload()} />;
  const n = data.next.scene;
  const unclear = data.sounds.filter((s) => s.say.total >= 4 && s.say.percent! < 85).sort((a, b) => a.say.percent! - b.say.percent!).slice(0, 4);
  return (
    <main className="sx-wrap">
      <header className="sx-head"><div><h1>Speak</h1><p className="lead">Take part in a conversation, repeat after a speaker, or say things from memory.</p></div></header>
      {n && <section className="sx-band speaking"><div><small>Next conversation</small><h2>{n.title}</h2><p>{n.summary}</p><BtnLink kind="primary" to={`/adult/speak/${n.id}`}>Start talking</BtnLink></div><div className="bubbles" aria-hidden="true"><i /><i /><i /></div></section>}
      <section className="sx-two">
        <Link className="sx-door" to={sessionPath(course, "skill:speaking")}><Icon name="speaking" size={24} /><b>Say it from memory</b><small>You see the English and say the Arabic. Four minutes.</small></Link>
        {data.next.story && <Link className="sx-door" to={`/adult/listen/${data.next.story.id}?step=shadow`}><Icon name="loop" size={24} /><b>Shadow a speaker</b><small>{data.next.story.title}: repeat line by line and compare the two voices.</small></Link>}
      </section>
      {unclear.length > 0 && <section><h2>Sounds to make clearer</h2><div className="sx-sounds">{unclear.map((s) => <SoundTile key={s.id} s={s} />)}</div></section>}
      <section><h2>Conversations</h2><div className="sx-talks">{data.talks.filter((t) => t.kind === "scene").map((t) => <TalkTile key={t.id} t={t} to={`/adult/speak/${t.id}`} verb="Talk" />)}</div></section>
      <section><h2>Shadowing</h2><div className="sx-talks">{data.talks.filter((t) => t.kind === "story").map((t) => <TalkTile key={t.id} t={{ ...t, status: null }} to={`/adult/listen/${t.id}?step=shadow`} verb="Shadow" />)}</div></section>
    </main>
  );
}

export function ScenePage() {
  const { id = "" } = useParams();
  const { user } = useSession();
  const { data, error, reload } = useLoad<TalkView>(`/courses/${user.settings.course}/talks/${id}`);
  const [round, setRound] = useState(0);
  if (!data) return <div className="sx-focus"><PageState error={error} onRetry={() => void reload()}><BtnLink to="/adult/speak">All conversations</BtnLink></PageState></div>;
  return <Scene key={round} v={data} again={() => setRound(round + 1)} />;
}

type Said = { turn: Turn; reply?: number; tries: number; score?: number; mine?: string; hinted: boolean };
function Scene({ v, again }: { v: TalkView; again: () => void }) {
  const go = useNavigate();
  const { talk } = v, course = v.course.slug, base = `/api/adult/courses/${course}/talks/${talk.id}`;
  const turnOf = (id: string) => talk.turns.find((t) => t.id === id);
  const [begun, setBegun] = useState(false);
  const [past, setPast] = useState<Said[]>([]);
  const [turn, setTurn] = useState<Turn | undefined>(talk.turns[0]);
  const [tries, setTries] = useState(0);
  const [hint, setHint] = useState<number | null>(null);
  const [helped, setHelped] = useState(false);
  const [near, setNear] = useState<Heard>();
  const [text, setText] = useState(true);
  const end = useRef<HTMLDivElement>(null);
  const alive = useRef(true);
  useStudyTime(course, "speaking");
  useEffect(() => { alive.current = true; api(`${base}/progress`, { body: { done: false } }).catch(() => undefined); return () => { alive.current = false; stop(); }; }, [base]);
  useEffect(() => { if (begun && turn) void say(turn.line.arabic.ar, turn.line.arabic.who); }, [begun, turn]);
  useEffect(() => { end.current?.scrollIntoView({ block: "end", behavior: "smooth" }); }, [past, turn, hint, near, begun]);

  /** The reply counts, and the conversation goes where it leads. */
  function accept(reply: number, score?: number, mine?: string) {
    if (!turn) return;
    const all = [...past, { turn, reply, tries: tries + 1, score, mine, hinted: helped }];
    const to = turnOf(turn.replies[reply]!.to);
    setPast(all); setTries(0); setHint(null); setHelped(false); setNear(undefined);
    setTurn(to);
    if (!to) api(`${base}/progress`, { body: { done: true, percent: (100 * all.filter((s) => s.tries === 1 && !s.hinted).length) / all.length } }).catch(() => undefined);
  }
  const mic = useMic(async (wav, mine) => {
    const r = await checkSpeech(`${base}/reply/${turn!.id}`, wav);
    if (!alive.current) return;
    if (r.correct) accept(r.reply!, r.score, mine); else { setTries((n) => n + 1); setNear(r); setHint(r.reply!); setHelped(true); }
  });
  useKeys({ " ": () => void mic.toggle() }, begun && !!turn);

  if (!begun) return (
    <Focus title={talk.title} back="/adult/speak">
      <section className="sx-ears"><h1>{talk.title}</h1><p className="lead">{talk.summary}</p>
        <ul className="rules"><li><Icon name="listening" />You hear the other person.</li><li><Icon name="speaking" />You see what to answer in English, and say it in Arabic.</li><li><Icon name="hint" />Stuck? Tap a reply to see and hear it.</li></ul>
        <Btn kind="primary" autoFocus onClick={() => setBegun(true)}>Begin</Btn></section>
    </Focus>
  );
  const line = (t: Turn, now = false) => <li className={"them" + (now ? " now" : "")}><button type="button" onClick={() => void say(t.line.arabic.ar, t.line.arabic.who)} aria-label="Listen again"><Icon name="listening" size={18} />{text || !now ? <span><Ar size="lg">{t.line.arabic.ar}</Ar><span className="en">{t.line.meaning}</span></span> : <span className="soft">Tap to hear it again</span>}</button></li>;
  return (
    <Focus title={talk.title} back="/adult/speak" tools={turn ? <Btn kind="quiet" icon="eye" aria-pressed={text} onClick={() => setText(!text)}>{text ? "Ears only" : "Show text"}</Btn> : undefined}>
      <section className="sx-scene">
        <ol className="sx-chat">{past.map((s, i) => <Fragment key={i}>{line(s.turn)}<li className="me"><button type="button" onClick={() => { stop(); if (s.mine) void new Audio(s.mine).play(); else void say(s.turn.replies[s.reply!]!.arabic.ar, s.turn.replies[s.reply!]!.arabic.who); }} aria-label={s.mine ? "Hear yourself" : "Listen"}><span><Ar size="lg">{s.turn.replies[s.reply!]!.arabic.ar}</Ar>{s.score !== undefined && <span className="en">{s.score}% match</span>}</span></button></li></Fragment>)}{turn && line(turn, true)}</ol>
        {turn ? (
          <div className="answer">
            <p className="ask">{turn.replies.length > 1 ? "Answer in Arabic, whichever you like:" : "Answer in Arabic:"}</p>
            <ul className="ways">{turn.replies.map((r, i) => (
              <li key={i}><button type="button" className={hint === i ? "on" : ""} aria-expanded={hint === i} onClick={() => { setHint(hint === i ? null : i); setHelped(true); if (hint !== i) void say(r.arabic.ar, r.arabic.who); }}><span>{r.meaning}</span>{hint !== i && <Icon name="hint" size={18} />}</button>
                {hint === i && <div className="show"><p lang="ar" dir="rtl">{near?.reply === i ? near.words.map((w, k) => <span key={k} className={w.ok ? "ok" : "miss"}><Ar>{w.text}</Ar> </span>) : <Ar>{r.arabic.ar}</Ar>}</p><Tr>{r.arabic.tr}</Tr><span className="sx-row"><Btn icon="listening" onClick={() => void say(r.arabic.ar, r.arabic.who)}>Listen</Btn><Btn onClick={() => void say(r.arabic.ar, r.arabic.who, true)}>Slowly</Btn>{(mic.state === "self" || tries >= 2) && <Btn kind="primary" onClick={() => accept(i)}>{mic.state === "self" ? "I said it" : "Move on"}</Btn>}</span></div>}</li>
            ))}</ul>
            <MicButton mic={mic} />
            <p className="hint" role="status">{mic.note || (mic.state === "on" ? "Speak now, then tap to stop." : mic.state === "working" ? "Listening…" : near ? `That came through as "${near.heard}". Listen and try once more.` : mic.state === "self" ? "Say your answer aloud, then tap it to check yourself." : "Tap and answer.")}</p>
          </div>
        ) : <Ended said={past} onAgain={again} onLeave={() => void go("/adult/speak")} />}
        <div ref={end} />
      </section>
    </Focus>
  );
}

function Ended({ said, onAgain, onLeave }: { said: Said[]; onAgain: () => void; onLeave: () => void }) {
  const clean = said.filter((s) => s.tries === 1 && !s.hinted).length;
  const [playing, setPlaying] = useState(false);
  const live = useRef(true);
  const mine = useRef<HTMLAudioElement | null>(null);
  useEffect(() => { live.current = true; return () => { live.current = false; mine.current?.pause(); }; }, []);
  /** The whole conversation from beginning to end, with the learner's own voice in it. */
  async function replay() {
    setPlaying(true);
    for (const s of said) {
      if (!live.current) return;
      await say(s.turn.line.arabic.ar, s.turn.line.arabic.who);
      if (!live.current) return;
      const r = s.turn.replies[s.reply!]!.arabic;
      if (s.mine) await new Promise<void>((ok) => { const a = (mine.current = new Audio(s.mine)); a.onended = a.onerror = () => ok(); a.play().catch(() => ok()); });
      else await say(r.ar, r.who);
    }
    if (live.current) setPlaying(false);
  }
  return (
    <div className="sx-done">
      <p className="tally"><b>{clean}</b><span>of {said.length} answers without help</span></p>
      <h1>{clean === said.length ? "You held the whole conversation" : "You got through it in Arabic"}</h1>
      <p className="soft">{clean === said.length ? "Try it again and choose the other answers." : "Play it again soon: the second time, more of it comes by itself."}</p>
      <div className="sx-row"><Btn icon="play" disabled={playing} onClick={() => void replay()}>{playing ? "Playing…" : "Hear the whole conversation"}</Btn><Btn onClick={onAgain}>Again</Btn><Btn kind="primary" onClick={onLeave}>Done</Btn></div>
    </div>
  );
}

/** One pair of sounds: what the difference is, the words side by side, and then the test. */
export function SoundPage() {
  const { id = "" } = useParams();
  const { user } = useSession(), course = user.settings.course;
  const s = SOUNDS.find((x) => x.id === id);
  const { data } = useLoad<Weak>(`/courses/${course}/weak`);
  const state = data?.sounds.find((x) => x.id === id);
  useTitle(s?.title ?? "Sounds");
  useStudyTime(course, "listening");
  if (!s) return <PageState error={new Error("There is no such sound.")}><BtnLink to="/adult/listen">Back</BtnLink></PageState>;
  return (
    <main className="sx-wrap mid">
      <header className="sx-head"><div><BtnLink kind="quiet" to="/adult/listen"><Icon name="left" size={16} />Listen</BtnLink><h1>{s.title}</h1></div><BtnLink kind="primary" to={sessionPath(course, `sound:${s.id}`)}>Test my ear</BtnLink></header>
      <p className="lead"><Rich text={s.tip} /></p>
      <div className="sx-versus">
        {([[s.hard, 0], [s.easy, 2]] as const).map(([letter, k]) => <section key={k}><p className="glyph" lang="ar"><Ar keep>{letter}</Ar></p><ul>{s.pairs.map((p) => <li key={p[k]}><Ar size="lg" keep>{p[k]!}</Ar><small>{p[k + 1]}</small><span><Speak text={p[k]!} who="m" /><Speak text={p[k]!} who="f" /></span></li>)}</ul></section>)}
      </div>
      <p className="soft">Each word is recorded by a man and a woman. Hearing more than one speaker helps the ear find what stays the same.</p>
      {state && state.hear.total + state.say.total > 0 && <dl className="sx-facts"><div><dt>By ear</dt><dd>{state.hear.percent === null ? "–" : `${state.hear.percent}%`}<small>{state.hear.total} answers</small></dd></div><div><dt>Spoken</dt><dd>{state.say.percent === null ? "–" : `${state.say.percent}%`}<small>{state.say.total} words</small></dd></div></dl>}
    </main>
  );
}
