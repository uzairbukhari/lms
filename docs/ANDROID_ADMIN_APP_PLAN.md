# Android admin app plan

Status: approved 7 Dec 2026 and built in PR #108. How it is built and what to set up: `docs/ANDROID_ADMIN_APP.md`.

Design images: `docs/android-admin/design/` (10 screens). Review screenshots of today's admin on an Android phone: `docs/android-admin/review/`.

## 1. Short answer

Build **"LA Admin"**, an Android app that is a **Trusted Web Activity (TWA)** around a new **mobile layout of the existing admin**, plus a small amount of **native Android code** for the things a web page cannot do well: fingerprint lock, home-screen widget, app shortcuts and rich notifications.

Why this shape:

- **Sign-in just works.** The admin sits behind Cloudflare Access. A TWA runs inside real Chrome, so the Access login page, its cookie and any Google sign-in behave exactly as in the browser. An embedded WebView (Capacitor, or a plain WebView app) is blocked by Google sign-in (`disallowed_useragent`), and a fully native app would need its own token scheme for the whole admin API.
- **Every fix ships instantly.** Like the Windows app, screens come from the live site, so a merge to `main` updates the app. The Android shell itself rarely changes.
- **The real problem is the layout, not the wrapper.** I opened all 25 admin screens on a phone (412 x 915) and an Android tablet (1280 x 800). The tablet is fine; the phone is hard to use (section 2). Wrapping today's pages in an app would only package those problems. The mobile layout work also improves the admin in a phone browser.
- **Native where it pays.** A TWA project is a normal Android Studio project, so we can add a biometric lock screen, a Jetpack Glance widget, shortcuts and notification channels without rewriting any screen.

Effort: about **9 to 12 working days** in four phases (section 9). Phase 1 (mobile layout) is useful on its own even before the app exists.

## 2. Review of today's admin on Android

Method: ran the app locally with two test children, 56 lessons and 19 quiz attempts, opened every admin route on a Pixel-size phone and a landscape Android tablet, measured page widths and tap-target sizes. Screenshots in `docs/android-admin/review/`.

### What works
- Tablet landscape: sidebar, tables and cards all fit; no horizontal scrolling. It is already usable.
- Clear, calm visual style; plain-English labels; dark mode follows the system.
- Course builder already has up/down arrows, which work on touch.
- Today, Progress and Question insights pages hold exactly the information a parent wants on a phone.

### Problems found (phone)

| # | Where | Problem | Severity |
|---|---|---|---|
| P1 | Every page | **20 menu items in a hamburger drawer** (5 groups). Two taps to reach anything; Settings sits below the fold of the drawer. No bottom navigation. | High |
| P2 | Every page | **All 43 tap targets on the dashboard are under 44 px tall** (Android asks for 48 dp). Selects, links in tables and small buttons are fiddly. | High |
| P3 | Dashboard | **2,877 px tall**: the 4 number cards stack one per row, recent-quizzes table wraps lesson names onto 4 lines, AI usage takes half the page. | High |
| P4 | Lessons | **10,379 px of scrolling** for 56 lessons (≈190 px per row, no paging). Six stacked dropdown filters take 280 px before the first result. At 120 topics it will be ~22,000 px. | High |
| P5 | Students | Table is cut off: the Status column runs off the right edge. | Medium |
| P6 | Report card | Course table is **656 px wide on a 412 px screen**; the page scrolls sideways. | Medium |
| P7 | Lesson quick edit | Live preview frame is **593 px wide**, so the whole page scrolls sideways; the page is 36,000 px tall with every question expanded. | Medium |
| P8 | Student detail | Five unrelated controls (home character, practice toggle, report card, next lesson prompt, new password, export CSV) sit above the data. | Medium |
| P9 | Several | **Old semester and week wording** after the V3 change: "S1 · Week 6" on Dashboard classes, "Week 2: Directions and loops" under lesson names, "Weeks opened early" in Settings, "pick any school week" on Test student, "Year plan" menu item. | Medium |
| P10 | Every page | A grey shadow strip from the hidden sidebar shows on the left edge on phones. | Low |
| P11 | Top bar | Signed-in email hidden on phone; no sign-out or account item anywhere. | Low |
| P12 | Today | Good idea but plain text; no buttons (open next topic, see answers). | Medium |
| P13 | Whole admin | **Nothing tells you when something happens.** The only alert is the Saturday email. A stuck child, a finished project or AI nearing its cap waits until you happen to open the dashboard. | High |
| P14 | Media, Import | Uploads only by file picker; no camera, no "share to app" from Files/Drive/WhatsApp. | Medium |
| P15 | Worksheets, report cards | "Print or save as PDF" uses the browser print dialog; no direct share to WhatsApp/email/printer. | Medium |

