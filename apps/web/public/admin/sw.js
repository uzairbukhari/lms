/* LA Admin service worker (docs/ANDROID_ADMIN_APP_PLAN.md section 4).
 * - Keeps the app shell and the last Today / Children data so the app opens without signal (read only).
 * - Receives Web Push and shows notifications with action buttons.
 * - Receives "Share to LA Admin" (lesson files, pictures) and hands them to the app.
 * Scope is /admin/ only: the children's site is never touched. */
const VERSION = "v2";
const SHELL = `lms-admin-shell-${VERSION}`;
const DATA = `lms-admin-data-${VERSION}`;
const SHELL_KEY = "/admin/__shell";
const SNAPSHOT = /^\/api\/admin\/(me|today-home|inbox|students|overview|classes|lessons)$/;

self.addEventListener("install", (e) => { self.skipWaiting(); });
self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith("lms-admin-") && k !== SHELL && k !== DATA) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.method === "POST" && url.pathname === "/admin/share") { event.respondWith(receiveShare(req)); return; }
  if (req.method !== "GET") return;

  // Hashed build files never change: cache first.
  if (url.pathname.startsWith("/assets/")) {
    event.respondWith(caches.open(SHELL).then(async (c) => (await c.match(req)) ?? fetch(req).then((r) => { if (r.ok) c.put(req, r.clone()); return r; })));
    return;
  }
  // Pages: network first, the saved shell when there is no signal.
  if (req.mode === "navigate" && url.pathname.startsWith("/admin") && !/\/preview/.test(url.pathname)) {
    event.respondWith((async () => {
      try {
        const r = await fetch(req);
        if (r.ok && r.headers.get("content-type")?.includes("text/html")) (await caches.open(SHELL)).put(SHELL_KEY, r.clone());
        return r;
      } catch {
        return (await caches.match(SHELL_KEY)) ?? new Response("You are offline.", { status: 503 });
      }
    })());
    return;
  }
  // The few screens worth reading offline: network first, the last copy otherwise.
  if (SNAPSHOT.test(url.pathname)) {
    event.respondWith((async () => {
      const cache = await caches.open(DATA);
      try {
        const r = await fetch(req);
        if (r.ok) cache.put(req, r.clone());
        return r;
      } catch {
        const saved = await cache.match(req);
        if (saved) { const h = new Headers(saved.headers); h.set("x-offline", "1"); return new Response(saved.body, { status: 200, headers: h }); }
        return new Response(JSON.stringify({ error: "offline" }), { status: 503, headers: { "Content-Type": "application/json" } });
      }
    })());
  }
});

async function receiveShare(req) {
  try {
    const form = await req.formData();
    const cache = await caches.open("lms-share");
    for (const k of await cache.keys()) await cache.delete(k);
    let text = [form.get("title"), form.get("text"), form.get("url")].filter((v) => typeof v === "string" && v).join("\n");
    if (text) await cache.put("/__share/text", new Response(text, { headers: { "Content-Type": "text/plain" } }));
    let i = 0;
    for (const f of form.getAll("file")) {
      if (typeof f === "string") continue;
      await cache.put(`/__share/${encodeURIComponent(f.name || `file-${i}`)}`, new Response(f, { headers: { "Content-Type": f.type || "application/octet-stream" } }));
      i++;
    }
  } catch { /* fall through to the page, which says nothing came through */ }
  return Response.redirect("/admin/share-received", 303);
}

self.addEventListener("push", (event) => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch { data = { title: "LA Admin", body: event.data ? event.data.text() : "" }; }
  const actions = (data.actions || []).slice(0, 2).map((a) => ({ action: a.action, title: a.title }));
  event.waitUntil(self.registration.showNotification(data.title || "LA Admin", {
    body: data.body || "",
    icon: "/admin/icon-192.png",
    badge: "/admin/icon-192.png",
    tag: data.tag || data.kind || "lms",
    renotify: true,
    actions,
    data: { url: data.url || "/admin/today", actions: data.actions || [] },
  }));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const d = event.notification.data || {};
  const chosen = (d.actions || []).find((a) => a.action === event.action);
  const target = new URL((chosen && chosen.url) || d.url || "/admin/today", self.location.origin).href;
  event.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const c of all) {
      if (c.url.startsWith(self.location.origin + "/admin") && "navigate" in c) { await c.focus(); return c.navigate(target); }
    }
    return self.clients.openWindow(target);
  })());
});
