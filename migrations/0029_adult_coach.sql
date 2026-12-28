-- What each adult remembers, which sounds they confuse, and how long they listen and speak. Only new tables: nothing
-- that exists is changed.

-- One row for each thing practised (an Arabic word or sentence, or a question) and each skill it was practised in.
CREATE TABLE adult_memory (
  user_id       TEXT NOT NULL REFERENCES adult_users(id),
  course        TEXT NOT NULL,
  item          TEXT NOT NULL,
  skill         TEXT NOT NULL,
  lesson        TEXT NOT NULL,   -- the lesson or conversation it was last met in
  due_on        TEXT NOT NULL,
  interval_days INTEGER NOT NULL DEFAULT 0,
  ease          REAL NOT NULL DEFAULT 2.5,
  reps          INTEGER NOT NULL DEFAULT 0,
  lapses        INTEGER NOT NULL DEFAULT 0,
  right         INTEGER NOT NULL DEFAULT 0,
  wrong         INTEGER NOT NULL DEFAULT 0,
  updated_at    TEXT NOT NULL,
  PRIMARY KEY (user_id, course, item, skill)
);
CREATE INDEX idx_adult_memory_due ON adult_memory(user_id, course, due_on);

-- How often a sound was heard or said correctly, day by day.
CREATE TABLE adult_sounds (
  user_id TEXT NOT NULL REFERENCES adult_users(id),
  course  TEXT NOT NULL,
  sound   TEXT NOT NULL,
  mode    TEXT NOT NULL CHECK (mode IN ('hear','say')),
  day     TEXT NOT NULL,
  right   INTEGER NOT NULL DEFAULT 0,
  wrong   INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, course, sound, mode, day)
);

-- Seconds of study a day, and how many daily sessions were finished.
CREATE TABLE adult_time (
  user_id   TEXT NOT NULL REFERENCES adult_users(id),
  course    TEXT NOT NULL,
  day       TEXT NOT NULL,
  listening INTEGER NOT NULL DEFAULT 0,
  speaking  INTEGER NOT NULL DEFAULT 0,
  other     INTEGER NOT NULL DEFAULT 0,
  sessions  INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, course, day)
);

-- Answers given before this table existed: whatever was answered comes up for review from now on.
INSERT INTO adult_memory (user_id, course, item, skill, lesson, due_on, interval_days, reps, right, wrong, updated_at)
SELECT user_id, course, COALESCE(item, lesson || '/' || question), skill, MAX(lesson), date(MAX(day), '+1 day'), MIN(correct), MIN(correct), SUM(correct), SUM(1 - correct), MAX(created_at)
  FROM adult_answers GROUP BY user_id, course, COALESCE(item, lesson || '/' || question), skill;
