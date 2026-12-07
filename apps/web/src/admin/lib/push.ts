import { api } from "../../api";

/** Android's TWA opens the app with this referrer; Chrome keeps it only for the launch, so we remember it. */
export const ANDROID_PACKAGE = "trade.sipwise.laadmin";

export function inAndroidApp(): boolean {
  try {
    if (document.referrer.startsWith(`android-app://${ANDROID_PACKAGE}`)) localStorage.setItem("lms.admin.twa", "1");
    return localStorage.getItem("lms.admin.twa") === "1";
  } catch { return false; }
}

export const pushSupported = () => "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;

const toKey = (b64u: string) => {
  const s = b64u.replace(/-/g, "+").replace(/_/g, "/");
  const bin = atob(s + "=".repeat((4 - (s.length % 4)) % 4));
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
};

export async function registerAdminWorker(): Promise<ServiceWorkerRegistration | null> {
  if (!("serviceWorker" in navigator)) return null;
  try { return await navigator.serviceWorker.register("/admin/sw.js", { scope: "/admin/" }); } catch { return null; }
}

/** Asks for permission, subscribes this device to push, and tells the Worker. Returns an error message, or "" on success. */
export async function enablePush(label: string): Promise<string> {
  if (!pushSupported()) return "This browser cannot show notifications.";
  const perm = await Notification.requestPermission();
  if (perm !== "granted") return "Notifications are blocked. Allow them in the Android app settings, then try again.";
  const reg = (await registerAdminWorker()) ?? (await navigator.serviceWorker.ready);
  await navigator.serviceWorker.ready;
  const { publicKey } = await api<{ publicKey: string }>("/api/admin/push/key");
  const existing = await reg.pushManager.getSubscription();
  const sub = existing ?? (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: toKey(publicKey) }));
  const json = sub.toJSON() as { endpoint: string; keys: { p256dh: string; auth: string } };
  await api("/api/admin/push/subscribe", { body: { endpoint: json.endpoint, keys: json.keys, label } });
  return "";
}

export async function pushEnabledHere(): Promise<boolean> {
  if (!pushSupported() || Notification.permission !== "granted") return false;
  const reg = await navigator.serviceWorker.getRegistration("/admin/");
  return !!(await reg?.pushManager.getSubscription());
}

export async function disablePush(): Promise<void> {
  const reg = await navigator.serviceWorker.getRegistration("/admin/");
  const sub = await reg?.pushManager.getSubscription();
  if (!sub) return;
  await api("/api/admin/push/unsubscribe", { body: { endpoint: sub.endpoint } }).catch(() => undefined);
  await sub.unsubscribe();
}

export const deviceLabel = () => {
  const ua = navigator.userAgent;
  const m = /Android [\d.]+; ([^)]+)\)/.exec(ua);
  return `${inAndroidApp() ? "LA Admin app" : "Browser"}${m ? ` on ${m[1]!.replace(/ Build.*/, "")}` : ""}`.slice(0, 80);
};
