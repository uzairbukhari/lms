import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router";
import { LEVEL_NAMES, SKILL_NAMES, type Level, type Skill } from "@lms/schema/adult";
import { useLoad } from "./context";
import { Dots, Drill } from "./Drill";
import { Ar, Rich, Speak } from "./Text";
import type { PublicQuestion, SkillLevel } from "./types";
import { Btn, BtnLink, Icon, PageState, Track, lessonPath, plural } from "./ui";

type Session = { course: { slug: string; title: string; language: "ar" | null }; questions: (PublicQuestion & { lesson: string; lessonTitle: string })[] };

/** Ten questions from everything studied so far, or from one skill or lesson. */
export function Practice() {
  const { course = "" } = useParams();
  const [params] = useSearchParams();
  const skill = params.get("skill") as Skill | null, lesson = params.get("lesson");
  const { data, error, reload } = useLoad<Session>(`/courses/${course}/practice?${new URLSearchParams({ ...(skill ? { skill } : {}), ...(lesson ? { lesson } : {}) }).toString()}`);
  const [at, setAt] = useState(0);
  const [marks, setMarks] = useState<(boolean | null)[]>([]);
  useEffect(() => { document.title = "Practice · Study"; }, []);
  useEffect(() => { setAt(0); setMarks(data?.questions.map(() => null) ?? []); }, [data]);
  if (!data) return <PageState error={error} onRetry={() => void reload()} />;
  const q = data.questions[at];
  const title = skill && SKILL_NAMES[skill] ? `${SKILL_NAMES[skill]} practice` : "Practice";
  if (!data.questions.length) return <main className="sx-wrap narrow"><div className="sx-empty"><h1>Nothing to practise yet</h1><p>Begin a lesson first. Practice draws on the lessons you have started.</p><BtnLink kind="primary" to={`/adult/courses/${course}`}>Go to the course</BtnLink></div></main>;
  if (!q) {
    const right = marks.filter(Boolean).length;
    const by = [...new Set(data.questions.map((x) => x.skill!))].map((s) => { const xs = data.questions.map((x, i) => [x.skill, marks[i]] as const).filter(([k]) => k === s); return { s, right: xs.filter(([, m]) => m).length, total: xs.length }; });
    return (
      <main className="sx-wrap narrow sx-mini done">
        <p className="tally"><b>{right}</b> / {marks.length}</p>
        <h1>{right === marks.length ? "Every one right" : right / marks.length >= 0.7 ? "Good session" : "That one was hard. It will come back."}</h1>
        <ul className="sx-bysk">{by.map((x) => <li key={x.s} className={x.s}><Icon name={x.s} size={16} /><span>{SKILL_NAMES[x.s]}</span><b>{x.right} / {x.total}</b></li>)}</ul>
        <div className="sx-row"><Btn kind="primary" onClick={() => void reload()}>Another ten</Btn><BtnLink to={`/adult/courses/${course}/progress`}>See your progress</BtnLink></div>
      </main>
    );
  }
  return (
    <main className="sx-wrap narrow sx-mini practice">
      <header><h1>{title}</h1><Dots marks={marks} at={at} /></header>
      <Drill key={q.lesson + q.id + at} q={q} base={`/api/adult/courses/${course}/lessons/${q.lesson}`} source="practice" last={at === data.questions.length - 1} onResult={(r) => setMarks((m) => m.map((x, i) => (i === at ? r.correct : x)))} onNext={() => setAt(at + 1)} />
      <p className="soft from">From <Link to={lessonPath(course, q.lesson)}>{q.lessonTitle}</Link></p>
    </main>
  );
}

type Cell = { level: Level; percent: number | null; answers: number } | null;
type ProgressData = {
  course: Session["course"]; skills: SkillLevel[];
  stages: { title: string; lessons: { id: string; title: string; kind: string; open: boolean; status: string | null; quiz: number | null; practice: { right: number; tried: number; total: number }; grade: number | null; cells: Cell[] }[] }[];
  grade: number | null; letter: string | null; graded: number; answers: number; right: number; minutes: number;
  days: { day: string; right: number; wrong: number }[];
  weak: { lesson: string; title: string; item: string; skill: Skill; misses: number; meaning: string }[];
};
const letter = (n: number) => (n >= 90 ? "A" : n >= 80 ? "B" : n >= 70 ? "C" : n >= 60 ? "D" : "E");

export function SkillBars({ course, skills }: { course: string; skills: SkillLevel[] }) {
  return <ul className="sx-skills">{skills.map((s) => (
    <li key={s.skill} className={s.skill}><Link to={`/adult/courses/${course}/practice?skill=${s.skill}`} title={`Practise ${SKILL_NAMES[s.skill].toLowerCase()}`}>
      <span className="ic"><Icon name={s.skill} size={18} /></span><b>{SKILL_NAMES[s.skill]}</b><small>{LEVEL_NAMES[s.level]}</small><em>{s.percent === null ? "" : `${s.percent}%`}</em>
      <Track label={`${SKILL_NAMES[s.skill]}: ${LEVEL_NAMES[s.level]}`} parts={[1, 2, 3, 4].map((n) => ({ fill: s.level >= n ? 1 : 0 }))} />
    </Link></li>
  ))}</ul>;
}

