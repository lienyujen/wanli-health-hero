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

-- ── 10 人即時連線 PK 對戰資料表 ─────────────────────────────

CREATE TABLE IF NOT EXISTS live_rooms (
  room_code TEXT PRIMARY KEY,
  title TEXT NOT NULL DEFAULT '萬里國小 10人即時PK戰',
  max_players INTEGER NOT NULL DEFAULT 10,
  status TEXT NOT NULL DEFAULT 'lobby' CHECK (status IN ('lobby', 'question', 'leaderboard', 'finished')),
  questions_json TEXT NOT NULL DEFAULT '[]',
  current_q_index INTEGER NOT NULL DEFAULT -1,
  time_limit_sec INTEGER NOT NULL DEFAULT 15,
  question_started_at INTEGER NOT NULL DEFAULT 0,
  updated_at INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now', '+8 hours'))
);

CREATE TABLE IF NOT EXISTS live_players (
  id TEXT PRIMARY KEY,
  room_code TEXT NOT NULL,
  student_name TEXT NOT NULL,
  class_name TEXT NOT NULL,
  avatar TEXT NOT NULL DEFAULT 'soap',
  score INTEGER NOT NULL DEFAULT 0,
  combo INTEGER NOT NULL DEFAULT 0,
  correct_count INTEGER NOT NULL DEFAULT 0,
  joined_at INTEGER NOT NULL DEFAULT 0,
  FOREIGN KEY (room_code) REFERENCES live_rooms (room_code) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_live_players_room ON live_players (room_code, score DESC, joined_at ASC);

CREATE TABLE IF NOT EXISTS live_answers (
  id TEXT PRIMARY KEY,
  room_code TEXT NOT NULL,
  player_id TEXT NOT NULL,
  q_index INTEGER NOT NULL,
  choice_index INTEGER NOT NULL,
  is_correct INTEGER NOT NULL CHECK (is_correct IN (0, 1)),
  points_earned INTEGER NOT NULL DEFAULT 0,
  response_ms INTEGER NOT NULL DEFAULT 0,
  answered_at INTEGER NOT NULL DEFAULT 0,
  UNIQUE (room_code, player_id, q_index),
  FOREIGN KEY (room_code) REFERENCES live_rooms (room_code) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_live_answers_room_q ON live_answers (room_code, q_index);
