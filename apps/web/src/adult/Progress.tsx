import { useEffect } from "react";
import { Link, useParams } from "react-router";
import { LEVEL_NAMES, SKILL_NAMES, type Level } from "@lms/schema/adult";
import { useLoad, useSession } from "./context";
import { SoundTile } from "./Listen";
import { Spots } from "./Pages";
import { sessionPath } from "./Session";
import { Ar, Rich, Speak } from "./Text";
import type { Coach, SkillLevel, Weak } from "./types";
import { BtnLink, Icon, PageState, Track, lessonPath, plural } from "./ui";

type Cell = { level: Level; percent: number | null; answers: number } | null;
type ProgressData = {
  course: { slug: string; title: string; language: "ar" | null }; skills: SkillLevel[];
  stages: { title: string; lessons: { id: string; title: string; kind: string; open: boolean; status: string | null; quiz: number | null; practice: { right: number; tried: number; total: number }; grade: number | null; cells: Cell[] }[] }[];
  grade: number | null; letter: string | null; graded: number; answers: number; right: number; minutes: number;
  days: { day: string; right: number; wrong: number }[];
};
const letter = (n: number) => (n >= 90 ? "A" : n >= 80 ? "B" : n >= 70 ? "C" : n >= 60 ? "D" : "E");

export function SkillBars({ course, skills }: { course: string; skills: SkillLevel[] }) {
  return <ul className="sx-skills">{skills.map((s) => (
    <li key={s.skill} className={s.skill}><Link to={sessionPath(course, `skill:${s.skill}`)} title={`Practise ${SKILL_NAMES[s.skill].toLowerCase()}`}>
      <span className="ic"><Icon name={s.skill} size={18} /></span><b>{SKILL_NAMES[s.skill]}</b><small>{LEVEL_NAMES[s.level]}</small><em>{s.percent === null ? "" : `${s.percent}%`}</em>
      <Track label={`${SKILL_NAMES[s.skill]}: ${LEVEL_NAMES[s.level]}`} parts={[1, 2, 3, 4].map((n) => ({ fill: s.level >= n ? 1 : 0 }))} />
    </Link></li>
  ))}</ul>;
}

