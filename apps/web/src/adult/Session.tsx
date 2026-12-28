import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { SKILL_NAMES, type Arabic } from "@lms/schema/adult";
import { api } from "../api";
import { useKeys, useLoad, useSession } from "./context";
import { Drill } from "./Drill";
import { Ar, Rich, Speak, Tr } from "./Text";
import { useStudyTime } from "./time";
import type { SessionData } from "./types";
import { Btn, BtnLink, Icon, PageState, lessonPath, plural } from "./ui";

/** Addresses a session: the daily one, or one on a single weak spot. */
export const sessionPath = (course: string, focus?: string) => `/adult/session?${new URLSearchParams({ course, ...(focus ? { focus } : {}) }).toString()}`;

/** A page that takes the whole screen: one thing at a time, a way out, and how far along it is. */
export function Focus({ title, back, at, total, marks, children, tools }: { title: string; back: string; at?: number; total?: number; marks?: (boolean | null)[]; children: React.ReactNode; tools?: React.ReactNode }) {
  const go = useNavigate();
  useEffect(() => { document.title = `${title} · Study`; }, [title]);
  return (
    <div className="sx-focus">
      <header>
        <Btn kind="quiet" icon="close" aria-label="Leave" onClick={() => void go(back)} />
        {total ? <div className="sx-line" role="progressbar" aria-label="Progress" aria-valuemin={0} aria-valuemax={total} aria-valuenow={at}>{Array.from({ length: total }, (_, i) => <i key={i} className={(marks?.[i] === true ? "right" : marks?.[i] === false ? "wrong" : "") + (i === at ? " at" : "")} />)}</div> : <span className="name">{title}</span>}
        {tools ?? (total ? <span className="count">{Math.min((at ?? 0) + 1, total)} / {total}</span> : <span />)}
      </header>
      <main>{children}</main>
    </div>
  );
}

const WHY: Record<string, string> = { review: "Due today, just before you would forget it", ear: "Tell two close sounds apart", weak: "You have missed these before", new: "From your latest lessons", speak: "Your turn to talk", focus: "" };

export function SessionPage() {
  const { user } = useSession();
  const [params] = useSearchParams();
  const course = params.get("course") ?? user.settings.course, focus = params.get("focus") ?? undefined;
  const minutes = focus ? 4 : Math.min(20, Math.max(4, Math.round(user.settings.goal * 0.55)));
  const { data, error, reload } = useLoad<SessionData>(`/courses/${course}/session?${new URLSearchParams({ minutes: String(minutes), ...(focus ? { focus } : {}) }).toString()}`);
  if (!data) return <div className="sx-focus"><PageState error={error} onRetry={() => void reload()}><BtnLink to="/adult">Back to today</BtnLink></PageState></div>;
  if (!data.questions.length) return <Focus title="Practice" back="/adult"><div className="sx-empty"><h1>Nothing to practise here yet</h1><p>Begin a lesson first. Practice draws on what you have studied.</p><BtnLink kind="primary" to={`/adult/courses/${course}`}>Go to the lessons</BtnLink></div></Focus>;
  return <Run key={data.questions.map((q) => q.id).join()} data={data} again={() => void reload()} />;
}

type Seen = { ok: boolean; item?: Arabic; explanation?: string };
function Run({ data, again }: { data: SessionData; again: () => void }) {
  const [at, setAt] = useState(0);
  const [seen, setSeen] = useState<Record<number, Seen>>({});
  const [began] = useState(() => Date.now());
  const [took, setTook] = useState(0);
  const qs = data.questions, q = qs[at], slug = data.course.slug;
  useStudyTime(slug, q?.skill === "speaking" ? "speaking" : q?.skill === "listening" ? "listening" : "other");
  const back = data.focus ? "/adult/progress" : "/adult";
  const title = data.focus ? "Practice" : "Today's session";
  const next = () => {
    if (at === qs.length - 1) {
      setTook(Math.max(1, Math.round((Date.now() - began) / 60_000)));
      if (!data.focus) api(`/api/adult/courses/${slug}/session/done`, { method: "POST" }).catch(() => undefined);
    }
    setAt(at + 1);
  };
  const marks = qs.map((_, i) => seen[i]?.ok ?? null);
  if (!q) return <Done data={data} seen={seen} minutes={took} back={back} again={again} />;
  const part = data.parts.find((p) => p.id === q.part)!, first = qs.findIndex((x) => x.part === q.part);
  return (
    <Focus title={title} back={back} at={at} total={qs.length} marks={marks}>
      <div className="sx-mini sess">
        <p className={`sx-part ${q.part}`}><b>{data.focus ? q.from : part.title}</b><span>{data.focus ? "" : at === first ? WHY[q.part] : `${at - first + 1} of ${part.count}`}</span></p>
        <Drill key={at} q={q} base={`/api/adult/courses/${slug}/${q.where}/${q.owner}`} source="practice" last={at === qs.length - 1} onResult={(r) => setSeen((s) => ({ ...s, [at]: { ok: r.correct, item: r.item, explanation: r.explanation } }))} onNext={next} />
      </div>
    </Focus>
  );
}

function Done({ data, seen, minutes, back, again }: { data: SessionData; seen: Record<number, Seen>; minutes: number; back: string; again: () => void }) {
  const go = useNavigate();
  const qs = data.questions, right = Object.values(seen).filter((s) => s.ok).length;
  const skills = useMemo(() => [...new Set(qs.map((x) => x.skill!))].map((s) => { const xs = qs.flatMap((x, i) => (x.skill === s ? [seen[i]?.ok] : [])); return { s, right: xs.filter(Boolean).length, total: xs.length }; }), [qs, seen]);
  const missed = qs.flatMap((x, i) => (seen[i] && !seen[i]!.ok ? [{ x, s: seen[i]! }] : [])).filter((m, i, all) => m.s.item && all.findIndex((n) => n.s.item?.ar === m.s.item!.ar) === i);
  const others = qs.filter((x, i) => seen[i] && !seen[i]!.ok && !seen[i]!.item).length;
  useKeys({ Enter: () => void go(back) });
  return (
    <Focus title="Session finished" back={back}>
      <div className="sx-done">
        <p className="tally"><b>{right}</b><span>of {qs.length} right</span></p>
        <h1>{right === qs.length ? "Every one of them" : right / qs.length >= 0.8 ? "A strong session" : right / qs.length >= 0.55 ? "Good work. The misses will come back soon." : "A hard one, and that is where learning happens"}</h1>
        <ul className="sx-bysk">{skills.map((x) => <li key={x.s} className={x.s}><Icon name={x.s} size={18} /><span>{SKILL_NAMES[x.s]}</span><b>{x.right}/{x.total}</b></li>)}</ul>
        {missed.length > 0 && <section><h2>Hear these once more</h2><ul className="sx-again">{missed.slice(0, 8).map(({ x, s }, i) => <li key={i}><Speak text={s.item!.ar} who={s.item!.who} /><Ar>{s.item!.ar}</Ar><Tr>{s.item!.tr}</Tr><small><Rich text={s.explanation ?? ""} /></small>{x.where === "lessons" && <Link to={lessonPath(data.course.slug, x.owner)}>{x.from}</Link>}</li>)}</ul></section>}
        {others > 0 && <p className="soft">{plural(others, "question")} will come back in the next session.</p>}
        <div className="sx-row"><Btn kind="primary" onClick={() => void go(back)}>Done{minutes ? ` · ${minutes} min` : ""}</Btn><Btn onClick={again}>Another round</Btn></div>
      </div>
    </Focus>
  );
}
