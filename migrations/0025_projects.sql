-- Project studio: a child's own project (a title, what she made, what she learnt, optional photo kept in R2).
CREATE TABLE projects (
  id          TEXT PRIMARY KEY,
  user_id     TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title       TEXT NOT NULL,
  made        TEXT NOT NULL DEFAULT '',   -- what I made or did
  learnt      TEXT NOT NULL DEFAULT '',   -- what I learnt
  photo_key   TEXT,                       -- R2 key of the photo
  photo_type  TEXT,
  created_at  TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at  TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX projects_user ON projects (user_id, created_at);
