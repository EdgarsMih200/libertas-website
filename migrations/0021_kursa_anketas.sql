-- Kursa novērtēšanas anketas (kursa-anketa.html). Anonīmas: bez lietotāja, e-pasta, IP un precīza laika.
-- atbildes: JSON, jautājumu id no kursa-anketa-jautajumi.js.
CREATE TABLE IF NOT EXISTS kursa_anketas (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  course_id TEXT NOT NULL,
  diena TEXT NOT NULL,
  atbildes TEXT NOT NULL
);
