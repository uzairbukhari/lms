-- Rewrite queue (self-improving content): a suggested clearer wording for a question that children find confusing.
-- Nothing changes until the admin approves; approval updates the current quiz question only.
CREATE TABLE question_rewrites (
  id              TEXT PRIMARY KEY,
  question_id     TEXT NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
  lesson_id       TEXT NOT NULL,
  old_prompt      TEXT NOT NULL,
  new_prompt      TEXT NOT NULL,
  status          TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  created_at      TEXT NOT NULL DEFAULT (datetime('now')),
  decided_at      TEXT
);
CREATE INDEX question_rewrites_status ON question_rewrites (status, created_at);