export function Progress() {
  const { course = "" } = useParams();
  const { data: d, error, reload } = useLoad<ProgressData>(`/courses/${course}/progress`);
  useEffect(() => { document.title = "Progress · Study"; }, []);
  if (!d) return <PageState error={error} onRetry={() => void reload()} />;
  const top = Math.max(10, ...d.days.map((x) => x.right + x.wrong));
  const date = (s: string) => new Date(`${s}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
  return (
    <main className="sx-wrap">
      <header className="sx-head"><div><p className="soft"><Link to={`/adult/courses/${course}`}>{d.course.title}</Link></p><h1>Progress</h1></div><BtnLink kind="primary" to={`/adult/courses/${course}/practice`}>Practise now</BtnLink></header>
      <section className="sx-stats four" aria-label="Totals">
        <div><strong>{d.letter ?? "–"}</strong><span>{d.grade === null ? "no grade yet" : `${d.grade}% over ${plural(d.graded, "lesson")}`}</span></div>
        <div><strong>{d.answers}</strong><span>{d.answers === 1 ? "answer" : "answers"}</span></div>
        <div><strong>{d.answers ? `${Math.round((100 * d.right) / d.answers)}%` : "–"}</strong><span>correct</span></div>
        <div><strong>{d.minutes}</strong><span>{d.minutes === 1 ? "minute" : "minutes"} answering</span></div>
      </section>
      <section><h2>Your skills</h2><SkillBars course={course} skills={d.skills} /></section>
      <section><h2>Mastery by lesson</h2>
        <p className="soft sx-key">{LEVEL_NAMES.map((n, i) => <span key={n}><i className={`cell l${i}`} />{n}</span>)}<span>Tap a square to practise it.</span></p>
        <div className="sx-scroll"><table className="sx-matrix"><thead><tr><th scope="col">Lesson</th>{d.skills.map((s) => <th key={s.skill} scope="col"><Icon name={s.skill} size={16} /><span>{SKILL_NAMES[s.skill]}</span></th>)}<th scope="col">Mini quizzes</th><th scope="col">Quiz</th><th scope="col">Grade</th></tr></thead>
          {d.stages.map((s) => <tbody key={s.title}><tr className="stage"><th colSpan={d.skills.length + 4} scope="colgroup">{s.title}</th></tr>{s.lessons.map((l) => (
            <tr key={l.id}><th scope="row">{l.open ? <Link to={lessonPath(course, l.id)}>{l.title}</Link> : <span className="soft">{l.title}</span>}</th>
              {l.cells.map((c, i) => { const s = d.skills[i]!.skill; const label = c ? `${SKILL_NAMES[s]}: ${LEVEL_NAMES[c.level]}${c.percent === null ? "" : `, ${c.percent}% over ${plural(c.answers, "answer")}`}` : "Not part of this lesson"; return <td key={s}>{c && l.open && l.kind === "lesson" ? <Link className={`cell l${c.level}`} title={label} aria-label={`${l.title}, ${label}`} to={`/adult/courses/${course}/practice?skill=${s}&lesson=${l.id}`}>{c.percent ?? ""}</Link> : <span className={c ? `cell l${c.level}` : "cell none"} title={label}>{c?.percent ?? ""}</span>}</td>; })}
              <td>{l.practice.total ? `${l.practice.right}/${l.practice.total}` : ""}</td><td>{l.quiz === null ? "" : `${l.quiz}%`}</td><td className="grade">{l.grade === null ? "" : <><b>{letter(l.grade)}</b> {l.grade}</>}</td></tr>
          ))}</tbody>)}
        </table></div>
        <p className="soft">A grade is 60% your best full quiz and 40% the mini quizzes. "Mastered" needs at least five answers, 90% right, on two different days.</p>
      </section>
      <div className="sx-cols">
        <section><h2>Answers a day, last four weeks</h2>
          <div className="sx-days" role="img" aria-label={`${d.answers} answers in all`}>{d.days.map((x) => <div key={x.day} title={`${date(x.day)}: ${x.right} right, ${x.wrong} wrong`}><i className="wrong" style={{ height: `${(100 * x.wrong) / top}%` }} /><i className="right" style={{ height: `${(100 * x.right) / top}%` }} /></div>)}</div>
          <p className="soft sx-axis"><span>{date(d.days[0]!.day)}</span><span className="legend"><i className="right" />right <i className="wrong" />wrong</span><span>today</span></p>
        </section>
        <section><h2>Go over these</h2>{d.weak.length ? <ul className="sx-list weak">{d.weak.map((w, i) => <li key={i}><div><span><Ar>{w.item}</Ar><Speak text={w.item} /></span><small><Rich text={w.meaning} /></small><Link to={lessonPath(course, w.lesson)}>{w.title}</Link></div></li>)}</ul> : <p className="soft">Words and sentences you miss are collected here until you get them right.</p>}</section>
      </div>
    </main>
  );
}
