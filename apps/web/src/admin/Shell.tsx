import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { Icon } from "./ui";

type NavItem = { to: string; label: string; icon: string; end?: boolean };

/** The sidebar on large screens. Words match the five phone tabs, so nothing moves around between devices. */
const NAV: { label: string; items: NavItem[] }[] = [
  { label: "Overview", items: [{ to: "/admin", label: "Dashboard", icon: "dashboard", end: true }, { to: "/admin/today", label: "Today", icon: "today" }, { to: "/admin/stuck", label: "Stuck spots", icon: "alert" }, { to: "/admin/projects", label: "Projects", icon: "media" }] },
  { label: "People", items: [{ to: "/admin/students", label: "Children", icon: "students" }, { to: "/admin/classes", label: "Classes", icon: "classes" }, { to: "/admin/teachers", label: "Teachers", icon: "students" }, { to: "/admin/adults", label: "Adult learners", icon: "students" }] },
  { label: "Content", items: [{ to: "/admin/lessons", label: "Lessons", icon: "lessons" }, { to: "/admin/courses", label: "Courses", icon: "plan" }, { to: "/admin/prompt", label: "Next lesson prompt", icon: "upload" }, { to: "/admin/decks", label: "Flashcard decks", icon: "lessons" }, { to: "/admin/media", label: "Media library", icon: "media" }, { to: "/admin/plan", label: "Course plan", icon: "plan" }] },
  { label: "Assessment", items: [{ to: "/admin/progress", label: "Progress", icon: "reports" }, { to: "/admin/exams", label: "Exams", icon: "exams" }, { to: "/admin/reports", label: "Reports", icon: "reports" }, { to: "/admin/insights", label: "Question insights", icon: "exams" }] },
  { label: "System", items: [{ to: "/admin/ai-log", label: "AI replies", icon: "lessons" }, { to: "/admin/notifications", label: "Notifications", icon: "bell" }, { to: "/admin/settings", label: "Settings", icon: "settings" }] },
];

export type TabId = "today" | "children" | "content" | "progress" | "more";

/** The five phone tabs (docs/ANDROID_ADMIN_APP_PLAN.md section 5): where each screen lives and what the tab's second-level chips are. */
export const TABS: { id: TabId; label: string; icon: string; to: string; sections: string[]; chips: NavItem[] }[] = [
  { id: "today", label: "Today", icon: "today", to: "/admin/today", sections: ["", "today", "stuck", "projects"], chips: [{ to: "/admin/today", label: "Today", icon: "today" }, { to: "/admin", label: "Dashboard", icon: "dashboard", end: true }, { to: "/admin/stuck", label: "Stuck spots", icon: "alert" }, { to: "/admin/projects", label: "Projects", icon: "media" }] },
  { id: "children", label: "Children", icon: "students", to: "/admin/students", sections: ["students", "classes", "teachers"], chips: [{ to: "/admin/students", label: "Children", icon: "students" }, { to: "/admin/classes", label: "Classes", icon: "classes" }, { to: "/admin/teachers", label: "Teachers", icon: "students" }] },
  { id: "content", label: "Content", icon: "lessons", to: "/admin/lessons", sections: ["lessons", "courses", "decks", "media", "plan", "prompt"], chips: [{ to: "/admin/lessons", label: "Lessons", icon: "lessons" }, { to: "/admin/courses", label: "Courses", icon: "plan" }, { to: "/admin/decks", label: "Flashcards", icon: "lessons" }, { to: "/admin/media", label: "Media", icon: "media" }, { to: "/admin/plan", label: "Course plan", icon: "plan" }, { to: "/admin/prompt", label: "Next lesson", icon: "upload" }] },
  { id: "progress", label: "Progress", icon: "reports", to: "/admin/progress", sections: ["progress", "reports", "insights", "exams"], chips: [{ to: "/admin/progress", label: "Progress", icon: "reports" }, { to: "/admin/reports", label: "Reports", icon: "reports" }, { to: "/admin/insights", label: "Question insights", icon: "exams" }, { to: "/admin/exams", label: "Exams", icon: "exams" }] },
  { id: "more", label: "More", icon: "more", to: "/admin/more", sections: ["more", "settings", "ai-log", "notifications", "devices", "adults"], chips: [] },
];

export function tabFor(pathname: string): (typeof TABS)[number] {
  const section = pathname.replace(/^\/admin\/?/, "").split("/")[0] ?? "";
  return TABS.find((t) => t.sections.includes(section)) ?? TABS[0]!;
}

const SECTION_LABELS: Record<string, string> = { students: "Children", classes: "Classes", lessons: "Lessons", courses: "Courses", teachers: "Teachers", adults: "Adult learners", media: "Media library", prompt: "Next lesson prompt", decks: "Flashcard decks", stuck: "Stuck spots", plan: "Course plan", exams: "Exams", reports: "Reports", insights: "Question insights", today: "Today", projects: "Projects", progress: "Progress", "ai-log": "AI replies", settings: "Settings", more: "More", notifications: "Notifications", devices: "Devices" };

const CrumbCtx = createContext<(label: string | null) => void>(() => {});
/** A detail page calls this with its own name (for example a student's name) so the breadcrumb reads well. */
export function useCrumb(label: string | undefined) {
  const set = useContext(CrumbCtx);
  useEffect(() => { set(label ?? null); return () => set(null); }, [label, set]);
}

