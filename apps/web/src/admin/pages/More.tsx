import { Link } from "react-router";
import { Card, Icon, PageHeader } from "../ui";
import { appVersion, inAndroidApp, newerVersion } from "../lib/push";
import { useLoad } from "../ui";

type Row = { to: string; label: string; sub?: string; icon: string; external?: boolean };
const GROUPS: { title: string; rows: Row[] }[] = [
  { title: "Content", rows: [
    { to: "/admin/decks", label: "Flashcard decks", icon: "lessons" }, { to: "/admin/media", label: "Media library", sub: "Pictures and sounds", icon: "media" },
    { to: "/admin/plan", label: "Course plan", icon: "plan" }, { to: "/admin/prompt", label: "Next lesson prompt", sub: "Ask Claude for the next lesson", icon: "upload" },
  ] },
  { title: "Assessment", rows: [
    { to: "/admin/reports", label: "Reports", icon: "reports" }, { to: "/admin/insights", label: "Question insights", icon: "exams" }, { to: "/admin/exams", label: "Exams", icon: "exams" },
  ] },
  { title: "System", rows: [
    { to: "/admin", label: "AI usage", sub: "Dashboard", icon: "dashboard" }, { to: "/admin/ai-log", label: "AI replies", icon: "lessons" },
    { to: "/admin/notifications", label: "Notifications", sub: "What to hear about, and when", icon: "bell" },
    { to: "/admin/devices", label: "Devices and widget", sub: "Phones, Windows PCs, the home-screen widget", icon: "phone" },
    { to: "/admin/settings", label: "Settings", sub: "Backups, AI limit, security", icon: "settings" },
  ] },
  { title: "Adults", rows: [{ to: "/admin/adults", label: "Adult learners", sub: "Accounts for the study portal", icon: "students" }] },
  { title: "Account", rows: [
    { to: "/", label: "Open the student site", icon: "external", external: true },
    { to: "/cdn-cgi/access/logout", label: "Sign out", sub: "Ends your Cloudflare Access session", icon: "logout", external: true },
  ] },
];

/** The fifth tab: everything that is not one of the four daily destinations. */
export function More({ email }: { email: string }) {
  const latest = useLoad<{ version: string | null }>("/api/admin/android/latest");
  const app = inAndroidApp();
  const installed = appVersion();
  const newest = latest.data?.version ?? null;
  const update = newest && (app ? (installed ? newerVersion(newest, installed) : false) : true);
  return (
    <>
      <PageHeader title="More" description={`Signed in as ${email}${app ? ` · LA Admin app${installed ? ` ${installed}` : ""}` : ""}`} />
      {update && (
        <Card title={app ? "Update available" : "Install the Android app"} flush>
          <div className="a-more-group">
            <a href="/api/admin/android/apk" className="a-more-row"><Icon name="download" size={20} /><span className="grow"><span>{app ? `LA Admin ${newest}` : `Download LA Admin ${newest}`}</span><br /><span className="sub">{app ? `You have ${installed ?? "an older version"}. Tap, then open the downloaded file to update.` : "On your Android phone: tap, then open the downloaded file and allow installing from this browser."}</span></span><Icon name="chevron" size={16} /></a>
          </div>
        </Card>
      )}
      {GROUPS.map((g) => (
        <Card key={g.title} title={g.title} flush>
          <div className="a-more-group">
            {g.rows.map((r) => {
              const inner = <><Icon name={r.icon} size={20} /><span className="grow"><span>{r.label}</span>{r.sub && <><br /><span className="sub">{r.sub}</span></>}</span><Icon name="chevron" size={16} /></>;
              return r.external
                ? <a key={r.to} href={r.to} className="a-more-row" {...(r.to === "/" ? { target: "_blank", rel: "noreferrer" } : {})}>{inner}</a>
                : <Link key={r.to} to={r.to} className="a-more-row">{inner}</Link>;
            })}
          </div>
        </Card>
      ))}
    </>
  );
}
