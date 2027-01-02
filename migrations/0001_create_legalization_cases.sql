-- 위반건축물 양성화 자가진단 익명 케이스 저장 테이블
CREATE TABLE IF NOT EXISTS legalization_cases (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  region_slug TEXT NOT NULL,
  region_name TEXT NOT NULL,
  dong TEXT,
  violation_type TEXT NOT NULL,
  answers_json TEXT NOT NULL,
  penalty_history TEXT NOT NULL DEFAULT 'unknown',
  scale_note TEXT,
  verdict TEXT NOT NULL,
  ip_hash TEXT,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_legalization_cases_created_at
  ON legalization_cases (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_legalization_cases_violation_type
  ON legalization_cases (violation_type);

CREATE INDEX IF NOT EXISTS idx_legalization_cases_region_slug
  ON legalization_cases (region_slug);

CREATE INDEX IF NOT EXISTS idx_legalization_cases_ip_hash_created
  ON legalization_cases (ip_hash, created_at);

-- 샘플 케이스(#1~#12)와 번호가 겹치지 않도록 사용자 접수 케이스는 #101부터 시작
INSERT OR IGNORE INTO sqlite_sequence (name, seq) VALUES ('legalization_cases', 100);
