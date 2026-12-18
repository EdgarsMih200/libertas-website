-- Grupas kursa noslēguma eksāmens (worker/gk-eksamens.js). Saturs: KV saturs/<kurss>/eksamens.
-- eksamens: 0 = paslēpts studentiem, 1 = atvērts (pārslēdz pasniedzējs kursa telpā)
ALTER TABLE gk_kursi ADD COLUMN eksamens INTEGER DEFAULT 0;

CREATE TABLE gk_eksamena_meginajumi (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  course_id TEXT NOT NULL,
  izmeginajums INTEGER NOT NULL DEFAULT 0, -- 1 = pasniedzējs «studenta skatā»
  atbildes TEXT,           -- JSON {"<uzd>.<jaut>": teksts | varianta nr}
  vertejums TEXT,          -- JSON {"<uzd>.<jaut>": punkti}
  punkti REAL,
  max REAL,
  nokartots INTEGER DEFAULT 0,
  sakts_at TEXT,
  iesniegts_at TEXT
);
CREATE INDEX idx_gk_eksamens ON gk_eksamena_meginajumi(course_id, user_id);
CREATE UNIQUE INDEX idx_gk_eksamens_atverts ON gk_eksamena_meginajumi(user_id, course_id, izmeginajums) WHERE iesniegts_at IS NULL;
