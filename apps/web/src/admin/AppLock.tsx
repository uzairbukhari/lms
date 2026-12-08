import { useEffect, useRef, useState } from "react";
import { ANDROID_PACKAGE, inAndroidApp } from "./lib/push";
import { Button, Icon } from "./ui";

const AWAY_MS = 5 * 60_000;
const lockUrl = `intent://lock#Intent;scheme=lmsadmin;package=${ANDROID_PACKAGE};end`;

/**
 * The fingerprint lock inside the Android app. The native app asks for the fingerprint at start. After the app has been
 * in the background for five minutes this covers the page and asks for it again (a tap opens the native prompt).
 * It does nothing in a normal browser.
 */
export function AppLock() {
  const [locked, setLocked] = useState(false);
  const away = useRef(0);
  const unlocking = useRef(false);
  const app = useRef(false);

  useEffect(() => {
    app.current = inAndroidApp();
    if (!app.current) return;
    const onChange = () => {
      if (document.visibilityState === "hidden") { away.current = Date.now(); return; }
      if (unlocking.current) { unlocking.current = false; setLocked(false); return; }
      if (away.current && Date.now() - away.current > AWAY_MS) setLocked(true);
    };
    document.addEventListener("visibilitychange", onChange);
    return () => document.removeEventListener("visibilitychange", onChange);
  }, []);

  if (!locked) return null;
  return (
    <div className="a-lock" role="dialog" aria-modal="true" aria-label="Locked">
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
        <span className="a-brand-mark" style={{ width: 64, height: 64, borderRadius: 18 }}><Icon name="mark" size={32} /></span>
        <h1 style={{ fontSize: 22 }}>LA Admin is locked</h1>
        <p className="a-muted">Use your fingerprint, face or phone PIN to continue.</p>
        <Button variant="primary" onClick={() => { unlocking.current = true; window.location.href = lockUrl; }}>Unlock</Button>
      </div>
    </div>
  );
}
