import { useEffect, useState } from "react";
import { api } from "../../api";
import { Button, Card, ErrorNote, PageHeader, Skeleton, useFeedback, useLoad } from "../ui";
import { deviceLabel, disablePush, enablePush, inAndroidApp, pushEnabledHere, pushSupported } from "../lib/push";

type Kind = { kind: string; label: string; help: string; mode: "off" | "instant" | "digest" };
type Prefs = { kinds: Kind[]; quietHours: boolean; quiet: string; digestAt: string };
const MODES: { id: Kind["mode"]; label: string }[] = [{ id: "off", label: "Off" }, { id: "instant", label: "Instant" }, { id: "digest", label: "Daily" }];

/** Which events to hear about, how, and when (quiet hours 21:00 to 07:00, daily digest at 17:00 Pakistan time). */
export function Notifications() {
  const prefs = useLoad<Prefs>("/api/admin/notify/prefs");
  const { toast } = useFeedback();
  const [here, setHere] = useState<boolean | null>(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => { void pushEnabledHere().then(setHere); }, []);

  async function save(body: object) {
    try { await api("/api/admin/notify/prefs", { method: "PUT", body }); await prefs.reload(); }
    catch (e) { toast(e instanceof Error ? e.message : "Could not save.", true); }
  }
  async function toggleHere() {
    setBusy(true);
    try {
      if (here) { await disablePush(); setHere(false); toast("Notifications are off on this device."); }
      else { const err = await enablePush(deviceLabel()); if (err) toast(err, true); else { setHere(true); toast("Notifications are on for this device."); } }
    } catch (e) { toast(e instanceof Error ? e.message : "Could not change notifications.", true); }
    setBusy(false);
  }
  async function test() {
    try { await api("/api/admin/push/test", { method: "POST", body: {} }); toast("Test sent. It should arrive in a few seconds."); }
    catch (e) { toast(e instanceof Error ? e.message : "The test did not arrive.", true); }
  }

  const p = prefs.data;
  return (
    <>
      <PageHeader title="Notifications" description="Choose what to hear about. In the LA Admin app they appear as the app's own notifications." />
      <ErrorNote error={prefs.error} />
      <Card title="This device">
        {!pushSupported() ? <p className="a-muted">This browser cannot show notifications. Use the LA Admin app or Chrome.</p> : (
          <>
            <p className="a-muted">{here ? "This device gets notifications." : "This device does not get notifications yet."}{inAndroidApp() ? "" : " They work best in the LA Admin app."}</p>
            <div className="a-row">
              <Button variant={here ? undefined : "primary"} disabled={busy || here === null} onClick={() => void toggleHere()}>{here ? "Turn off here" : "Turn on here"}</Button>
              {here && <Button onClick={() => void test()}>Send a test</Button>}
            </div>
          </>
        )}
      </Card>
      <Card title="What to hear about" flush>
        {!p ? <Skeleton rows={5} /> : (
          <>
            {p.kinds.map((k) => (
              <div className="a-switch-row" key={k.kind}>
                <div><div className="a-cell-title">{k.label}</div><div className="help">{k.help}</div></div>
                <div className="a-seg" role="group" aria-label={k.label}>
                  {MODES.map((m) => <button key={m.id} type="button" aria-pressed={k.mode === m.id} onClick={() => void save({ modes: { [k.kind]: m.id } })}>{m.label}</button>)}
                </div>
              </div>
            ))}
            <div className="a-switch-row">
              <div><div className="a-cell-title">Quiet hours</div><div className="help">Nothing is sent between {p.quiet}. Held items arrive at 07:00. “Daily” items arrive together at {p.digestAt}.</div></div>
              <div className="a-seg" role="group" aria-label="Quiet hours">
                <button type="button" aria-pressed={!p.quietHours} onClick={() => void save({ quietHours: false })}>Off</button>
                <button type="button" aria-pressed={p.quietHours} onClick={() => void save({ quietHours: true })}>On</button>
              </div>
            </div>
          </>
        )}
      </Card>
    </>
  );
}
