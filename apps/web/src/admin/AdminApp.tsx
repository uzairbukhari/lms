import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router";
import { api, ApiError } from "../api";
import { LessonPlayer } from "../pages/LessonPlayer";
import "./admin.css";
import { Shell } from "./Shell";
import { AppLock } from "./AppLock";
import { registerAdminWorker } from "./lib/push";
import { More } from "./pages/More";
import { Notifications } from "./pages/Notifications";
import { DevicesPage } from "./pages/Devices";
import { ShareReceived } from "./pages/ShareReceived";
import { FeedbackProvider } from "./ui";
import { AiLog } from "./pages/AiLog";
import { ClassDetail } from "./pages/ClassDetail";
import { Classes } from "./pages/Classes";
import { Adults } from "./pages/Adults";
import { Teachers } from "./pages/Teachers";
import { Courses } from "./pages/Courses";
import { CourseBuilder } from "./pages/CourseBuilder";
import { DeckPrint, Decks } from "./pages/Decks";
import { Stuck } from "./pages/Stuck";
import { Dashboard } from "./pages/Dashboard";
import { Exams } from "./pages/Exams";
import { LessonEdit } from "./pages/LessonEdit";
import { PromptBuilder } from "./pages/Prompt";
import { ReportCard } from "./pages/ReportCard";
import { Insights } from "./pages/Insights";
import { Progress } from "./pages/Progress";
import { Projects } from "./pages/Projects";
import { Today } from "./pages/Today";
import { LessonImport } from "./pages/LessonImport";
import { LessonVideos } from "./pages/LessonVideos";
import { Lessons } from "./pages/Lessons";
import { Media } from "./pages/Media";
import { PlanDetail, PlanList } from "./pages/Plan";
import { Reports } from "./pages/Reports";
import { Settings } from "./pages/Settings";
import { StudentDetail } from "./pages/StudentDetail";
import { Students } from "./pages/Students";

type Gate = "checking" | { email: string } | { error: string };

/** The admin is its own installable app: swap in its manifest (the student site keeps /manifest.webmanifest). */
function useAdminManifest() {
  useEffect(() => {
    const link = document.querySelector<HTMLLinkElement>('link[rel="manifest"]');
    const old = link?.getAttribute("href");
    link?.setAttribute("href", "/admin.webmanifest");
    link?.setAttribute("crossorigin", "use-credentials");
    const theme = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    const oldTheme = theme?.content;
    if (theme) theme.content = "#4338ca";
    void registerAdminWorker();
    return () => { if (old) link?.setAttribute("href", old); if (theme && oldTheme) theme.content = oldTheme; };
  }, []);
}

/** A phone or an unfolded foldable lands on Today; a big screen lands on the Dashboard. */
function Landing() {
  return window.matchMedia("(max-width: 1023px)").matches ? <Navigate to="/admin/today" replace /> : <Dashboard />;
}

export function AdminApp() {
  const [gate, setGate] = useState<Gate>("checking");
  useAdminManifest();

  useEffect(() => {
    api<{ admin: { email: string } }>("/api/admin/me")
      .then((r) => setGate({ email: r.admin.email }))
      .catch((e: unknown) => {
        const status = e instanceof ApiError ? e.status : 0;
        setGate({ error: status === 401 ? "Please sign in with your Cloudflare Access login." : status === 403 ? "This account is not allowed to manage the site." : "Could not reach the server." });
      });
  }, []);

  if (gate === "checking") return <div className="admin-root" style={{ padding: 32 }} role="status">Checking…</div>;
  if ("error" in gate) return <div className="admin-root" style={{ padding: 32 }} role="alert">{gate.error}</div>;

  return (
    <>
    <AppLock />
    <Routes>
      {/* The preview shows a lesson exactly as a child sees it, so it sits outside the admin shell and styling. */}
      <Route path="lessons/:id/preview" element={<LessonPlayer mode="preview" />} />
      <Route path="lessons/:id/preview/part/:subId" element={<LessonPlayer mode="adminPart" />} />
      <Route path="*" element={
        <div className="admin-root">
          <FeedbackProvider>
            <Shell email={gate.email}>
              <Routes>
                <Route index element={<Landing />} />
                <Route path="more" element={<More email={gate.email} />} />
                <Route path="notifications" element={<Notifications />} />
                <Route path="devices" element={<DevicesPage />} />
                <Route path="share-received" element={<ShareReceived />} />
                <Route path="students" element={<Students />} />
                <Route path="students/:id" element={<StudentDetail />} />
                <Route path="classes" element={<Classes />} />
                <Route path="classes/:id" element={<ClassDetail />} />
                <Route path="lessons" element={<Lessons />} />
                <Route path="courses" element={<Courses />} />
                <Route path="teachers" element={<Teachers />} />
                <Route path="adults" element={<Adults />} />
                <Route path="courses/:id" element={<CourseBuilder />} />
                <Route path="lessons/import" element={<LessonImport />} />
                <Route path="lessons/:id/edit" element={<LessonEdit />} />
                <Route path="prompt" element={<PromptBuilder />} />
                <Route path="students/:id/report-card" element={<ReportCard />} />
                <Route path="lessons/:id/videos" element={<LessonVideos />} />
                <Route path="media" element={<Media />} />
                <Route path="plan" element={<PlanList />} />
                <Route path="plan/:courseId" element={<PlanDetail />} />
                <Route path="exams" element={<Exams />} />
                <Route path="reports" element={<Reports />} />
                <Route path="insights" element={<Insights />} />
                <Route path="today" element={<Today />} />
                <Route path="projects" element={<Projects />} />
                <Route path="progress" element={<Progress />} />
                <Route path="stuck" element={<Stuck />} />
                <Route path="decks" element={<Decks />} />
                <Route path="decks/:id/print" element={<DeckPrint />} />
                <Route path="ai-log" element={<AiLog />} />
                <Route path="settings" element={<Settings email={gate.email} />} />
                <Route path="*" element={<Navigate to="/admin" replace />} />
              </Routes>
            </Shell>
          </FeedbackProvider>
        </div>
      } />
    </Routes>
    </>
  );
}
