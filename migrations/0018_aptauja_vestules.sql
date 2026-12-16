-- Aptaujas izloze: vai uzvarētājam nosūtīta vēstule (1 = jā, 0 = neizdevās, NULL = nav mēģināts).
ALTER TABLE aptaujas_izloze ADD COLUMN nosutits INTEGER;
