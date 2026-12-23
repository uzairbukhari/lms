-- The adult learning portal. Deliberately separate from the children's tables: no foreign key crosses between them,
-- so nothing here can appear in a child's screens or the parent's reports, and the other way round.

CREATE TABLE adult_users (
  id            TEXT PRIMARY KEY,
  username      TEXT NOT NULL UNIQUE,
  display_name  TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  can_manage    INTEGER NOT NULL DEFAULT 1,   -- may add and edit courses
  is_active     INTEGER NOT NULL DEFAULT 1,
  settings_json TEXT NOT NULL DEFAULT '{}',
  created_at    TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE adult_lesson_progress (
  user_id      TEXT NOT NULL REFERENCES adult_users(id),
  course       TEXT NOT NULL,
  lesson       TEXT NOT NULL,
  status       TEXT NOT NULL CHECK (status IN ('started','done')),
  best_percent INTEGER,
  updated_at   TEXT NOT NULL,
  completed_at TEXT,
  PRIMARY KEY (user_id, course, lesson)
);

-- Every quiz handed in. Append only.
CREATE TABLE adult_attempts (
  id           TEXT PRIMARY KEY,
  user_id      TEXT NOT NULL REFERENCES adult_users(id),
  course       TEXT NOT NULL,
  lesson       TEXT NOT NULL,
  mode         TEXT NOT NULL CHECK (mode IN ('full','missed')),
  correct      INTEGER NOT NULL,
  total        INTEGER NOT NULL,
  answers_json TEXT NOT NULL,
  created_at   TEXT NOT NULL
);
CREATE INDEX idx_adult_attempts_user ON adult_attempts(user_id, created_at);

-- Questions answered wrongly and not yet answered correctly.
CREATE TABLE adult_missed (
  user_id  TEXT NOT NULL REFERENCES adult_users(id),
  course   TEXT NOT NULL,
  lesson   TEXT NOT NULL,
  question TEXT NOT NULL,
  PRIMARY KEY (user_id, course, lesson, question)
);

-- Spaced repetition. card is a stable key made from the card's front.
CREATE TABLE adult_reviews (
  user_id       TEXT NOT NULL REFERENCES adult_users(id),
  course        TEXT NOT NULL,
  card          TEXT NOT NULL,
  lesson        TEXT NOT NULL,
  due_on        TEXT NOT NULL,
  interval_days INTEGER NOT NULL DEFAULT 0,
  ease          REAL NOT NULL DEFAULT 2.5,
  reps          INTEGER NOT NULL DEFAULT 0,
  lapses        INTEGER NOT NULL DEFAULT 0,
  updated_at    TEXT NOT NULL,
  PRIMARY KEY (user_id, course, card)
);
CREATE INDEX idx_adult_reviews_due ON adult_reviews(user_id, due_on);

CREATE TABLE adult_notes (
  user_id    TEXT NOT NULL REFERENCES adult_users(id),
  course     TEXT NOT NULL,
  lesson     TEXT NOT NULL,
  body       TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (user_id, course, lesson)
);

CREATE TABLE adult_bookmarks (
  user_id    TEXT NOT NULL REFERENCES adult_users(id),
  course     TEXT NOT NULL,
  lesson     TEXT NOT NULL,
  created_at TEXT NOT NULL,
  PRIMARY KEY (user_id, course, lesson)
);

-- One row per local day with study activity, for streaks.
CREATE TABLE adult_activity (
  user_id TEXT NOT NULL REFERENCES adult_users(id),
  day     TEXT NOT NULL,
  actions INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, day)
);

-- Courses added or edited in the portal. A published row with the slug of a built-in course replaces it.
CREATE TABLE adult_courses (
  slug          TEXT PRIMARY KEY,
  manifest_json TEXT NOT NULL,
  status        TEXT NOT NULL CHECK (status IN ('draft','published')),
  updated_at    TEXT NOT NULL,
  updated_by    TEXT
);
CREATE TABLE adult_course_files (
  slug TEXT NOT NULL REFERENCES adult_courses(slug),
  name TEXT NOT NULL,   -- lesson id
  body TEXT NOT NULL,
  PRIMARY KEY (slug, name)
);
