-- Every answer an adult gives, in mini quizzes, practice sessions and lesson quizzes. Append only: the mastery grid,
-- grades and charts are all worked out from it.
CREATE TABLE adult_answers (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id    TEXT NOT NULL REFERENCES adult_users(id),
  course     TEXT NOT NULL,
  lesson     TEXT NOT NULL,
  question   TEXT NOT NULL,
  skill      TEXT NOT NULL,
  source     TEXT NOT NULL CHECK (source IN ('mini','practice','quiz')),
  correct    INTEGER NOT NULL,
  score      INTEGER,          -- speaking: how closely it matched, 0 to 100
  item       TEXT,             -- the Arabic that was practised
  seconds    INTEGER NOT NULL DEFAULT 0,
  day        TEXT NOT NULL,    -- local day
  created_at TEXT NOT NULL
);
CREATE INDEX idx_adult_answers_user ON adult_answers(user_id, course, id);
CREATE INDEX idx_adult_answers_day ON adult_answers(user_id, day);
