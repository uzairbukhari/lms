import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { Navigate, NavLink, Route, Routes, useLocation, useNavigate } from "react-router";
import "@fontsource/scheherazade-new/arabic-400.css";
import "@fontsource/scheherazade-new/arabic-700.css";
import "@fontsource-variable/literata/wght.css";
import "@fontsource-variable/literata/wght-italic.css";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-mono/400.css";
// Plex has no ḥ ṣ ḍ ṭ ẓ, so those letters come from Noto Sans.
import "@fontsource/noto-sans/latin-ext-400.css";
import "@fontsource/noto-sans/latin-ext-500.css";
import "@fontsource/noto-sans/latin-ext-600.css";
import "./adult.css";
import { api } from "../api";
import { SessionCtx, useLoad, useSession } from "./context";
import { Manage, ManageCourse } from "./Manage";
import { CoursePage, Courses, Notebook, Review, SettingsPage, Today } from "./Pages";
import { Practice, Progress } from "./Practice";
import { Reader } from "./Reader";
import type { AdultUser, Settings } from "./types";
import { Btn, Icon, Kbd, PageState, lessonPath } from "./ui";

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
        <h1>Study</h1>
        <p className="soft">The adult portal. Your progress, notes and reviews are yours alone.</p>
        <label>Username<input className="sx-input" autoComplete="username" autoCapitalize="none" autoCorrect="off" required autoFocus value={username} onChange={(e) => setUsername(e.target.value)} /></label>
        <label>Password<input className="sx-input" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} /></label>
        {error && <p className="sx-error" role="alert">{error}</p>}
        <Btn type="submit" kind="primary" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</Btn>
      </form>
    </main>
  );
}

const NAV = [["/adult", "today", "Today"], ["/adult/courses", "courses", "Courses"], ["/adult/review", "review", "Review"], ["/adult/notebook", "notebook", "Notebook"]] as const;

function Shell() {
  const { user } = useSession();
  const { pathname } = useLocation();
  const [find, setFind] = useState(false);
  useEffect(() => {
    const on = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setFind((x) => !x); } };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, []);
  useEffect(() => { setFind(false); if (!/^\/adult\/courses\/[^/]+\/./.test(pathname)) window.scrollTo(0, 0); }, [pathname]);
  return (
    <div className="sx-shell">
      <nav className="sx-nav" aria-label="Main">
        <NavLink to="/adult" end className="brand">Study</NavLink>
        {NAV.map(([to, icon, label]) => <NavLink key={to} to={to} end={to === "/adult"}><Icon name={icon} /><span>{label}</span></NavLink>)}
        <button type="button" onClick={() => setFind(true)}><Icon name="search" /><span>Find</span><Kbd>Ctrl K</Kbd></button>
        <div className="gap" />
        {user.canManage && <NavLink to="/adult/manage"><Icon name="manage" /><span>Manage</span></NavLink>}
        <NavLink to="/adult/settings"><Icon name="settings" /><span>{user.displayName}</span></NavLink>
      </nav>
      <div className="sx-main">
        <Routes>
          <Route index element={<Today />} />
          <Route path="courses" element={<Courses />} />
          <Route path="courses/:course" element={<CoursePage />} />
          <Route path="courses/:course/practice" element={<Practice />} />
          <Route path="courses/:course/progress" element={<Progress />} />
          <Route path="courses/:course/:lesson" element={<Reader />} />
          <Route path="review" element={<Review />} />
          <Route path="notebook" element={<Notebook />} />
          <Route path="settings" element={<SettingsPage />} />
          {user.canManage && <><Route path="manage" element={<Manage />} /><Route path="manage/:course" element={<ManageCourse />} /></>}
          <Route path="*" element={<Navigate to="/adult" replace />} />
        </Routes>
      </div>
      {find && <Finder onClose={() => setFind(false)} />}
    </div>
  );
}

function Finder({ onClose }: { onClose: () => void }) {
  const go = useNavigate();
  const { data } = useLoad<{ items: { course: string; courseTitle: string; stage: string; lesson: string; title: string }[] }>("/search-index");
  const [q, setQ] = useState("");
  const [at, setAt] = useState(0);
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const pages = NAV.map(([to, , title]) => ({ to, title, sub: "Page" }));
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