### Missing features (all devices)
- Push notifications with actions (P13).
- One "Needs you" inbox combining stuck spots, rewrite approvals, project photos, passed topics waiting to be opened, AI cap, failed backups.
- Answer-by-answer review of an attempt that is quick on a phone (it exists inside reports, but is table-shaped).
- Per-child "minutes today vs 45-minute goal" (the agreed daily target) is not shown anywhere.
- "Send a star" / a short encouragement the child sees next time they log in.
- Devices list (desktop app installs are recorded in `desktop_installs` but not shown) and the focus-mode PIN are not manageable from the admin.
- Global search (child, lesson, course, question) from one box.
- Sign-out, and a list of recent admin sign-ins.

## 3. Options compared

| Option | Reuses screens | Access sign-in | Push | Widget / biometric | Effort | Verdict |
|---|---|---|---|---|---|---|
| **A. TWA + mobile admin layout + native extras** | 100% (made responsive) | Works (real Chrome) | Web Push, shown as the app's own notifications | Yes, native code in the same project | 9-12 days | **Recommended** |
| B. Installable PWA only (no APK) | 100% | Works | Web Push via Chrome | No widget, no biometric lock | 6-8 days (Phase 1-2 only) | Fallback if you do not want an APK |
| C. Capacitor app loading the live site | 100% | **Breaks for Google sign-in** (embedded WebView); email one-time PIN works | Native FCM | Yes | 10-14 days | Only if Access uses email PIN only |
| D. Fully native Kotlin + Jetpack Compose | 0%, rewrite ~28 screens | Needs a new device-token system for the whole admin API | Native FCM | Yes | 6-8 weeks, and every future admin change twice | Not worth it for one family |

## 4. How the recommended app works

```
Android phone / tablet
┌──────────────────────────────────────────────────────────┐
│ LA Admin (apps/android, Kotlin, ~600 lines)              │
│  ├─ LockActivity: BiometricPrompt (fingerprint/face/PIN) │
│  ├─ TWA launcher → Chrome → https://lms.sipwise.trade/admin
│  ├─ Glance widget "Learning today" (reads /api/widget/summary with a device token)
│  ├─ App shortcuts: Today, Import lesson, each child      │
│  └─ Notification delegation: Web Push shows as LA Admin  │
└──────────────────────────────────────────────────────────┘
        │ same cookies, same Access login as the browser
        ▼
Cloudflare Worker (existing)
  /admin/*            responsive admin (new mobile layout, Phase 1)
  /admin/sw.js        admin service worker: app shell cache, push handler, offline snapshot
  /admin.webmanifest  id /admin, scope /admin/, shortcuts, share_target
  /.well-known/assetlinks.json   proves the app owns the site (TWA requirement, not behind Access)
  /api/admin/push/*   subscribe, test, preferences          (Access protected)
  /api/widget/summary read-only counts, device token        (Access bypass, token checked by Worker)
  D1: push_subscriptions, notify_prefs, notify_log, widget_tokens, admin_inbox (view)
```

Key points:

