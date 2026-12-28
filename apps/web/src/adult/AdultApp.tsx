import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { Navigate, NavLink, Route, Routes, useLocation, useNavigate, useParams, useSearchParams } from "react-router";
import "@fontsource/scheherazade-new/arabic-400.css";
import "@fontsource/scheherazade-new/arabic-700.css";
import "@fontsource-variable/literata/wght.css";
import "@fontsource-variable/literata/wght-italic.css";
import "@fontsource-variable/readex-pro/wght.css";
import "@fontsource/ibm-plex-mono/400.css";
// Readex Pro has no ḥ ṣ ḍ ṭ ẓ, so those letters come from Noto Sans.
import "@fontsource/noto-sans/latin-ext-400.css";
import "@fontsource/noto-sans/latin-ext-500.css";
import "@fontsource/noto-sans/latin-ext-600.css";
import "./adult.css";
import { api } from "../api";
import { SessionCtx, useLoad, useSession } from "./context";
import { Manage, ManageCourse } from "./Manage";
import { CoursePage, Courses, Notebook, Review, SettingsPage, Today } from "./Pages";
import { ListenHub, StoryPage } from "./Listen";
import { Progress } from "./Progress";
import { Reader } from "./Reader";
import { SessionPage, sessionPath } from "./Session";
import { ScenePage, SoundPage, SpeakHub } from "./Speak";
import type { AdultUser, CourseCard, Settings } from "./types";
import { Btn, BtnLink, Icon, Kbd, PageState, lessonPath } from "./ui";

/** Marks the page as the adult portal, so none of the children's theme shows behind it, and undoes it on leaving. */
function usePortal(theme: Settings["theme"]) {
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.portal = "adult";
    root.dataset.adultTheme = theme;
    root.style.background = ""; // set by index.html until this stylesheet arrived
    try { localStorage.setItem("lms-adult-theme", theme); } catch { /* only used to avoid a flash on the next visit */ }
    return () => { delete root.dataset.portal; delete root.dataset.adultTheme; };
  }, [theme]);
}
const savedTheme = (): Settings["theme"] => {
  try { const t = localStorage.getItem("lms-adult-theme"); return t === "light" || t === "sepia" || t === "dark" ? t : "system"; } catch { return "system"; }
};

export function AdultApp() {
  const [user, setUser] = useState<AdultUser | null | undefined>(undefined);
  const [failed, setFailed] = useState<Error>();
  usePortal(user?.settings.theme ?? savedTheme());

  const load = useCallback(() => { setFailed(undefined); api<{ user: AdultUser | null }>("/api/adult/me").then((r) => setUser(r.user)).catch((e: Error) => setFailed(e)); }, []);
  useEffect(load, [load]);

  const update = useCallback((patch: Partial<Settings>) => {
    setUser((u) => (u ? { ...u, settings: { ...u.settings, ...patch } } : u));
    api("/api/adult/me/settings", { method: "PATCH", body: patch }).catch(() => undefined);
  }, []);
  const signOut = useCallback(() => { void api("/api/adult/logout", { method: "POST" }).catch(() => undefined).then(() => setUser(null)); }, []);
  const session = useMemo(() => (user ? { user, update, signOut } : null), [user, update, signOut]);

  if (failed) return <div className="sx-root"><PageState error={failed} onRetry={load} /></div>;
  if (user === undefined) return <div className="sx-root"><PageState /></div>;
  if (!session) return <div className="sx-root"><SignIn onUser={setUser} /></div>;
  return <SessionCtx.Provider value={session}><div className="sx-root"><Shell /></div></SessionCtx.Provider>;
}

