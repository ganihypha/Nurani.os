-- Seed sample donation intent for demo
INSERT OR IGNORE INTO donation_intents
  (ref_code, intent_type, amount_idr, donor_name, donor_message, psp, status, checkout_url)
VALUES
  ('NU-DEMO-000001', 'infaq', 50000, 'Hamba Allah', 'Bismillah, semoga berkah.',
   'xendit', 'paid', 'https://pay.oasis-bi-pro.web.id/nu/NU-DEMO-000001'),
  ('NU-DEMO-000002', 'waqf', 250000, 'Hamba Allah', 'Untuk pembangunan mushola digital.',
   'xendit', 'paid', 'https://pay.oasis-bi-pro.web.id/nu/NU-DEMO-000002');

INSERT OR IGNORE INTO tadarus_progress (anon_id, surah_number, ayah_number, juz)
VALUES ('demo-anon', 2, 25, 1);