const date = (s: string) => new Date(`${s}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
const mins = (s: number) => Math.round(s / 60);

export function Progress() {
  const { user } = useSession();
  const { course = user.settings.course } = useParams();
  const { data: d, error, reload } = useLoad<ProgressData>(`/courses/${course}/progress`);
  const { data: w } = useLoad<Weak>(`/courses/${course}/weak`);
  const { data: t } = useLoad<Coach>(`/courses/${course}/today`);
  useEffect(() => { document.title = "Progress · Study"; }, []);
  if (!d || !w || !t) return <PageState error={error} onRetry={() => void reload()} />;
  const arabic = d.course.language === "ar";
  const sum = (k: "listening" | "speaking" | "other") => mins(t.days.reduce((n, x) => n + x[k], 0));
  const top = Math.max(user.settings.goal * 60, ...t.days.map((x) => x.listening + x.speaking + x.other));
  const heard = w.sounds.filter((s) => s.hear.total + s.say.total > 0 || s.met);
  return (
    <main className="sx-wrap">
      <header className="sx-head"><div><h1>Progress</h1><p className="lead">{d.answers ? `${d.letter ? `Grade ${d.letter}, ${d.grade}% over ${plural(d.graded, "lesson")}. ` : ""}${plural(d.answers, "answer")} so far, ${Math.round((100 * d.right) / d.answers)}% right.` : "Your first answers will show up here."}</p></div><BtnLink kind="primary" to={sessionPath(course)}>Practise now</BtnLink></header>
      <section><h2>Your skills</h2><SkillBars course={course} skills={d.skills} /></section>

      <section><h2>Weak spots</h2>
        {w.spots.length ? <Spots course={course} spots={w.spots} /> : <p className="soft">{d.answers < 20 ? "After about twenty answers, what you find hard is listed here." : "Nothing stands out as weak at the moment."}</p>}
      </section>
      {heard.length > 0 && <section><div className="sx-h"><h2>Sounds</h2><BtnLink to="/adult/listen">All the sounds</BtnLink></div><div className="sx-sounds">{heard.map((s) => <SoundTile key={s.id} s={s} />)}</div></section>}
      {w.items.length > 0 && <section><div className="sx-h"><h2>{arabic ? "Words and sentences that keep slipping" : "Questions that keep going wrong"}</h2><BtnLink to={sessionPath(course, "words")}>Practise these</BtnLink></div>
        <ul className="sx-slips">{w.items.slice(0, 12).map((x) => <li key={x.item + x.lesson}>{x.arabic ? <><Speak text={x.item} /><Ar>{x.item}</Ar></> : <span className="q"><Rich text={x.item} /></span>}<small>{x.arabic && <Rich text={x.meaning} />}{!x.arabic && <Link to={lessonPath(course, x.lesson)}>{x.title}</Link>}</small><span className="sk" title={x.skills.map((s) => SKILL_NAMES[s]).join(", ")}>{x.skills.map((s) => <i key={s} className={s}><Icon name={s} size={14} /></i>)}</span></li>)}</ul></section>}

      <section><h2>Time, last four weeks</h2>
        <div className="sx-time"><div className="sx-days" role="img" aria-label={`Listening ${sum("listening")} minutes, speaking ${sum("speaking")} minutes, the rest ${sum("other")} minutes`}><span className="goal" style={{ bottom: `${(100 * user.settings.goal * 60) / top}%` }} />{t.days.map((x) => <div key={x.day} title={`${date(x.day)}: ${arabic ? `listening ${mins(x.listening)}, speaking ${mins(x.speaking)}, other ${mins(x.other)} min` : `${mins(x.listening + x.speaking + x.other)} min`}`}>{(["other", "speaking", "listening"] as const).map((k) => <i key={k} className={arabic ? k : "other"} style={{ height: `${(100 * x[k]) / top}%` }} />)}</div>)}</div>
          <p className="soft sx-axis"><span>{date(t.days[0]!.day)}</span><span>today</span></p></div>
        <dl className="sx-facts">{arabic && <><div className="listening"><dt>Listening</dt><dd>{sum("listening")}<small>min</small></dd></div><div className="speaking"><dt>Speaking</dt><dd>{sum("speaking")}<small>min</small></dd></div></>}<div className="other"><dt>{arabic ? "Everything else" : "Studying"}</dt><dd>{arabic ? sum("other") : sum("other") + sum("listening") + sum("speaking")}<small>min</small></dd></div></dl>
      </section>
      <section><h2>Mastery by lesson</h2>
        <p className="soft sx-key">{LEVEL_NAMES.map((n, i) => <span key={n}><i className={`cell l${i}`} />{n}</span>)}<span>Tap a square to practise it.</span></p>
        <div className="sx-scroll"><table className="sx-matrix"><thead><tr><th scope="col">Lesson</th>{d.skills.map((s) => <th key={s.skill} scope="col"><Icon name={s.skill} size={16} /><span>{SKILL_NAMES[s.skill]}</span></th>)}<th scope="col">Mini quizzes</th><th scope="col">Quiz</th><th scope="col">Grade</th></tr></thead>
          {d.stages.map((s) => <tbody key={s.title}><tr className="stage"><th colSpan={d.skills.length + 4} scope="colgroup">{s.title}</th></tr>{s.lessons.map((l) => (
            <tr key={l.id}><th scope="row">{l.open ? <Link to={lessonPath(course, l.id)}>{l.title}</Link> : <span className="soft">{l.title}</span>}</th>
              {l.cells.map((c, i) => { const s = d.skills[i]!.skill; const label = c ? `${SKILL_NAMES[s]}: ${LEVEL_NAMES[c.level]}${c.percent === null ? "" : `, ${c.percent}% over ${plural(c.answers, "answer")}`}` : "Not part of this lesson"; return <td key={s}>{c && l.open && l.kind === "lesson" ? <Link className={`cell l${c.level}`} title={label} aria-label={`${l.title}, ${label}`} to={sessionPath(course, `lesson:${l.id}:${s}`)}>{c.percent ?? ""}</Link> : <span className={c ? `cell l${c.level}` : "cell none"} title={label}>{c?.percent ?? ""}</span>}</td>; })}
              <td>{l.practice.total ? `${l.practice.right}/${l.practice.total}` : ""}</td><td>{l.quiz === null ? "" : `${l.quiz}%`}</td><td className="grade">{l.grade === null ? "" : <><b>{letter(l.grade)}</b> {l.grade}</>}</td></tr>
          ))}</tbody>)}
        </table></div>
        <p className="soft">A grade is 60% your best full quiz and 40% the mini quizzes. "Mastered" needs at least five answers, 90% right, on two different days.</p>
      </section>
    </main>
  );
}