- **Two separate apps for two audiences.** The children keep the student site (browser or Windows app). LA Admin is a different app, with a different icon, behind fingerprint unlock, so the girls cannot open it on a shared tablet.
- **Separate web manifest for admin.** Today `manifest.webmanifest` has scope `/` for the student app. The admin gets its own `admin.webmanifest` (`id: /admin`, `scope: /admin/`, indigo icon, `display: standalone`), so the admin can also be installed as a PWA from Chrome (option B) with no APK.
- **Access settings.** Set the Access session for the admin application to 30 days so the app rarely asks to sign in (the fingerprint lock covers a lost phone). Add a bypass policy only for `/.well-known/assetlinks.json` (already outside `/admin`) and `/api/widget/*` (protected by its own token instead).
- **Teachers.** Teachers sign in through Access with their email exactly as now and see only their classes; the bottom navigation hides what they cannot use.
- **Offline.** The service worker caches the app shell and the last Today/Children data, shown read-only with "Last updated 19:40" when there is no signal. No offline editing (not worth the sync complexity).
- **Push.** The Worker sends standard Web Push (VAPID keys, payload encrypted with WebCrypto; no third-party service, no Firebase project needed). Chrome receives it and, because of TWA notification delegation, it shows as LA Admin with the app icon and our action buttons.
- **Widget data.** A widget cannot use the Access cookie. Settings > This device > "Add widget" makes a read-only, revocable widget token (stored hashed in D1, scope: summary counts only, no names beyond first names, no answers). The app stores it in Android encrypted storage.

## 5. App structure and navigation (phone)

Bottom navigation with five destinations replaces the 20-item drawer. Tablets and unfolded foldables get a navigation rail and list-and-detail panes (design image 10).