/** Tables turn into cards on a phone. This copies each column heading onto its cells so the card can print "Score: 80%". */
function useTableLabels(root: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const label = () => {
      for (const table of el.querySelectorAll<HTMLTableElement>("table.a-table")) {
        const heads = [...table.querySelectorAll<HTMLTableCellElement>("thead th")].map((th) => th.textContent?.trim() ?? "");
        for (const row of table.querySelectorAll<HTMLTableRowElement>("tbody tr")) {
          [...row.cells].forEach((td, i) => { if (heads[i] && td.dataset.label !== heads[i]) td.dataset.label = heads[i]; });
        }
      }
    };
    label();
    const mo = new MutationObserver(label);
    mo.observe(el, { childList: true, subtree: true });
    return () => mo.disconnect();
  }, [root]);
}

function useOnline() {
  const [online, setOnline] = useState(() => navigator.onLine);
  useEffect(() => {
    const up = () => setOnline(true), down = () => setOnline(false);
    window.addEventListener("online", up); window.addEventListener("offline", down);
    return () => { window.removeEventListener("online", up); window.removeEventListener("offline", down); };
  }, []);
  return online;
}

export function Shell({ email, children }: { email: string; children: ReactNode }) {
  const [leaf, setLeaf] = useState<string | null>(null);
  const { pathname } = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  const online = useOnline();
  useTableLabels(mainRef);
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  const parts = pathname.replace(/^\/admin\/?/, "").split("/").filter(Boolean);
  const section = parts[0];
  const sectionLabel = section ? SECTION_LABELS[section] ?? "Dashboard" : "Dashboard";
  const tab = tabFor(pathname);
  const isDetail = parts.length > 1;
  const showFab = tab.id === "content" && !isDetail && section !== "media";

  return (
    <div className="a-shell">
      <aside className="a-sidebar" aria-label="Main">
        <Link to="/admin" className="a-brand" style={{ textDecoration: "none" }}>
          <span className="a-brand-mark"><Icon name="mark" size={16} /></span>
          Learning Adventures
        </Link>
        <nav className="a-nav-group" style={{ gap: 14 }}>
          {NAV.map((g) => (
            <div className="a-nav-group" key={g.label}>
              <div className="a-nav-label">{g.label}</div>
              {g.items.map((i) => (
                <NavLink key={i.to} to={i.to} end={i.end} className={({ isActive }) => "a-nav-link" + (isActive ? " active" : "")}>
                  <Icon name={i.icon} /> {i.label}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
      </aside>

      {/* Navigation rail: tablets and an unfolded foldable (600 to 1023 px). Hidden on a phone and on a large screen. */}
      <nav className="a-rail" aria-label="Main">
        <Link to="/admin" className="a-rail-brand" aria-label="Learning Adventures"><span className="a-brand-mark"><Icon name="mark" size={16} /></span></Link>
        {TABS.map((t) => (
          <Link key={t.id} to={t.to} className={"a-rail-link" + (tab.id === t.id ? " active" : "")} aria-current={tab.id === t.id ? "page" : undefined}>
            <Icon name={t.icon} size={22} /><span>{t.label}</span>
          </Link>
        ))}
      </nav>

      <div className="a-main">
        <header className="a-topbar">
          <div className="a-row" style={{ minWidth: 0, flexWrap: "nowrap" }}>
            {isDetail && <button type="button" className="a-back" aria-label="Back" onClick={() => history.back()}><Icon name="arrow" size={18} /></button>}
            {!isDetail && <span className="a-top-brand"><span className="a-brand-mark"><Icon name="mark" size={16} /></span>LA Admin</span>}
            <nav className={"a-crumbs" + (isDetail ? " detail" : "")} aria-label="Breadcrumb">
              {section && <><Link to={`/admin/${section}`}>{sectionLabel}</Link></>}
              {!section && <span className="current">Dashboard</span>}
              {section && parts.length > 1 && <><span aria-hidden="true">/</span><span className="current">{leaf ?? "…"}</span></>}
            </nav>
          </div>
          <div className="a-row" style={{ flexWrap: "nowrap" }}>
            <a className="a-btn sm a-student-link" href="/" target="_blank" rel="noreferrer"><Icon name="external" size={14} /> Student site</a>
            <span className="a-faint a-email" title={email}>{email}</span>
          </div>
        </header>
        {tab.chips.length > 0 && !isDetail && (
          <nav className="a-subnav" aria-label={`${tab.label} sections`}>
            {tab.chips.map((c) => <NavLink key={c.to} to={c.to} end={c.end} className={({ isActive }) => "a-chip" + (isActive ? " on" : "")}>{c.label}</NavLink>)}
          </nav>
        )}
        {!online && <div className="a-offline" role="status"><Icon name="alert" size={16} /> You are offline. Showing what was saved last time.</div>}
        <main className="a-content" ref={mainRef}>
          <CrumbCtx.Provider value={setLeaf}>{children}</CrumbCtx.Provider>
        </main>
      </div>

      {showFab && <Link to="/admin/lessons/import" className="a-fab" aria-label="Import lesson"><Icon name="plus" size={22} /><span>Import</span></Link>}

      <nav className="a-bottomnav" aria-label="Main">
        {TABS.map((t) => (
          <Link key={t.id} to={t.to} className={"a-bn-link" + (tab.id === t.id ? " active" : "")} aria-current={tab.id === t.id ? "page" : undefined}>
            <span className="a-bn-pill"><Icon name={t.icon} size={22} /></span>
            <span>{t.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
