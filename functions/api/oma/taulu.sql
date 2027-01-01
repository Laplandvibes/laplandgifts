-- Oman kaupan tilaukset (Cloudflare D1, sidonta OMA_DB).
CREATE TABLE IF NOT EXISTS oma_tilaus (
  numero TEXT PRIMARY KEY,
  tila TEXT NOT NULL,
  luotu TEXT NOT NULL,
  tiedot TEXT NOT NULL,
  versio INTEGER NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS oma_tilaus_tila ON oma_tilaus (tila, luotu);