| Tab | Contains (today's pages) | First screen |
|---|---|---|
| **Today** (badge = items needing you) | Today, Dashboard numbers, Stuck spots, rewrite approvals, project photos, AI cap warnings | Children's 45-minute rings, then "Needs you" cards with buttons (image 1) |
| **Children** | Students, Classes, Teachers, student detail, report card, sign-ins | Children list with class chips; tap a child for the child page (image 2) |
| **Content** | Lessons, Courses, Flashcard decks, Media, Import, Next lesson prompt, Year plan (renamed "Course plan") | Lessons list with search + filter chips and an Import button (image 4) |
| **Progress** | Progress heatmap, Reports, Question insights, Exams, Report cards | Per-child weekly summary, heatmap, then insights |
| **More** | AI usage + AI replies, Settings, Backups, Devices, Notifications, Teachers, Sign out | Grouped list |

Rules used on every screen:
- One primary action per screen, as a floating button (Import, Add lessons, Add child).
- Tables become **lists** under 600 dp: title, one grey meta line, one coloured pill on the right. Tables stay on tablets.
- Filters become **one row of chips**, with a "Filters" chip opening a bottom sheet (image 4).
- Row actions move into a **bottom sheet** opened by tap or long-press (image 5). Swipe on a "Needs you" card to dismiss or snooze.
- Lists load 30 at a time with infinite scroll and pull-to-refresh.
- 48 dp minimum touch targets; 16 sp body text; sticky save bar on edit screens; Undo snackbars instead of confirm dialogs for reversible actions (reorder, unpublish, dismiss).
- Never wider than the screen: preview frames, report-card tables and heatmaps scale or scroll inside their own card.
- Words: remove all semester/week labels (P9).

## 6. Using Android properly

| Android feature | What it does for you | How |
|---|---|---|
| **Notifications with action buttons** | "Zainab is stuck" → See answers / Open easier part. "Fatima passed X" → Open next topic / Send a star. Project photo with thumbnail. AI at 80%. Backup failed. New sign-in from an unknown device. Weekly summary ready. | Web Push + TWA notification delegation; Android notification channels per type so you can mute any type in Android settings |
| **Quiet hours and batching** | Nothing between 21:00 and 07:00 Pakistan time; quiz results batched into one "after school" summary unless urgent | `notify_prefs` (per type: off / instant / daily digest), checked by the Worker before sending |
| **Fingerprint / face lock** | Children cannot open the admin on a shared device | `BiometricPrompt` with device PIN fallback, lock after 5 minutes in background |
| **Home-screen widget** | Both children's minutes today vs 45, "1 stuck · 2 to approve", tap to open Today (image 7) | Jetpack Glance, refreshes every 30 minutes and on push |
| **App shortcuts** | Long-press the icon: Today, Import lesson, each child | Static + dynamic shortcuts (children's names added at first launch) |
| **Share into the app** | Share a lesson JSON from Files/Drive/WhatsApp → Import screen with checks. Share a photo → Media library | Web Share Target in `admin.webmanifest` (handled by the service worker) |
| **Share out of the app** | Worksheet PDF, answer key, report card PDF → WhatsApp, email, Print | Web Share API with files (PDFs are already rendered in R2 for worksheets; report cards rendered by the existing print page to PDF) |
| **Camera** | Photograph a child's paper worksheet or project and attach it to their record | `<input capture>` → existing R2 upload |
| **Deep links** | Links in the Saturday email and in notifications open the right screen in the app, not a browser tab | TWA handles `https://lms.sipwise.trade/admin/*` once `assetlinks.json` is in place |
| **Dark mode, dynamic colour** | Follows the phone; status bar and navigation bar coloured to match | Existing admin dark tokens + manifest `theme_color` per scheme |
| **Adaptive layouts** | Phone: bottom bar, one pane. Tablet/unfolded foldable: rail + two panes. Split-screen works | CSS container queries at 600 dp and 840 dp (Material window size classes) |
| **Haptics** | Light tick when you reorder a lesson or approve a rewrite | `navigator.vibrate(10)` |
| **Offline snapshot** | Last Today and Children data readable on a plane or bad signal | Service worker cache, clear "offline" banner |
| **In-app update prompt** | If the shell itself gets a new version | Play in-app updates, or a version check against the Worker if sideloaded (like the Windows app) |

## 7. Feature scope by screen

Phone-first (used daily, built carefully for touch): Today/inbox, child page, attempt review, open topic early, reset password + share login card, approve rewrites, project photos, notifications settings, AI usage and cap, quick encouragement ("Send a star").

Tablet-friendly (works on phone, best on a tablet): lessons library and lesson actions, course builder (drag handles, image 6), class courses and unlock rule, exams generator and review, report cards, worksheets, question insights, progress heatmap.

Desktop-first (reachable in the app but not redesigned): full lesson quick edit with live preview (gets a "Preview" tab instead of the side-by-side frame), next-lesson prompt builder, media bulk upload, backups, teachers admin.

New server work: `push_subscriptions`, `notify_prefs`, `notify_log`, `widget_tokens` tables (one migration); notification triggers on quiz submit, part stuck (3 tries under 70%), project upload, rewrite created, AI threshold, backup failure, unknown-device sign-in; an inbox endpoint `GET /api/admin/inbox` that merges these with dismiss/snooze; `GET /api/widget/summary`; "Send a star" (`encouragements` table, shown on the child's home once).

## 8. Distribution

- **Now (2026):** sideload a signed APK from a private link (R2 via the Worker, as for the Windows installer). Android shows "install unknown apps" once.
- **2027:** Google is rolling out developer verification for all apps on certified Android devices (started in Brazil, Indonesia, Singapore and Thailand on 30 Sep 2026; global in 2027). Unverified apps then need a slow "advanced" install flow. Two clean ways round it: a **free limited-distribution developer account** (no fee, up to 20 devices, enough for you and teachers) or a **Play Console account** (one-off fee) using the internal-testing track.
- Option B (PWA install from Chrome) needs neither and keeps working regardless.

## 9. Build plan (after approval, Sonnet)

| Phase | What | Estimate |
|---|---|---|
| 1. Mobile admin layout (web) | Bottom nav/rail, list-instead-of-table component, chip filters + bottom sheet, 48 dp targets, fix P3-P11, remove week/semester wording, Today v2 with action cards, child page v2, attempt review, lesson actions sheet, paging + pull-to-refresh | 4-5 days |
| 2. PWA + push | `admin.webmanifest`, admin service worker (shell cache, offline snapshot, share target), VAPID Web Push from the Worker, migration, triggers, notification preferences page, inbox endpoint, Send a star | 2-3 days |
| 3. Android shell | `apps/android` TWA (Bubblewrap-generated, then edited), `assetlinks.json`, biometric lock, shortcuts, Glance widget + widget token, notification channels, GitHub Action building a signed APK on tag `android-v1.0.0`, upload to R2 | 2-3 days |
| 4. Review pass | Run the checklist in section 11 on a real phone and tablet, fix findings | 1 day |

Phase 1 alone already fixes the phone experience in the browser. Phases 2-3 can be skipped if you choose option B.

## 10. Decisions for Uzair

1. **Approach:** A (TWA app + mobile layout + native extras), recommended. Or B (installable web app only, no widget/fingerprint lock).
2. **Your device:** which Android phone and tablet (model / Android version) should I design and test for? I assumed a ~6.4" phone and a 10-11" tablet.
3. **Notifications:** which to have on by default? Suggested: Stuck (instant), Passed topic waiting for you (instant), Project photo (instant), AI at 80% (instant), Backup failed (instant), Quiz results (one after-school digest at 17:00), Weekly summary (Saturday). Quiet hours 21:00-07:00.
4. **Distribution:** sideload APK now, and later free limited-distribution account (recommended) or Play Console.
5. **Who uses the app:** only you, or teachers too (affects tabs shown and the 20-device limit).
6. **"Send a star" to a child:** wanted? (Small new feature on the child's home screen.)

## 11. Critical review checklist (run on the built app)

Run on a phone (portrait), a tablet (landscape and portrait), dark mode, large font (Android font size 130%), and with slow 3G throttling. For every item: screenshot, note any issue, fix, repeat.

**Install and sign-in**
- [ ] Install APK from link; icon, name and splash look right in light and dark.
- [ ] First launch: Access sign-in completes inside the app (no browser bar shown, proving `assetlinks.json` works).
- [ ] Fingerprint prompt on every cold start and after 5 minutes in background; PIN fallback works; cancel closes the app.
- [ ] Teacher account sees only allowed tabs and classes.
- [ ] Sign out from More works and returns to sign-in.

**Navigation and layout (every screen)**
- [ ] Open every bottom tab and every item under More; no page wider than the screen (`scrollWidth == innerWidth`).
- [ ] Every tap target ≥ 48 dp (automated check over all screens).
- [ ] Back gesture returns to the previous screen, never exits from a detail page.
- [ ] No semester/week wording anywhere (text search of every page).
- [ ] Rotate on every screen; state is kept.
- [ ] Tablet: rail + two panes; selecting a child or lesson does not reload the list.
- [ ] Split-screen with another app: layout switches to phone mode cleanly.

**Each feature (open every item)**
- [ ] Today: rings correct against Reports; every "Needs you" button does what it says; swipe dismiss/snooze; empty state.
- [ ] Children: list, search, class chips; child page tabs (Overview, Attempts, Skills, Projects, Sign-ins); ⋮ menu: new password, login card share, report card, export, archive.
- [ ] Attempt review: swipe through all questions, wrong-only filter, flag as confusing lands in the rewrite queue.
- [ ] Content: search, every filter chip, lesson sheet (preview, quick edit, add to course, share worksheet, tags, insights, unpublish + undo); import via share sheet from Files and from WhatsApp.
- [ ] Course builder: drag reorder, add lessons sheet, sections, undo snackbar, class assignment.
- [ ] Exams: generate, lock/swap, publish on phone and tablet.
- [ ] Progress: heatmap readable on phone (scrolls inside its card), report card PDF shares to WhatsApp.
- [ ] More: AI usage graph, cap change, AI replies, backups, devices, notification preferences.

**Android features**
- [ ] Each notification type fires from a real event, shows the right action buttons, and each button lands on the right screen.
- [ ] Quiet hours respected; mute a type in Android settings; digest arrives at 17:00.
- [ ] Widget: add, resize, data matches Today, refreshes after a push, revoke token from Settings and widget shows "Reconnect".
- [ ] Shortcuts: each one opens the right screen; child shortcuts update when a child is added.
- [ ] Share in: JSON lesson and photo. Share out: worksheet, answer key, report card.
- [ ] Camera upload of a worksheet photo.
- [ ] Deep link from the Saturday email opens in the app.
- [ ] Airplane mode: offline banner, last Today/Children readable, no broken pages; recovers when back online.

**Quality**
- [ ] Cold start to Today under 2 s on Wi-Fi; under 5 s on slow 3G.
- [ ] TalkBack reads every button sensibly; contrast passes in both themes.
- [ ] No console errors on any screen.
- [ ] After a web deploy the app shows the new version without reinstalling.
