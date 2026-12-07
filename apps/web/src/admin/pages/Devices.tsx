import { useState } from "react";
import { api } from "../../api";
import { Badge, Button, Card, EmptyState, ErrorNote, PageHeader, Skeleton, ago, useFeedback, useLoad } from "../ui";
import { ANDROID_PACKAGE, inAndroidApp } from "../lib/push";

type Devices = {
  windows: { id: string; version: string; target: string; firstSeen: string; lastSeen: string }[];
  notificationDevices: { id: string; label: string; createdAt: string; lastOkAt: string | null }[];
  widgets: { id: string; label: string; createdAt: string; lastUsed: string | null }[];
};

/** Phones that get notifications, the Android widget, and Windows PCs running the student app. */
export function DevicesPage() {
  const d = useLoad<Devices>("/api/admin/devices");
  const { toast, confirm } = useFeedback();
  const [token, setToken] = useState("");
  const app = inAndroidApp();

  async function addWidget() {
    try {
      const r = await api<{ token: string }>("/api/admin/widget/tokens", { body: { label: "Android widget" } });
      await d.reload();
      if (app) { window.location.href = `intent://widget?token=${encodeURIComponent(r.token)}#Intent;scheme=lmsadmin;package=${ANDROID_PACKAGE};end`; toast("Widget connected. Long-press the home screen and add “LA Admin”."); }
      else setToken(r.token);
    } catch (e) { toast(e instanceof Error ? e.message : "Could not make a widget token.", true); }
  }
  async function remove(url: string, what: string) {
    if (!(await confirm({ title: `Remove ${what}?`, message: "It stops working straight away. You can add it again any time.", confirmLabel: "Remove", danger: true }))) return;
    try { await api(url, { method: "DELETE" }); await d.reload(); toast("Removed."); } catch (e) { toast(e instanceof Error ? e.message : "Could not remove.", true); }
  }
  const x = d.data;
  return (
    <>
      <PageHeader title="Devices and widget" description="Where you get notifications, the home-screen widget, and the Windows PCs the children use." />
      <ErrorNote error={d.error} />
      {!x ? <Card><Skeleton rows={4} /></Card> : (
        <>
          <Card title="Notifications" flush>
            {x.notificationDevices.length === 0 ? <EmptyState title="No device yet">Turn notifications on from the Notifications page on your phone.</EmptyState> : (
              <ul className="a-list">{x.notificationDevices.map((n) => (
                <li key={n.id}><span><div className="a-cell-title">{n.label || "Device"}</div><div className="a-cell-sub">Added {ago(n.createdAt)} · last delivered {n.lastOkAt ? ago(n.lastOkAt) : "never"}</div></span><Button size="sm" variant="danger" onClick={() => void remove(`/api/admin/push/devices/${n.id}`, n.label || "this device")}>Remove</Button></li>
              ))}</ul>
            )}
          </Card>
          <Card title="Home-screen widget" actions={<Button variant="primary" onClick={() => void addWidget()}>{app ? "Connect widget" : "Make widget token"}</Button>} flush>
            <div className="a-card-body"><p className="a-muted">Shows each child's minutes today and how many things need you. It can read counts and first names only, never answers, and you can switch it off here.</p>
              {token && <div className="a-alert blue" role="note"><span>Open this page in the LA Admin app and tap “Connect widget”. Token (shown once): <code>{token}</code></span></div>}</div>
            {x.widgets.length > 0 && <ul className="a-list">{x.widgets.map((w) => (
              <li key={w.id}><span><div className="a-cell-title">{w.label}</div><div className="a-cell-sub">Made {ago(w.createdAt)} · last used {w.lastUsed ? ago(w.lastUsed) : "never"}</div></span><Button size="sm" variant="danger" onClick={() => void remove(`/api/admin/widget/tokens/${w.id}`, "this widget")}>Switch off</Button></li>
            ))}</ul>}
          </Card>
          <Card title="Windows PCs" flush>
            {x.windows.length === 0 ? <EmptyState title="No Windows app installs yet" /> : (
              <ul className="a-list">{x.windows.map((w) => (
                <li key={w.id}><span><div className="a-cell-title">{w.target} <Badge plain>v{w.version}</Badge></div><div className="a-cell-sub">Last seen {ago(w.lastSeen)}</div></span></li>
              ))}</ul>
            )}
          </Card>
        </>
      )}
    </>
  );
}