function SignIn({ onUser }: { onUser: (u: AdultUser) => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => { document.title = "Sign in · Study"; }, []);
  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true); setError("");
    try { onUser((await api<{ user: AdultUser }>("/api/adult/login", { body: { username, password } })).user); } catch (x) { setError(x instanceof Error ? x.message : "Could not sign in."); setPassword(""); setBusy(false); }
  }
  return (
    <main className="sx-signin">
      <form onSubmit={(e) => void submit(e)}>
        <p className="hello" lang="ar" dir="rtl">أَهْلًا وَسَهْلًا</p>
        <h1>Welcome back</h1>
        <p className="soft">Sign in to carry on where you stopped.</p>
        <label>Username<input className="sx-input" autoComplete="username" autoCapitalize="none" autoCorrect="off" required autoFocus value={username} onChange={(e) => setUsername(e.target.value)} /></label>
        <label>Password<input className="sx-input" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} /></label>
        {error && <p className="sx-error" role="alert">{error}</p>}
        <Btn type="submit" kind="primary" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</Btn>
      </form>
    </main>
  );
}

type Item = [to: string, icon: string, label: string, end?: boolean];
/** Arabic is heard and spoken, so it has its own places for that; every other course has one place to practise. */
const navOf = (course: string, arabic: boolean): Item[] => [
  ["/adult", "today", "Today", true],
  [`/adult/courses/${course}`, "courses", "Lessons", true],
  ...(arabic ? ([["/adult/listen", "listening", "Listen"], ["/adult/speak", "speaking", "Speak"]] as Item[]) : ([[sessionPath(course), "practice", "Practice"]] as Item[])),
  ["/adult/progress", "progress", "Progress"],
];
/** Lessons, sessions, stories and conversations take the whole screen. */
const FULL = /^\/adult\/(session|listen\/.|speak\/.|courses\/[^/]+\/(?!progress$|practice$).)/;

function Shell() {
  const { user, update } = useSession();
  const { pathname } = useLocation();
  const go = useNavigate();
  const [find, setFind] = useState(false);
  const { data } = useLoad<{ courses: CourseCard[] }>("/courses");
  const course = data?.courses.find((c) => c.slug === user.settings.course) ?? data?.courses[0];
  const arabic = course ? course.language === "ar" : user.settings.course === "arabic";
  const nav = navOf(course?.slug ?? user.settings.course, arabic);
  useEffect(() => {
    const on = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setFind((x) => !x); } };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, []);
  useEffect(() => { setFind(false); if (!/^\/adult\/courses\/[^/]+\/./.test(pathname)) window.scrollTo(0, 0); }, [pathname]);
  const pick = (slug: string) => { if (slug === "*") return void go("/adult/courses"); update({ course: slug }); void go("/adult"); };
  const chooser = <label className="sx-pick"><span className="hid">Course</span><select value={course?.slug ?? ""} onChange={(e) => pick(e.target.value)}>{(data?.courses ?? []).map((c) => <option key={c.slug} value={c.slug}>{c.short}</option>)}<option value="*">All courses…</option></select><Icon name="more" size={16} /></label>;
  const full = FULL.test(pathname);
  return (
    <div className={"sx-shell" + (full ? " full" : "")} data-course={course?.slug ?? user.settings.course}>
      {!full && <>
        <header className="sx-top">{chooser}<Btn kind="quiet" icon="search" aria-label="Find" onClick={() => setFind(true)} /><BtnLink kind="quiet" to="/adult/notebook"><Icon name="notebook" /><span className="hid">Notebook</span></BtnLink><BtnLink kind="quiet" to="/adult/settings"><Icon name="settings" /><span className="hid">Settings</span></BtnLink></header>
        <nav className="sx-nav" aria-label="Main">
          {chooser}
          {nav.map(([to, icon, label, end]) => <NavLink key={to} to={to} end={end}><Icon name={icon} size={20} /><span>{label}</span></NavLink>)}
          <div className="gap" />
          <div className="extra">
            <button type="button" onClick={() => setFind(true)}><Icon name="search" /><span>Find</span><Kbd>Ctrl K</Kbd></button>
            <NavLink to="/adult/notebook"><Icon name="notebook" /><span>Notebook</span></NavLink>
            {user.canManage && <NavLink to="/adult/manage"><Icon name="manage" /><span>Manage</span></NavLink>}
            <NavLink to="/adult/settings"><Icon name="settings" /><span>{user.displayName}</span></NavLink>
          </div>
        </nav>
      </>}
      <div className="sx-main">
        <Routes>
          <Route index element={<Today />} />
          <Route path="session" element={<SessionPage />} />
          <Route path="listen" element={arabic ? <ListenHub /> : <Navigate to="/adult" replace />} />
          <Route path="listen/:id" element={<StoryPage />} />
          <Route path="speak" element={arabic ? <SpeakHub /> : <Navigate to="/adult" replace />} />
          <Route path="speak/:id" element={<ScenePage />} />
          <Route path="sounds/:id" element={<SoundPage />} />
          <Route path="progress" element={<Progress />} />
          <Route path="courses" element={<Courses />} />
          <Route path="courses/:course" element={<CoursePage />} />
          <Route path="courses/:course/practice" element={<OldPractice />} />
          <Route path="courses/:course/progress" element={<Progress />} />
          <Route path="courses/:course/:lesson" element={<Reader />} />
          <Route path="review" element={<Review />} />
          <Route path="notebook" element={<Notebook />} />
          <Route path="settings" element={<SettingsPage />} />
          {user.canManage && <><Route path="manage" element={<Manage />} /><Route path="manage/:course" element={<ManageCourse />} /></>}
          <Route path="*" element={<Navigate to="/adult" replace />} />
        </Routes>
      </div>
      {find && <Finder pages={nav} onClose={() => setFind(false)} />}
    </div>
  );
}

