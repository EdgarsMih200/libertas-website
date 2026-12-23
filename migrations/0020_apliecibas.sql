-- Izsniegtās apliecības (apliecibas.html → «Saglabāt PDF»). Izsniedzēja personas kods šeit netiek glabāts.
CREATE TABLE apliecibas (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nr TEXT NOT NULL UNIQUE,          -- SVB1.1/0001
  veidne TEXT NOT NULL,             -- a1 | a2 | b11
  vards TEXT NOT NULL,
  dzimte TEXT,                      -- apguvis | apguvusi | apguvis/usi
  programma TEXT,
  stundas INTEGER,
  rezultati TEXT,                   -- rindas ar \n (tikai b11)
  izsniegta_at TEXT NOT NULL,
  labota_at TEXT
);
