-- Nurani.OS — Initial schema
-- Tadarus-first, halal-by-default — no-tracking
-- Only minimal anonymous data needed for app function.

-- Anonymous tadarus progress (session-scoped via client-generated UUID)
CREATE TABLE IF NOT EXISTS tadarus_progress (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  anon_id TEXT NOT NULL,                   -- client-side UUID, no PII
  surah_number INTEGER NOT NULL,           -- 1..114
  ayah_number INTEGER NOT NULL,            -- last ayah read in surah
  juz INTEGER,                             -- current juz pointer
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(anon_id, surah_number)
);

CREATE INDEX IF NOT EXISTS idx_tadarus_anon ON tadarus_progress(anon_id);

-- Khatam (completion) log
CREATE TABLE IF NOT EXISTS khatam_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  anon_id TEXT NOT NULL,
  finished_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  note TEXT
);

-- Donasi / Waqf intents (created at checkout, settled by Oasis BI Pro)
-- Settlement is done by OBP as Merchant-of-Record via Xendit (primary) / Duitku (fallback).
CREATE TABLE IF NOT EXISTS donation_intents (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ref_code TEXT UNIQUE NOT NULL,           -- NU-YYYYMMDD-XXXXXX
  intent_type TEXT NOT NULL,               -- 'infaq' | 'waqf' | 'sedekah'
  amount_idr INTEGER NOT NULL,             -- in rupiah, integer
  donor_name TEXT,                         -- optional, "Hamba Allah" if anonymous
  donor_message TEXT,
  psp TEXT NOT NULL DEFAULT 'xendit',      -- 'xendit' | 'duitku'
  status TEXT NOT NULL DEFAULT 'pending',  -- 'pending'|'paid'|'failed'|'expired'
  mor_entity TEXT NOT NULL DEFAULT 'Oasis BI Pro',
  checkout_url TEXT,                       -- pay.oasis-bi-pro.web.id/nu/...
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  paid_at DATETIME
);

CREATE INDEX IF NOT EXISTS idx_donation_status ON donation_intents(status);
CREATE INDEX IF NOT EXISTS idx_donation_ref ON donation_intents(ref_code);

-- Adzan/prayer subscriptions (push optional; off by default — no-tracking doctrine)
CREATE TABLE IF NOT EXISTS prayer_settings (
  anon_id TEXT PRIMARY KEY,
  city TEXT NOT NULL DEFAULT 'Jakarta',
  method INTEGER NOT NULL DEFAULT 20,      -- KEMENAG = 20 (Aladhan API)
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
