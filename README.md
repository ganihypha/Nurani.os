# Nurani.OS

> **Tadarus-first, halal-by-default, no-tracking.**
> Spiritual OS untuk Muslim Indonesia — sub-brand publik P3 dari ekosistem **SparkMind**.

## Project Overview
- **Name**: Nurani.OS (`nurani-os`)
- **Mother brand**: SparkMind ecosystem
- **Merchant-of-Record**: Oasis BI Pro (Duitku live, Xendit primary)
- **Goal**: Memberi pengalaman tadarus, jadwal sholat, dan donasi/waqf yang tenang, devotional, tanpa iklan, tanpa tracking — dual-acceptance NU + Muhammadiyah.
- **Doctrine ref**: MASTER-ARCHITECT-PROMPT v7.0 · BRAND-ARCH-4LAYER v1.0 · COMPLIANCE-RISK-MATRIX v1.0 · ROADMAP-OBP-D60 v1.0

## URLs
- **Local (sandbox)**: https://3000-ir3adcmn0hnh79otdw3zf-d0b9e1e2.sandbox.novita.ai
- **Health check**: `/api/health`
- **Production (target)**: `https://nurani-os.pages.dev` and `https://nurani.os.sparkmind.web.id` (post-DNS)
- **Checkout (OBP)**: `https://pay.oasis-bi-pro.web.id/nu/<REF>`
- **GitHub**: (to be set after `setup_github_environment`)

## Currently Completed Features

### Pages (HTML, SSR via Hono)
| Path | Purpose |
|---|---|
| `/` | Landing — hero, 3-feature grid, trust stats, ecosystem map |
| `/tadarus` | Surah index — 114 surah, client-side search, last-read pointer |
| `/tadarus/:n` (1–114) | Surah reader — Arabic + Indonesian translation (EQuran.id Kemenag API, alquran.cloud fallback); mark-ayah-as-read syncs to D1 |
| `/sholat` | Jadwal sholat — Aladhan API method 20 (Kemenag), by city or geolocation; next-prayer countdown |
| `/donasi` | Form donasi/waqf — infaq/sedekah/waqf, Xendit primary, Duitku fallback; generates OBP checkout URL |
| `/tentang` | Brand doctrine + 4-layer architecture table + tech stack |
| `/legal/privacy` | Privacy policy (no-tracking doctrine) |
| `/legal/terms` | T&C — OBP MoR clause (mandatory wording from BRAND-ARCH-4LAYER v1.0) |
| `/legal/halal` | Halal compliance statement |
| `/legal/laporan` | Laporan keuangan (placeholder, post-D60) |

### API endpoints
| Method | Path | Body / Params | Purpose |
|---|---|---|---|
| `GET` | `/api/health` | — | Service + doctrine metadata |
| `GET` | `/api/surahs` | — | All 114 surah metadata |
| `POST` | `/api/tadarus/progress` | `{anon_id, surah_number, ayah_number, juz?}` | Save anonymous tadarus progress to D1 (upsert) |
| `GET` | `/api/tadarus/progress/:anon` | — | Get progress by anonymous UUID |
| `POST` | `/api/donasi` | `{intent_type, amount_idr, donor_name?, donor_message?, psp?}` | Create donation intent → returns `ref_code` + `checkout_url` (OBP stub) |
| `GET` | `/api/donasi/:ref` | — | Look up donation intent by ref code |

### Data persistence (Cloudflare D1)
- `tadarus_progress` — anonymous UUID per device, no PII, upsert by `(anon_id, surah_number)`
- `khatam_log` — completion log
- `donation_intents` — `ref_code`, amount, PSP, MoR=Oasis BI Pro, checkout URL
- `prayer_settings` — optional per-anon city/method

### 4-Layer Brand Architecture (footer disclosure on every page)
1. **Brand** — Nurani.OS (public-facing, devotional, no-tracking)
2. **Merchant** — Oasis BI Pro (MoR; settlement, dispute, PSP via Duitku/Xendit)
3. **Domain** — frontend at `nurani.os.sparkmind.web.id`; checkout at `pay.oasis-bi-pro.web.id/nu`
4. **Compliance** — PSE Kominfo umbrella (under OBP), UU PDP, BI PBI 10/2025

