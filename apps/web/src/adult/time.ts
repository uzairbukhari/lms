import { useEffect, useRef } from "react";
import { nowPlaying } from "./audio";

export type StudyKind = "listening" | "speaking" | "other";
const EVERY = 30, IDLE = 90;

/** Counts study time while the page is in view and someone is using it, and sends it on every half minute. */
export function useStudyTime(course: string | undefined, kind: StudyKind) {
  const now = useRef(kind);
  useEffect(() => { now.current = kind; }, [kind]);
  useEffect(() => {
    if (!course) return;
    const sums: Record<StudyKind, number> = { listening: 0, speaking: 0, other: 0 };
    let active = Date.now();
    const seen = () => { active = Date.now(); };
    const send = (least: number) => {
      for (const k of Object.keys(sums) as StudyKind[]) if (sums[k] >= least) {
        void fetch(`/api/adult/courses/${course}/time`, { method: "POST", keepalive: true, credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ kind: k, seconds: Math.min(120, sums[k]) }) }).catch(() => undefined);
        sums[k] = 0;
      }
    };
    const tick = setInterval(() => {
      const playing = nowPlaying() !== "";
      if (document.visibilityState === "visible" && (playing || Date.now() - active < IDLE * 1000)) sums[now.current]++;
      if (sums.listening + sums.speaking + sums.other >= EVERY) send(1);
    }, 1000);
    const leave = () => { if (document.visibilityState === "hidden") send(3); };
    const events = ["pointerdown", "keydown", "pointermove", "touchstart"] as const;
    events.forEach((e) => window.addEventListener(e, seen, { passive: true }));
    document.addEventListener("visibilitychange", leave);
    return () => { clearInterval(tick); events.forEach((e) => window.removeEventListener(e, seen)); document.removeEventListener("visibilitychange", leave); send(3); };
  }, [course]);
}
