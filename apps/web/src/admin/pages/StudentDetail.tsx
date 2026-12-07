import { useState } from "react";
import { Link, useParams } from "react-router";
import { HOME_CHARACTERS, type HomeCharacter, type StudentCredentials, type StudentSummary } from "@lms/schema";
import { api } from "../../api";
import { CredentialsModal } from "../Credentials";
import { AttemptDrawer, Curve, day, subjectName, type Report } from "../reportParts";
import { useCrumb } from "../Shell";
import { ActionSheet, Avatar, Badge, Button, Card, EmptyState, ErrorNote, PageHeader, pct, Skeleton, StatTile, Tabs, ago, useFeedback, useLoad } from "../ui";

type Tab = "overview" | "lessons" | "card" | "skills" | "signins";
type MasteryRow = { lessonId: string; topicTitle: string; subject: string; subId: string; title: string; level: number; label: string; answered: number; correct: number; lastSeen: string | null };
type Logins = { logins: { id: string; ok: boolean; country: string | null; device: string | null; createdAt: string }[]; failed24h: number };

export function StudentDetail() {
  const { id = "" } = useParams();
  const [practice, setPractice] = useState(false);
  const report = useLoad<Report>(`/api/admin/reports/students/${id}${practice ? "?includePractice=1" : ""}`);
  const students = useLoad<{ students: StudentSummary[] }>("/api/admin/students");
  const logins = useLoad<Logins>(`/api/admin/students/${id}/logins`);
  const mastery = useLoad<{ skills: MasteryRow[] }>(`/api/admin/students/${id}/mastery`);
  const { toast } = useFeedback();
  const [tab, setTab] = useState<Tab>("overview");
  const [attempt, setAttempt] = useState("");
  const [creds, setCreds] = useState<StudentCredentials[]>([]);
  const [manage, setManage] = useState(false);
  const summary = students.data?.students.find((s) => s.id === id);
  const r = report.data;
  useCrumb(r?.student.displayName);

  async function setCharacter(c: HomeCharacter) {
    try {
      await api(`/api/admin/students/${id}`, { method: "PATCH", body: { homeCharacter: c } });
      await students.reload();
      toast(`Home page character is now ${c[0]!.toUpperCase()}${c.slice(1)}.`);
    } catch (e) { toast(e instanceof Error ? e.message : "Could not save the character.", true); }
  }

  async function newPassword() {
    try {
      const res = await api<{ credentials: StudentCredentials }>(`/api/admin/students/${id}/reset-password`, { method: "POST" });
      setCreds([res.credentials]);
    } catch (e) { toast(e instanceof Error ? e.message : "Could not reset the password.", true); }
  }

  if (report.error && !r) return <><PageHeader title="Student" /><ErrorNote error={report.error} /><Link to="/admin/students">Back to students</Link></>;
  if (!r) return <div className="a-card"><Skeleton rows={6} /></div>;
  const t = r.totals;
  return (
    <>
      {r.archive && (
        <div className="a-alert blue" role="note">Saved record from <Link to={`/admin/classes/${r.archive.classId}`}>{r.archive.className}</Link>, archived {r.archive.archivedAt.slice(0, 10)}. This is how {r.student.displayName} was doing when the class was archived.{" "}<Link to={`/admin/students/${r.archive.ofId}`}>Go to the current student</Link></div>
      )}
      <div className="a-page-head">
        <div className="a-person" style={{ gap: 14 }}>
          <Avatar name={r.student.displayName} large />
          <div>
            <h1>{r.student.displayName}</h1>
            <p className="a-muted" style={{ marginTop: 2 }}>
              {summary && <><code>{summary.username}</code> · <Badge tone={summary.isActive ? "green" : "slate"}>{summary.isActive ? "Active" : "Off"}</Badge> · </>}
              {summary?.classes.length ? summary.classes.map((c, i) => <span key={c.id}>{i > 0 && ", "}<Link to={`/admin/classes/${c.id}`}>{c.name}</Link></span>) : "No class"}
            </p>
          </div>
        </div>
        <div className="a-actions">
          {summary && (
            <label className="a-check a-hide-phone">Home character
              <select className="a-select" style={{ width: "auto", marginLeft: 6 }} value={summary.homeCharacter} onChange={(e) => void setCharacter(e.target.value as HomeCharacter)}>
                {HOME_CHARACTERS.map((c) => <option key={c} value={c}>{c[0]!.toUpperCase() + c.slice(1)}</option>)}
              </select>
            </label>
          )}
          <label className="a-check a-hide-phone"><input type="checkbox" checked={practice} onChange={(e) => setPractice(e.target.checked)} /> Include practice in numbers</label>
          <Link className="a-btn" to={`/admin/students/${id}/report-card`}>Report card</Link>
          <Link className="a-btn a-hide-phone" to={`/admin/prompt?student=${id}`}>Next lesson prompt</Link>
          <Button className="a-hide-phone" onClick={() => void newPassword()}>New password</Button>
          <a className="a-btn a-hide-phone" href={`/api/admin/reports/students/${id}/export.csv`}><span style={{ display: "inline-flex" }}>Export CSV</span></a>
          <Button className="a-phone-only" onClick={() => setManage(true)}>Manage</Button>
        </div>
      </div>

      <div className="a-grid cols-4">
        <StatTile label="Lessons completed" value={t.lessonsCompleted} hint={`${t.lessonsStarted} started`} />
        <StatTile label="Average quiz score" value={pct(t.averagePercent)} hint={`${t.gradedAttempts} graded · ${t.practiceAttempts} practice`} />
        <StatTile label="Time learning" value={`${t.minutesSpent} min`} hint={`${t.hintsUsed} hints used`} />
        <StatTile label="Last active" value={ago(t.lastActive)} />
      </div>

      {(r.previousClasses?.length ?? 0) > 0 && (
        <Card title="Previous classes" actions={<span className="a-faint">Saved records from classes that were archived</span>}>
          <ul className="a-list">{r.previousClasses!.map((p) => (
            <li key={p.recordId}><span><Link to={`/admin/classes/${p.classId}`}>{p.className}</Link> <span className="a-faint">archived {p.archivedAt.slice(0, 10)}</span></span><Link className="a-btn a-btn-sm" to={`/admin/students/${p.recordId}`}>View record</Link></li>
          ))}</ul>
        </Card>
      )}

      <Tabs<Tab> value={tab} onChange={setTab} tabs={[{ id: "overview", label: "Overview" }, { id: "lessons", label: "Lessons and attempts" }, { id: "card", label: "Report card" }, { id: "skills", label: "Skills to practise" }, { id: "signins", label: "Sign-ins" }]} />

      {tab === "overview" && (
        <Card title="Learning curve" actions={<span className="a-faint">Solid = graded{practice ? ", hollow = practice" : ""}</span>}><Curve points={r.curve} /></Card>
      )}

      {tab === "lessons" && (
        <Card flush>
          {r.lessons.length === 0 ? <EmptyState title="No quizzes yet" /> : (
            <div className="a-table-wrap"><table className="a-table">
              <thead><tr><th>Lesson</th><th>Subject</th><th>Course</th><th className="num">First try (graded)</th><th className="num">Best retake (practice)</th><th>Attempts</th></tr></thead>
              <tbody>{r.lessons.map((l) => (
                <tr key={l.lessonId}>
                  <td className="a-cell-title">{l.title}</td><td>{subjectName(l.subject)}</td><td>{l.courses.join(", ") || "–"}</td>
                  <td className="num">{pct(l.bestGraded)}</td><td className="num">{pct(l.bestPractice)}</td>
                  <td><div className="a-row" style={{ gap: 4 }}>{l.attempts.map((a) => (
                    <Button key={a.id} size="sm" onClick={() => setAttempt(a.id)} title={day(a.submittedAt)}>#{a.attemptNumber}{a.mode === "practice" ? " practice" : ""} · {pct(a.percent)}</Button>
                  ))}</div></td>
                </tr>
              ))}</tbody>
            </table></div>
          )}
        </Card>
      )}

      {tab === "card" && (
        <Card flush>
          {r.byCourse.length === 0 && r.classExams.length === 0 ? <EmptyState title="Nothing to report yet" /> : (
            <div className="a-table-wrap"><table className="a-table">
              <thead><tr><th>Course</th><th>Subject</th><th className="num">Lessons quizzed</th><th className="num">Average of best scores</th><th className="num">Course exam (best)</th></tr></thead>
              <tbody>
                {r.byCourse.map((c) => (
                  <tr key={c.courseId}><td className="a-cell-title">{c.title}</td><td>{subjectName(c.subject)}</td><td className="num">{c.lessonsQuizzed} of {c.lessonsTotal}</td><td className="num">{pct(c.lessonAverage)}</td><td className="num">{pct(c.examBest)}</td></tr>
                ))}
                {r.classExams.map((x) => (
                  <tr key={x.title}><td className="a-cell-title">{x.title}</td><td>Class exam</td><td className="num">–</td><td className="num">–</td><td className="num">{pct(x.best)}</td></tr>
                ))}
              </tbody>
            </table></div>
          )}
        </Card>
      )}

      {tab === "skills" && (
        <Card flush title="How well each part is known" actions={<span className="a-muted">New, Trying, Getting there, Got it, Mastered</span>}>
          {!mastery.data ? <Skeleton rows={4} /> : mastery.data.skills.length === 0 ? <EmptyState title="No skill data yet">Parts appear here after the first quiz on them.</EmptyState> : (
            <div className="a-table-wrap"><table className="a-table">
              <thead><tr><th>Part</th><th>Topic</th><th>Level</th><th>Right</th><th>Last answered</th></tr></thead>
              <tbody>{mastery.data.skills.map((m) => (
                <tr key={`${m.lessonId}:${m.subId}`}>
                  <td>{m.title}</td>
                  <td className="a-muted">{subjectName(m.subject)} · {m.topicTitle}</td>
                  <td><Badge tone={m.level >= 3 ? "green" : m.level === 2 ? "blue" : "amber"}>{m.label}</Badge></td>
                  <td className="a-muted">{m.correct}/{m.answered}</td>
                  <td className="a-muted">{m.lastSeen ? ago(m.lastSeen) : "—"}</td>
                </tr>
              ))}</tbody>
            </table></div>
          )}
        </Card>
      )}

      {tab === "signins" && (
        <Card flush title="Recent sign-ins" actions={logins.data && logins.data.failed24h > 0 ? <Badge tone="amber">{logins.data.failed24h} wrong in the last day</Badge> : undefined}>
          {!logins.data ? <Skeleton rows={3} /> : logins.data.logins.length === 0 ? <EmptyState title="No sign-ins recorded yet">Each time a password is typed on the sign-in page it is listed here, without the password.</EmptyState> : (
            <div className="a-table-wrap"><table className="a-table">
              <thead><tr><th>When</th><th>Result</th><th>Device</th><th>Country</th></tr></thead>
              <tbody>{logins.data.logins.map((l) => (
                <tr key={l.id}><td>{day(l.createdAt)} <span className="a-faint">{l.createdAt.slice(11, 16)} UTC</span></td><td><Badge tone={l.ok ? "green" : "red"}>{l.ok ? "Signed in" : "Wrong password"}</Badge></td><td>{l.device ?? "–"}</td><td>{l.country ?? "–"}</td></tr>
              ))}</tbody>
            </table></div>
          )}
        </Card>
      )}

      {manage && <ActionSheet title={`Manage ${r.student.displayName.split(" ")[0]}`} onClose={() => setManage(false)} items={[
        { label: "New password", onClick: () => void newPassword() },
        { label: "Next lesson prompt", to: `/admin/prompt?student=${id}` },
        { label: "Export CSV", onClick: () => { window.location.assign(`/api/admin/reports/students/${id}/export.csv`); } },
        { label: practice ? "Hide practice in numbers" : "Include practice in numbers", onClick: () => setPractice((p) => !p) },
      ]} />}
      {attempt && <AttemptDrawer attemptId={attempt} onClose={() => setAttempt("")} />}
      {creds.length > 0 && <CredentialsModal creds={creds} onClose={() => setCreds([])} />}
    </>
  );
}