## Features Not Yet Implemented
- Live Xendit / Duitku webhook handlers (currently stub returns OBP placeholder URL)
- Khatam completion ceremony / certificate
- Audio recitation (qari pick: Mishary, Sudais, Husary)
- Push notification for adzan (intentionally deferred — no-tracking doctrine; opt-in only)
- Tafsir layer (Ibn Kathir, Jalalain Indonesian) — needs licensing review
- Multi-device sync (would require account; current doctrine = anonymous-only)
- Triwulan financial report publication automation
- PSE Kominfo registration evidence page
- DPO contact form (`dpo.oasis-bi-pro.web.id` cross-domain)

## Recommended Next Steps
1. **Cloudflare Pages deployment** — create project `nurani-os`, deploy `dist/` (run after `setup_cloudflare_api_key`).
2. **Create production D1**: `npx wrangler d1 create nurani-os-production`, paste `database_id` into `wrangler.jsonc`, then `npm run db:migrate:prod`.
3. **Custom domain**: bind `nurani.os.sparkmind.web.id` (NS via Cloudflare).
4. **OBP Xendit live integration**: replace `/api/donasi` stub with `xendit-node` SDK call → real `invoice.invoice_url` for checkout.
5. **PSE Kominfo umbrella registration** under Oasis BI Pro (covers all sub-brand domains).
6. **DEC-0007 logging** — append `feat(nurani): launch v1.0 OBP-MoR sub-brand` to ecosystem decision log.

## Data Architecture
- **Data Models**: `tadarus_progress`, `khatam_log`, `donation_intents`, `prayer_settings` (D1 SQLite)
- **Storage Services**: Cloudflare D1 (relational) — no KV or R2 needed in v1.0
- **Data Flow**:
  - Tadarus: client UUID → localStorage → POST `/api/tadarus/progress` → D1 upsert
  - Donasi: form POST → `/api/donasi` → D1 insert + return checkout URL → user redirected to OBP
  - Sholat: pure client-side (Aladhan API), no server persistence; city saved in localStorage only

## User Guide
1. **Tadarus** — Buka `/tadarus`, pilih surah. Klik "Tandai" di ayat untuk simpan posisi. Buka kembali nanti — link "Lanjutkan" muncul otomatis.
2. **Jadwal Sholat** — Buka `/sholat`. Ketik kota atau klik "Gunakan lokasi saya". Countdown ke sholat berikutnya muncul otomatis.
3. **Donasi/Waqf** — Buka `/donasi`. Pilih jenis (infaq/sedekah/waqf), nominal, PSP. Form generate ref code `NU-YYYYMMDD-XXXXXX` dan link ke `pay.oasis-bi-pro.web.id` (operator settlement).

## Deployment
- **Platform**: Cloudflare Pages + Workers + D1
- **Status**: ✅ Local sandbox active · ⏳ Cloudflare Pages deploy pending
- **Tech Stack**: Hono + TypeScript (JSX) + Vite + Tailwind (CDN) + D1
- **Build**: `npm run build` → `dist/_worker.js` (~105 KB)
- **Run**: `pm2 start ecosystem.config.cjs` (local) / `wrangler pages deploy dist` (production)
- **Last Updated**: 2026-05-24

## Doctrine Compliance
- ✅ Tadarus-first, halal-by-default
- ✅ No third-party analytics, no ads, no tracking
- ✅ NU + Muhammadiyah dual-acceptance (Kemenag method 20 for sholat)
- ✅ 4-layer brand architecture disclosed in footer
- ✅ OBP MoR clause embedded in `/legal/terms`
- ✅ Anonymous-by-default (no login, no PII)
- ✅ 100% Cloudflare-native stack (Pages + Workers + D1)
- ✅ Monorepo-ready (lives at `apps/nurani-os/` in `Sparkmind-Sovereign` monorepo)