/** Addresses from before the daily session, kept working for bookmarks. */
function OldPractice() {
  const { course = "" } = useParams();
  const [p] = useSearchParams();
  const skill = p.get("skill"), lesson = p.get("lesson");
  return <Navigate replace to={sessionPath(course, lesson ? `lesson:${lesson}${skill ? `:${skill}` : ""}` : skill ? `skill:${skill}` : undefined)} />;
}

function Finder({ pages: nav, onClose }: { pages: Item[]; onClose: () => void }) {
  const go = useNavigate();
  const { data } = useLoad<{ items: { course: string; courseTitle: string; stage: string; lesson: string; title: string }[] }>("/search-index");
  const [q, setQ] = useState("");
  const [at, setAt] = useState(0);
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const pages = [...nav.map(([to, , title]) => ({ to, title, sub: "Page" })), { to: "/adult/review", title: "Flashcards", sub: "Page" }, { to: "/adult/notebook", title: "Notebook", sub: "Page" }, { to: "/adult/courses", title: "All courses", sub: "Page" }];
  const hits = [...pages, ...(data?.items ?? []).map((i) => ({ to: lessonPath(i.course, i.lesson), title: i.title, sub: `${i.courseTitle}, ${i.stage}` }))]
    .filter((x) => words.every((w) => `${x.title} ${x.sub}`.toLowerCase().includes(w))).slice(0, 9);
  const pick = (i: number) => { const h = hits[i]; if (h) { onClose(); void go(h.to); } };
  return (
    <div className="sx-finder sx-dialog" role="dialog" aria-modal="true" aria-label="Find a lesson" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div>
        <input autoFocus placeholder="Find a lesson or page" aria-label="Find a lesson or page" value={q} onChange={(e) => { setQ(e.target.value); setAt(0); }} onKeyDown={(e) => {
          if (e.key === "Escape") onClose();
          else if (e.key === "Enter") pick(at);
          else if (e.key === "ArrowDown") { e.preventDefault(); setAt((n) => Math.min(n + 1, hits.length - 1)); }
          else if (e.key === "ArrowUp") { e.preventDefault(); setAt((n) => Math.max(n - 1, 0)); }
        }} />
        <ul>{hits.map((h, i) => <li key={h.to}><button type="button" className={i === at ? "on" : ""} onMouseEnter={() => setAt(i)} onClick={() => pick(i)}>{h.title}<small>{h.sub}</small></button></li>)}{!hits.length && <li className="soft none">No lesson matches.</li>}</ul>
      </div>
    </div>
  );
}
