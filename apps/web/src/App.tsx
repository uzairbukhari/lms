import { SubjectPathPage } from "./pages/SubjectPath";
import { TopicPage } from "./pages/TopicPage";
import { BrowserRouter, Route, Routes } from "react-router";
import { AuthProvider, useAuth } from "./auth";
import { Loader } from "./components/Loader";
import { Ambient } from "./anim/Ambient";
import { Splash, SCENES, DRAWN_SCENES, type SplashScene } from "./anim/Splash";
import { Suspense, lazy, useState } from "react";
import { LessonPlayer } from "./pages/LessonPlayer";
import { Login } from "./pages/Login";
import { StudentHome } from "./pages/StudentHome";

/** The adults' study portal: its own accounts, styling and API. It sits outside AuthProvider, so it never touches a child's session. */
const AdultApp = lazy(() => import("./adult/AdultApp").then((m) => ({ default: m.AdultApp })));
const AdminApp = lazy(() => import("./admin/AdminApp").then((m) => ({ default: m.AdminApp })));
const SemesterMap = lazy(() => import("./pages/SemesterMap").then((m) => ({ default: m.SemesterMap })));
const GamePlay = lazy(() => import("./pages/GamePlay").then((m) => ({ default: m.GamePlay })));
const Collection = lazy(() => import("./pages/Collection").then((m) => ({ default: m.Collection })));
const Cards = lazy(() => import("./pages/Cards").then((m) => ({ default: m.Cards })));
const Growth = lazy(() => import("./pages/Growth").then((m) => ({ default: m.Growth })));
const Revision = lazy(() => import("./pages/Revision").then((m) => ({ default: m.Revision })));
const Rewards = lazy(() => import("./pages/Rewards").then((m) => ({ default: m.Rewards })));
const Projects = lazy(() => import("./pages/Projects").then((m) => ({ default: m.Projects })));
const Teaser = lazy(() => import("./pages/Teaser").then((m) => ({ default: m.Teaser })));
const WordBook = lazy(() => import("./pages/WordBook").then((m) => ({ default: m.WordBook })));
const QuizPlayer = lazy(() => import("./pages/QuizPlayer").then((m) => ({ default: m.QuizPlayer })));

/** The splash plays once each time the app opens (a fresh page load), before the login screen. */
let splashShown = false;

/** `?splash=v-plane|v-book-a|v-book-b|v-group` previews a clip; `plane|blocks|book` the drawn scenes. */
function sceneFromUrl(): SplashScene | undefined {
  const q = new URLSearchParams(window.location.search).get("splash");
  return [...SCENES, ...DRAWN_SCENES].find((s) => s === q);
}

function StudentApp() {
  const [splash, setSplash] = useState(() => !splashShown);
  return (
    <>
      {splash && <Splash scene={sceneFromUrl()} onDone={() => { splashShown = true; setSplash(false); }} />}
      <Ambient />
      <StudentRoutes />
    </>
  );
}

function StudentRoutes() {
  const { user } = useAuth();
  if (user === undefined) return <Loader label="Getting ready…" fullScreen />;
  if (user === null) return <Login />;
  return (
    <Suspense fallback={<Loader label="Opening…" fullScreen />}>
    <Routes>
      <Route path="/lesson/:id" element={<LessonPlayer mode="student" />} />
      <Route path="/path/:courseId/:subject" element={<SubjectPathPage />} />
      <Route path="/topic/:id" element={<TopicPage />} />
      <Route path="/topic/:id/part/:subId" element={<LessonPlayer mode="part" />} />
      <Route path="/lesson/:id/quiz" element={<QuizPlayer kind="lesson" />} />
      <Route path="/remember/:lessonId/:subId" element={<QuizPlayer kind="remember" />} />
      <Route path="/exam/:id" element={<QuizPlayer kind="exam" />} />
      <Route path="/map" element={<SemesterMap />} />
      <Route path="/map/play/:semester/:week" element={<GamePlay />} />
      <Route path="/cards/:kind?" element={<Cards />} />
      <Route path="/collection" element={<Collection />} />
      <Route path="/words" element={<WordBook />} />
      <Route path="/revision" element={<Revision />} />
      <Route path="/rewards" element={<Rewards />} />
      <Route path="/growth" element={<Growth />} />
      <Route path="/teaser" element={<Teaser />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="*" element={<StudentHome />} />
    </Routes>
    </Suspense>
  );
}

/** The children's site and the parents' admin. */
function FamilyApp() {
  return (
    <AuthProvider>
      <Suspense fallback={<Loader label="Opening…" fullScreen />}>
      <Routes>
        <Route path="/admin/*" element={<AdminApp />} />
        <Route path="*" element={<StudentApp />} />
      </Routes>
      </Suspense>
    </AuthProvider>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/adult/*" element={<Suspense fallback={null}><AdultApp /></Suspense>} />
        <Route path="*" element={<FamilyApp />} />
      </Routes>
    </BrowserRouter>
  );
}
