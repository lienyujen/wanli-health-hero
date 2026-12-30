-- 萬里國小「防疫小尖兵」Cloudflare D1 資料庫結構
-- 可透過 wrangler d1 execute 或 Cloudflare Dashboard 執行

CREATE TABLE IF NOT EXISTS scores (
  id TEXT PRIMARY KEY,
  student_name TEXT NOT NULL,
  class_name TEXT NOT NULL,
  grade_group TEXT NOT NULL CHECK (grade_group IN ('low', 'mid', 'high')),
  avatar TEXT NOT NULL DEFAULT 'soap',
  quiz_score INTEGER NOT NULL DEFAULT 0,
  virus_score INTEGER NOT NULL DEFAULT 0,
  sort_score INTEGER NOT NULL DEFAULT 0,
  total_score INTEGER NOT NULL DEFAULT 0,
  max_combo INTEGER NOT NULL DEFAULT 0,
  correct_count INTEGER NOT NULL DEFAULT 0,
  total_questions INTEGER NOT NULL DEFAULT 0,
  duration_sec INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now', '+8 hours'))
);

CREATE INDEX IF NOT EXISTS idx_scores_grade_total ON scores (grade_group, total_score DESC, duration_sec ASC);
CREATE INDEX IF NOT EXISTS idx_scores_class ON scores (class_name, total_score DESC);
CREATE INDEX IF NOT EXISTS idx_scores_created ON scores (created_at DESC);

CREATE TABLE IF NOT EXISTS answer_logs (
  id TEXT PRIMARY KEY,
  score_id TEXT NOT NULL,
  grade_group TEXT NOT NULL,
  question_id TEXT NOT NULL,
  question_text TEXT NOT NULL,
  is_correct INTEGER NOT NULL CHECK (is_correct IN (0, 1)),
  created_at TEXT NOT NULL DEFAULT (datetime('now', '+8 hours')),
  FOREIGN KEY (score_id) REFERENCES scores (id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_answers_question ON answer_logs (question_id, is_correct);

CREATE TABLE IF NOT EXISTS custom_questions (
  id TEXT PRIMARY KEY,
  grade_group TEXT NOT NULL CHECK (grade_group IN ('low', 'mid', 'high', 'all')),
  q_type TEXT NOT NULL CHECK (q_type IN ('tf', 'mc')),
  question TEXT NOT NULL,
  options_json TEXT NOT NULL,
  answer_index INTEGER NOT NULL,
  explanation TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT '健康常識',
  created_at TEXT NOT NULL DEFAULT (datetime('now', '+8 hours'))
);
