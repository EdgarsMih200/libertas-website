-- Rēķins uzņēmumam: maksātāja uzņēmuma rekvizīti (JSON). NULL = privātpersona.
-- m_firma = {nosaukums, regnr, pvn, adrese, banka, konts}; m_vards/m_talrunis/m_epasts tad = kontaktpersona.
ALTER TABLE rekini ADD COLUMN m_firma TEXT;
