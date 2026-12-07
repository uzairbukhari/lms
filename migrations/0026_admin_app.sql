-- LA Admin app (docs/ANDROID_ADMIN_APP_PLAN.md): Web Push subscriptions, notification preferences and log,
-- read-only widget tokens, and "Needs you" inbox snoozes.
CREATE TABLE push_subscriptions (
  id          TEXT PRIMARY KEY,
  endpoint    TEXT NOT NULL UNIQUE,
  p256dh      TEXT NOT NULL,
  auth        TEXT NOT NULL,
  label       TEXT NOT NULL DEFAULT '',
  created_at  TEXT NOT NULL DEFAULT (datetime('now')),
  last_ok_at  TEXT,
  fail_count  INTEGER NOT NULL DEFAULT 0
);

-- One row per notification type the admin changed from its default. mode: off, instant or digest.
CREATE TABLE notify_prefs (
  kind  TEXT PRIMARY KEY,
  mode  TEXT NOT NULL CHECK (mode IN ('off', 'instant', 'digest'))
);

-- Every notification the Worker decided on. state: sent, pending (waiting for the digest or for quiet hours to end), skipped (type switched off).
CREATE TABLE notify_log (
  id          TEXT PRIMARY KEY,
  kind        TEXT NOT NULL,
  dedupe_key  TEXT NOT NULL DEFAULT '',
  title       TEXT NOT NULL,
  body        TEXT NOT NULL DEFAULT '',
  url         TEXT NOT NULL DEFAULT '/admin/today',
  state       TEXT NOT NULL CHECK (state IN ('sent', 'pending', 'skipped')),
  created_at  TEXT NOT NULL DEFAULT (datetime('now')),
  sent_at     TEXT
);
CREATE INDEX notify_log_kind ON notify_log (kind, dedupe_key, created_at);
CREATE INDEX notify_log_state ON notify_log (state, created_at);

-- Read-only tokens for the Android home-screen widget. Only the SHA-256 of the token is stored.
CREATE TABLE widget_tokens (
  id          TEXT PRIMARY KEY,
  token_hash  TEXT NOT NULL UNIQUE,
  label       TEXT NOT NULL DEFAULT '',
  created_at  TEXT NOT NULL DEFAULT (datetime('now')),
  last_used   TEXT,
  revoked_at  TEXT
);

-- A "Needs you" card the admin swiped away. It comes back after snoozed_until (never, when NULL).
CREATE TABLE inbox_dismissals (
  item_key       TEXT PRIMARY KEY,
  snoozed_until  TEXT,
  created_at     TEXT NOT NULL DEFAULT (datetime('now'))
);
