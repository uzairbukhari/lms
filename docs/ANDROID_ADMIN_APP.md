# LA Admin Android app: how it is built and what to set up

Built from `docs/ANDROID_ADMIN_APP_PLAN.md` (approved 7 Dec 2026: approach A, super admin only, sideloaded APK, no "Send a star").

## What is in the repo

| Part | Where |
|---|---|
| Phone, foldable and tablet admin layout (bottom tabs Today / Children / Content / Progress / More, rail at 600 to 1023 px, sidebar from 1024 px, tables become cards under 600 px, 48 px touch targets, bottom sheets, chip filters, offline banner) | `apps/web/src/admin/` (`Shell.tsx`, `admin.css`, `ui.tsx`, `pages/Today.tsx`, `More.tsx`, `Notifications.tsx`, `Devices.tsx`) |
| Installable admin web app: manifest, service worker (shell cache, offline snapshot of Today / Children / Lessons, push, share target) | `apps/web/public/admin.webmanifest`, `apps/web/public/admin/sw.js` |
| Web Push from the Worker (VAPID + RFC 8291 encryption with WebCrypto, keys made on first use and kept in KV; nothing to configure) | `worker/src/lib/webpush.ts`, `notify.ts` |
| Notification choices, quiet hours 21:00 to 07:00, 17:00 digest, triggers (stuck, passed a topic, three failed tries, new project, AI warning, backup failure, weekly summary) | `worker/src/lib/notify.ts`, `routes/admin-app.ts`, cron in `wrangler.jsonc` |
| "Needs you" inbox with swipe to dismiss and snooze | `worker/src/lib/inbox.ts`, `GET /api/admin/inbox` |
| Minutes today against the 45-minute goal (estimated from activity: closeness under 10 minutes counts as one sitting) | `worker/src/lib/today.ts` |
| Home-screen widget data (read-only token, first names and counts only) | `worker/src/routes/widget.ts` |
| Android shell (Trusted Web Activity, fingerprint lock, widget, shortcuts, notification delegation) | `apps/android/` |
| Build and release of the APK | `.github/workflows/android-release.yml`, `scripts/publish-android-release.mjs` |
| Migration | `migrations/0026_admin_app.sql` |

## One-time setup (you)

1. **Make your signing key** (keep the file and passwords safe; losing them means a reinstall for every update):
   ```
   keytool -genkeypair -v -keystore la-admin.jks -alias laadmin -keyalg RSA -keysize 2048 -validity 10000
   base64 -w0 la-admin.jks      # on a Mac: base64 -i la-admin.jks
   ```
2. In GitHub, repository **Settings > Environments > prod > Secrets**, add: `ANDROID_KEYSTORE_BASE64` (the base64 text), `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` (`laadmin`), `ANDROID_KEY_PASSWORD`. (`CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` are already there for the Windows app.)
3. **Release:** push the tag `android-v1.0.0`. The workflow builds the signed APK, attaches it to a GitHub release, uploads it to R2 and prints the signing certificate fingerprint in the run summary.
4. In Cloudflare, **Workers > lms > Settings > Variables**, add `ANDROID_CERT_SHA256` = that fingerprint (the `AA:BB:...` text). This is what lets the app open full screen with no browser bar. No deploy needed.
5. On your phone, open the admin in Chrome, **More > Install the Android app**, open the downloaded file and allow installing from Chrome. Open LA Admin, accept the notification permission, then **More > Notifications > Turn on here** and **More > Devices and widget > Connect widget**. Long-press the home screen to add the "LA Admin" widget.

Updates: bump nothing by hand. Push `android-v1.0.1` and the app shows "Update available" under More. Changes to the admin screens themselves need no new APK: they arrive with every merge to `main`.

## Behaviour worth knowing

- **Fingerprint lock:** asked on every cold start, on every link into the admin when the last unlock was more than five minutes ago, and again (tap "Unlock") after five minutes in the background. Phones with no screen lock set are let in.
- **Notification mute per type** is in the app (More > Notifications), not in Android settings: Chrome shows delegated notifications under one Android channel.
- **Widget** refreshes every 30 minutes and every time the app opens, not on each push.
- **Offline:** the app shell, Today, Children, Lessons, Classes and the overview open read-only with a banner.
- **Teachers** are not supported in the app (the new routes are super-admin only).

## Not built (from the plan)

- Two-pane list and detail on tablets and an unfolded foldable (the rail layout is built; tables stay full width there).
- A back gesture that closes a bottom sheet before leaving the page.
- A notification for a sign-in from an unknown device (sign-in is Cloudflare Access's, which the Worker does not see).
- Real-device testing: the app compiles in CI and the web layout was checked in a headless browser at 320, 412, 774 and 1280 px, but the lock, widget, shortcuts and notification delegation need a first run on a Pixel 8 Pro and the Fold 4.
