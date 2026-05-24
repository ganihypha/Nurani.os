import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { renderer } from './renderer'
import { SURAHS, getSurah } from './data/surahs'
import type { Bindings } from './types'

const app = new Hono<{ Bindings: Bindings }>()

app.use('/api/*', cors())
app.use(renderer)

/* ──────────────────────────────────────────────────────────
 * HOME — landing
 * ────────────────────────────────────────────────────────── */
app.get('/', (c) => {
  return c.render(
    <>
      <section id="hero" class="bg-pattern">
        <div class="max-w-6xl mx-auto px-4 py-16 md:py-24 text-center">
          <p class="bismillah text-3xl md:text-4xl text-olive-700 mb-6">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>
          <h1 class="text-4xl md:text-6xl font-bold text-olive-900 mb-4 tracking-tight">
            Nurani<span class="text-gold-500">.OS</span>
          </h1>
          <p class="text-xl md:text-2xl text-olive-700 italic mb-2">
            Tadarus-first, halal-by-default.
          </p>
          <p class="text-base md:text-lg text-olive-600 max-w-2xl mx-auto mb-8">
            Spiritual OS untuk Muslim Indonesia — tenang, devotional, tanpa iklan, tanpa tracking.
            NU + Muhammadiyah, dua-duanya diterima.
          </p>
          <div class="flex flex-wrap gap-3 justify-center">
            <a href="/tadarus" class="bg-olive-700 hover:bg-olive-800 text-cream-50 px-6 py-3 rounded-lg font-medium transition shadow">
              <i class="fas fa-book-quran mr-2"></i> Mulai Tadarus
            </a>
            <a href="/sholat" class="bg-cream-100 hover:bg-cream-200 text-olive-800 border border-olive-200 px-6 py-3 rounded-lg font-medium transition">
              <i class="fas fa-clock mr-2"></i> Jadwal Sholat
            </a>
            <a href="/donasi" class="bg-gold-500 hover:bg-gold-600 text-olive-900 px-6 py-3 rounded-lg font-medium transition shadow">
              <i class="fas fa-hand-holding-heart mr-2"></i> Donasi / Waqf
            </a>
          </div>
        </div>
      </section>

      <section id="features" class="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-3 gap-6">
        <article class="bg-white border border-cream-200 rounded-xl p-6">
          <div class="w-12 h-12 rounded-lg bg-olive-100 text-olive-700 flex items-center justify-center mb-3 text-xl">
            <i class="fas fa-book-quran"></i>
          </div>
          <h3 class="font-semibold text-lg text-olive-900 mb-2">Tadarus Quran</h3>
          <p class="text-olive-700 text-sm leading-relaxed">
            114 surah. Progress otomatis tersimpan anonim (tanpa login).
            Mushaf Madinah standar — tafsir netral, tidak mengikat satu ormas.
          </p>
        </article>

        <article class="bg-white border border-cream-200 rounded-xl p-6">
          <div class="w-12 h-12 rounded-lg bg-olive-100 text-olive-700 flex items-center justify-center mb-3 text-xl">
            <i class="fas fa-clock"></i>
          </div>
          <h3 class="font-semibold text-lg text-olive-900 mb-2">Jadwal Sholat Akurat</h3>
          <p class="text-olive-700 text-sm leading-relaxed">
            Berbasis metode <strong>Kemenag RI</strong>. Adzan & Iqomah countdown.
            Lokasi otomatis (atau pilih kota) — tanpa server tracking.
          </p>
        </article>

        <article class="bg-white border border-cream-200 rounded-xl p-6">
          <div class="w-12 h-12 rounded-lg bg-olive-100 text-olive-700 flex items-center justify-center mb-3 text-xl">
            <i class="fas fa-hand-holding-heart"></i>
          </div>
          <h3 class="font-semibold text-lg text-olive-900 mb-2">Donasi &amp; Waqf Halal</h3>
          <p class="text-olive-700 text-sm leading-relaxed">
            Infaq, sedekah, waqf digital. Settlement via Oasis BI Pro (MoR
            terverifikasi Duitku &amp; Xendit). Transparan, tanpa potongan tersembunyi.
          </p>
        </article>
      </section>

      <section id="trust" class="bg-olive-50 border-y border-cream-200">
        <div class="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-4 gap-6 text-center">
          <div>
            <p class="text-3xl font-bold text-olive-700">114</p>
            <p class="text-sm text-olive-600">Surah lengkap</p>
          </div>
          <div>
            <p class="text-3xl font-bold text-olive-700">30</p>
            <p class="text-sm text-olive-600">Juz tadarus</p>
          </div>
          <div>
            <p class="text-3xl font-bold text-olive-700">0%</p>
            <p class="text-sm text-olive-600">Tracking, ads, riba</p>
          </div>
          <div>
            <p class="text-3xl font-bold text-olive-700">2</p>
            <p class="text-sm text-olive-600">Ormas dual-acceptance</p>
          </div>
        </div>
      </section>

      <section id="ecosystem" class="max-w-6xl mx-auto px-4 py-12">
        <h2 class="text-2xl font-semibold text-olive-900 mb-2">Bagian dari ekosistem SparkMind</h2>
        <p class="text-olive-700 text-sm mb-6">4 sub-brand publik, 1 operator (Oasis BI Pro), 1 monorepo, 4 layer terpisah.</p>
        <div class="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
          <div class="border border-cream-200 rounded-lg p-4 bg-white">
            <p class="font-semibold text-olive-800">BarberKas</p>
            <p class="text-xs text-olive-600 mt-1">P0 · POS UMKM barbershop</p>
          </div>
          <div class="border border-cream-200 rounded-lg p-4 bg-white">
            <p class="font-semibold text-olive-800">KuratorKas</p>
            <p class="text-xs text-olive-600 mt-1">P1 · AI Stylist UMKM fashion</p>
          </div>
          <div class="border border-cream-200 rounded-lg p-4 bg-white">
            <p class="font-semibold text-olive-800">PaceLokal</p>
            <p class="text-xs text-olive-600 mt-1">P2 · Running OS komunitas lokal</p>
          </div>
          <div class="border-2 border-gold-500 rounded-lg p-4 bg-gold-50">
            <p class="font-semibold text-olive-900">Nurani.OS <span class="text-xs text-gold-700">(kamu di sini)</span></p>
            <p class="text-xs text-olive-700 mt-1">P3 · Spiritual OS · Tadarus-first</p>
          </div>
        </div>
      </section>
    </>,
    { title: 'Beranda' }
  )
})

/* ──────────────────────────────────────────────────────────
 * TADARUS — surah index
 * ────────────────────────────────────────────────────────── */
app.get('/tadarus', (c) => {
  return c.render(
    <section class="max-w-6xl mx-auto px-4 py-10">
      <header class="mb-8">
        <h1 class="text-3xl font-bold text-olive-900 mb-2">
          <i class="fas fa-book-quran text-gold-500 mr-2"></i> Tadarus Quran
        </h1>
        <p class="text-olive-700">
          Pilih surah untuk mulai membaca. Progress akan tersimpan anonim di perangkatmu.
        </p>
        <div id="last-read" class="mt-4 hidden bg-gold-50 border border-gold-400 rounded-lg p-4">
          <p class="text-sm text-olive-700">
            <i class="fas fa-bookmark text-gold-600 mr-1"></i>
            Terakhir dibaca: <strong id="last-read-text">—</strong>
            <a id="last-read-link" href="#" class="ml-2 text-olive-700 underline">Lanjutkan →</a>
          </p>
        </div>
      </header>

      <div class="mb-4">
        <input id="surah-search" type="search" placeholder="Cari surah (nama / nomor)..."
               class="w-full px-4 py-3 border border-cream-300 rounded-lg bg-white text-olive-900 focus:outline-none focus:ring-2 focus:ring-olive-400" />
      </div>

      <ul id="surah-list" class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {SURAHS.map(s => (
          <li>
            <a href={`/tadarus/${s.number}`} class="surah-card block bg-white border border-cream-200 rounded-lg p-4 hover:border-olive-400"
               data-search={`${s.number} ${s.name_id} ${s.meaning_id}`.toLowerCase()}>
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-3">
                  <span class="w-9 h-9 rounded-full bg-olive-700 text-cream-50 flex items-center justify-center text-sm font-semibold">
                    {s.number}
                  </span>
                  <div>
                    <p class="font-semibold text-olive-900">{s.name_id}</p>
                    <p class="text-xs text-olive-600">{s.meaning_id} · {s.ayah_count} ayat · {s.revelation}</p>
                  </div>
                </div>
                <span class="arabic text-xl text-olive-800">{s.name_ar}</span>
              </div>
            </a>
          </li>
        ))}
      </ul>

      <script dangerouslySetInnerHTML={{ __html: `
        // Anonymous client UUID (no PII, no server tracking)
        function anonId() {
          let id = localStorage.getItem('nu.anon');
          if (!id) {
            id = 'a-' + crypto.randomUUID();
            localStorage.setItem('nu.anon', id);
          }
          return id;
        }
        anonId();

        // Last-read pointer
        const last = JSON.parse(localStorage.getItem('nu.lastRead') || 'null');
        if (last) {
          const el = document.getElementById('last-read');
          const txt = document.getElementById('last-read-text');
          const lnk = document.getElementById('last-read-link');
          if (el && txt && lnk) {
            el.classList.remove('hidden');
            txt.textContent = 'Surah ' + last.surah_number + ' · Ayat ' + last.ayah_number;
            lnk.href = '/tadarus/' + last.surah_number + '#ayah-' + last.ayah_number;
          }
        }

        // Search filter
        const input = document.getElementById('surah-search');
        const items = document.querySelectorAll('#surah-list > li');
        input?.addEventListener('input', () => {
          const q = input.value.trim().toLowerCase();
          items.forEach(li => {
            const a = li.querySelector('[data-search]');
            const match = !q || (a && a.getAttribute('data-search').includes(q));
            li.style.display = match ? '' : 'none';
          });
        });
      `}} />
    </section>,
    { title: 'Tadarus' }
  )
})

/* ──────────────────────────────────────────────────────────
 * TADARUS — surah detail (loads ayahs from Quran API client-side)
 * ────────────────────────────────────────────────────────── */
app.get('/tadarus/:n{[0-9]+}', (c) => {
  const n = parseInt(c.req.param('n'), 10)
  const s = getSurah(n)
  if (!s) return c.notFound()

  return c.render(
    <section class="max-w-3xl mx-auto px-4 py-8">
      <nav class="text-sm text-olive-600 mb-4">
        <a href="/tadarus" class="hover:text-olive-800"><i class="fas fa-arrow-left mr-1"></i> Daftar Surah</a>
      </nav>

      <header class="text-center mb-6 pb-6 border-b border-cream-200">
        <p class="text-xs uppercase tracking-wider text-olive-600">Surah ke-{s.number} · {s.revelation} · Juz {s.juz_start}</p>
        <h1 class="text-3xl font-bold text-olive-900 mt-1">{s.name_id}</h1>
        <p class="arabic text-4xl text-olive-800 mt-2">{s.name_ar}</p>
        <p class="text-olive-600 italic mt-1">"{s.meaning_id}" · {s.ayah_count} ayat</p>

        {s.number !== 1 && s.number !== 9 && (
          <p class="bismillah text-2xl text-gold-700 mt-4">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>
        )}
      </header>

      <div id="ayah-status" class="text-center text-olive-600 py-8">
        <i class="fas fa-circle-notch fa-spin text-2xl"></i>
        <p class="mt-2 text-sm">Memuat ayat...</p>
      </div>

      <article id="ayah-list" class="bg-white border border-cream-200 rounded-xl divide-y divide-cream-100"></article>

      <nav class="flex justify-between mt-8 text-sm">
        {n > 1 && (
          <a href={`/tadarus/${n-1}`} class="text-olive-700 hover:text-olive-900">
            <i class="fas fa-chevron-left mr-1"></i> Surah sebelumnya
          </a>
        )}
        <span></span>
        {n < 114 && (
          <a href={`/tadarus/${n+1}`} class="text-olive-700 hover:text-olive-900 ml-auto">
            Surah berikutnya <i class="fas fa-chevron-right ml-1"></i>
          </a>
        )}
      </nav>

      <script dangerouslySetInnerHTML={{ __html: `
        const SURAH = ${JSON.stringify({number: s.number, name_id: s.name_id, ayah_count: s.ayah_count, juz: s.juz_start})};

        async function loadAyahs() {
          const status = document.getElementById('ayah-status');
          const list = document.getElementById('ayah-list');
          try {
            // EQuran.id — public Quran API for Indonesia (al-Qur'an Kemenag + Indonesian translation).
            // Falls back to alquran.cloud if unavailable.
            const res = await fetch('https://equran.id/api/v2/surat/' + SURAH.number);
            const j = await res.json();
            if (!j.data || !j.data.ayat) throw new Error('No data');
            renderAyahs(j.data.ayat.map(a => ({
              n: a.nomorAyat, ar: a.teksArab, latin: a.teksLatin, tr: a.teksIndonesia
            })));
          } catch (e) {
            try {
              const r2 = await fetch('https://api.alquran.cloud/v1/surah/' + SURAH.number + '/editions/quran-uthmani,id.indonesian');
              const j2 = await r2.json();
              const ar = j2.data[0].ayahs, id = j2.data[1].ayahs;
              renderAyahs(ar.map((a,i) => ({ n: a.numberInSurah, ar: a.text, latin: '', tr: id[i].text })));
            } catch (err) {
              status.innerHTML = '<p class="text-red-700"><i class="fas fa-exclamation-triangle mr-1"></i> Gagal memuat ayat. Periksa koneksi.</p>';
            }
          }
        }

        function renderAyahs(ayahs) {
          document.getElementById('ayah-status').style.display = 'none';
          const list = document.getElementById('ayah-list');
          const html = ayahs.map(a => \`
            <div class="ayah" id="ayah-\${a.n}" data-ayah="\${a.n}">
              <div class="flex justify-between items-start mb-3">
                <span class="ayah-number">\${a.n}</span>
                <button class="mark-read text-xs text-olive-600 hover:text-gold-600" data-n="\${a.n}">
                  <i class="far fa-bookmark"></i> Tandai
                </button>
              </div>
              <p class="arabic text-right mb-3">\${a.ar}</p>
              \${a.latin ? '<p class="text-sm text-olive-600 italic mb-2">' + a.latin + '</p>' : ''}
              <p class="text-olive-800 leading-relaxed">\${a.tr}</p>
            </div>
          \`).join('');
          list.innerHTML = html;

          // Mark-read handler — saves to D1 via API
          list.querySelectorAll('.mark-read').forEach(btn => {
            btn.addEventListener('click', async (ev) => {
              const n = parseInt(btn.dataset.n, 10);
              const anon = localStorage.getItem('nu.anon') || 'a-' + crypto.randomUUID();
              localStorage.setItem('nu.anon', anon);
              localStorage.setItem('nu.lastRead', JSON.stringify({
                surah_number: SURAH.number, ayah_number: n, ts: Date.now()
              }));
              btn.innerHTML = '<i class="fas fa-bookmark text-gold-600"></i> Tersimpan';
              try {
                await fetch('/api/tadarus/progress', {
                  method: 'POST',
                  headers: {'Content-Type':'application/json'},
                  body: JSON.stringify({ anon_id: anon, surah_number: SURAH.number, ayah_number: n, juz: SURAH.juz })
                });
              } catch(e) { /* offline OK — localStorage is SoT for client */ }
            });
          });

          // Restore "last read" highlight if on this surah
          const last = JSON.parse(localStorage.getItem('nu.lastRead') || 'null');
          if (last && last.surah_number === SURAH.number) {
            const el = document.getElementById('ayah-' + last.ayah_number);
            if (el) {
              el.classList.add('bg-gold-50');
              if (location.hash) {
                setTimeout(() => el.scrollIntoView({behavior:'smooth', block:'center'}), 100);
              }
            }
          }
        }

        loadAyahs();
      `}} />
    </section>,
    { title: `${s.name_id} (${s.number})` }
  )
})

/* ──────────────────────────────────────────────────────────
 * JADWAL SHOLAT
 * ────────────────────────────────────────────────────────── */
app.get('/sholat', (c) => {
  return c.render(
    <section class="max-w-3xl mx-auto px-4 py-10">
      <header class="mb-6">
        <h1 class="text-3xl font-bold text-olive-900 mb-2">
          <i class="fas fa-clock text-gold-500 mr-2"></i> Jadwal Sholat
        </h1>
        <p class="text-olive-700">Metode: <strong>Kemenag RI</strong> (Method 20, Aladhan API). Lokasi diproses di browser-mu — tidak dikirim ke server.</p>
      </header>

      <div class="bg-white border border-cream-200 rounded-xl p-5 mb-5">
        <label for="city-input" class="block text-sm text-olive-700 mb-1">Kota</label>
        <div class="flex gap-2">
          <input id="city-input" type="text" placeholder="Jakarta, Banyumas, Yogyakarta..." class="flex-1 px-3 py-2 border border-cream-300 rounded-lg" value="Jakarta" />
          <button id="city-load" class="bg-olive-700 hover:bg-olive-800 text-cream-50 px-4 py-2 rounded-lg">Cari</button>
        </div>
        <button id="geo-load" class="mt-2 text-sm text-olive-600 hover:text-olive-900">
          <i class="fas fa-location-arrow mr-1"></i> Gunakan lokasi saya (tidak disimpan)
        </button>
      </div>

      <div id="prayer-status" class="text-center text-olive-600 py-8">
        <i class="fas fa-circle-notch fa-spin text-2xl"></i>
        <p class="mt-2 text-sm">Memuat jadwal...</p>
      </div>

      <article id="prayer-times" class="hidden bg-white border border-cream-200 rounded-xl overflow-hidden">
        <div class="bg-olive-700 text-cream-50 px-5 py-3 flex justify-between items-center">
          <div>
            <p class="font-semibold" id="city-name">—</p>
            <p class="text-xs text-cream-200" id="date-h">—</p>
          </div>
          <i class="fas fa-mosque text-2xl text-gold-400"></i>
        </div>
        <ul class="divide-y divide-cream-100" id="times-list"></ul>
        <div class="px-5 py-3 bg-cream-50 text-sm text-olive-700">
          <span id="next-prayer">—</span>
        </div>
      </article>

      <script dangerouslySetInnerHTML={{ __html: `
        const NAMES = { Fajr:'Subuh', Sunrise:'Terbit', Dhuhr:'Dzuhur', Asr:'Ashar', Maghrib:'Maghrib', Isha:'Isya' };
        const ORDER = ['Fajr','Sunrise','Dhuhr','Asr','Maghrib','Isha'];

        async function loadByCity(city) {
          setLoading();
          try {
            const today = new Date();
            const url = 'https://api.aladhan.com/v1/timingsByCity/' +
                        (today.getDate()) + '-' + (today.getMonth()+1) + '-' + today.getFullYear() +
                        '?city=' + encodeURIComponent(city) + '&country=Indonesia&method=20';
            const j = await (await fetch(url)).json();
            if (!j.data) throw new Error('No data');
            render(j.data, city);
          } catch (e) { showError(); }
        }

        async function loadByCoords(lat, lon) {
          setLoading();
          try {
            const today = new Date();
            const url = 'https://api.aladhan.com/v1/timings/' +
                        (today.getDate()) + '-' + (today.getMonth()+1) + '-' + today.getFullYear() +
                        '?latitude=' + lat + '&longitude=' + lon + '&method=20';
            const j = await (await fetch(url)).json();
            if (!j.data) throw new Error('No data');
            render(j.data, 'Lokasi saat ini');
          } catch (e) { showError(); }
        }

        function render(data, cityLabel) {
          document.getElementById('prayer-status').style.display = 'none';
          const el = document.getElementById('prayer-times');
          el.classList.remove('hidden');
          document.getElementById('city-name').textContent = cityLabel;
          document.getElementById('date-h').textContent = data.date.readable + ' · ' +
            (data.date.hijri ? data.date.hijri.date + ' ' + data.date.hijri.month.en + ' ' + data.date.hijri.year + ' H' : '');
          const list = document.getElementById('times-list');
          list.innerHTML = ORDER.map(k => {
            const t = data.timings[k].slice(0,5);
            return '<li class="px-5 py-3 flex justify-between items-center"><span class="font-medium text-olive-900">' + NAMES[k] + '</span><span class="text-olive-700 tabular-nums font-mono">' + t + '</span></li>';
          }).join('');

          // Next prayer countdown
          const now = new Date();
          let next = null;
          for (const k of ['Fajr','Dhuhr','Asr','Maghrib','Isha']) {
            const [h,m] = data.timings[k].slice(0,5).split(':').map(Number);
            const d = new Date(); d.setHours(h,m,0,0);
            if (d > now) { next = { name: NAMES[k], d }; break; }
          }
          if (!next) {
            const [h,m] = data.timings['Fajr'].slice(0,5).split(':').map(Number);
            const d = new Date(); d.setDate(d.getDate()+1); d.setHours(h,m,0,0);
            next = { name: NAMES['Fajr'] + ' (besok)', d };
          }
          const diff = Math.max(0, next.d - now);
          const hh = Math.floor(diff/3600000), mm = Math.floor((diff%3600000)/60000);
          document.getElementById('next-prayer').innerHTML =
            '<i class="fas fa-hourglass-half text-gold-600 mr-1"></i> Sholat berikutnya: <strong>' + next.name + '</strong> dalam ' + hh + 'j ' + mm + 'm';
        }

        function setLoading() {
          document.getElementById('prayer-status').style.display = '';
          document.getElementById('prayer-times').classList.add('hidden');
        }
        function showError() {
          document.getElementById('prayer-status').innerHTML =
            '<p class="text-red-700"><i class="fas fa-exclamation-triangle mr-1"></i> Gagal memuat jadwal. Coba kota lain atau periksa koneksi.</p>';
        }

        document.getElementById('city-load').addEventListener('click', () => {
          const c = document.getElementById('city-input').value.trim() || 'Jakarta';
          localStorage.setItem('nu.city', c);
          loadByCity(c);
        });
        document.getElementById('geo-load').addEventListener('click', () => {
          if (!navigator.geolocation) return alert('Geolocation tidak didukung browser ini.');
          navigator.geolocation.getCurrentPosition(
            p => loadByCoords(p.coords.latitude.toFixed(4), p.coords.longitude.toFixed(4)),
            () => alert('Tidak bisa mendapatkan lokasi.')
          );
        });

        // Init
        const saved = localStorage.getItem('nu.city') || 'Jakarta';
        document.getElementById('city-input').value = saved;
        loadByCity(saved);
      `}} />
    </section>,
    { title: 'Jadwal Sholat' }
  )
})

/* ──────────────────────────────────────────────────────────
 * DONASI / WAQF
 * ────────────────────────────────────────────────────────── */
app.get('/donasi', (c) => {
  return c.render(
    <section class="max-w-3xl mx-auto px-4 py-10">
      <header class="mb-6">
        <h1 class="text-3xl font-bold text-olive-900 mb-2">
          <i class="fas fa-hand-holding-heart text-gold-500 mr-2"></i> Donasi &amp; Waqf
        </h1>
        <p class="text-olive-700">
          Infaq, sedekah, dan waqf digital. Settlement via <strong>Oasis BI Pro</strong> sebagai
          Merchant-of-Record terverifikasi (Duitku live, Xendit). 100% halal — tanpa potongan
          tersembunyi.
        </p>
      </header>

      <article class="bg-white border border-cream-200 rounded-xl p-6 mb-6">
        <h2 class="font-semibold text-olive-900 mb-4">Buat Donasi Baru</h2>
        <form id="donate-form" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-olive-700 mb-1">Jenis</label>
            <select name="intent_type" class="w-full px-3 py-2 border border-cream-300 rounded-lg bg-white">
              <option value="infaq">Infaq</option>
              <option value="sedekah">Sedekah</option>
              <option value="waqf">Waqf</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-olive-700 mb-1">Nominal (Rp)</label>
            <div class="flex flex-wrap gap-2 mb-2">
              {[20000, 50000, 100000, 250000, 500000].map(n => (
                <button type="button" data-amount={n} class="quick-amount px-3 py-1.5 border border-cream-300 rounded-lg text-sm hover:bg-olive-50">
                  Rp {n.toLocaleString('id-ID')}
                </button>
              ))}
            </div>
            <input type="number" name="amount_idr" min="10000" step="1000" required class="w-full px-3 py-2 border border-cream-300 rounded-lg" placeholder="Minimal Rp 10.000" />
          </div>
          <div>
            <label class="block text-sm font-medium text-olive-700 mb-1">Nama (opsional)</label>
            <input type="text" name="donor_name" class="w-full px-3 py-2 border border-cream-300 rounded-lg" placeholder="Hamba Allah (kosongkan untuk anonim)" />
          </div>
          <div>
            <label class="block text-sm font-medium text-olive-700 mb-1">Pesan/Niat (opsional)</label>
            <textarea name="donor_message" rows={2} class="w-full px-3 py-2 border border-cream-300 rounded-lg" placeholder="Bismillah, semoga berkah..."></textarea>
          </div>
          <div>
            <label class="block text-sm font-medium text-olive-700 mb-1">Metode Pembayaran</label>
            <select name="psp" class="w-full px-3 py-2 border border-cream-300 rounded-lg bg-white">
              <option value="xendit">Xendit — VA, e-wallet, QRIS (primary)</option>
              <option value="duitku">Duitku — VA bank Indonesia (fallback)</option>
            </select>
            <p class="text-xs text-olive-600 mt-1">
              Disclosed: Pembayaran diproses oleh <strong>Oasis BI Pro</strong> sebagai
              Merchant-of-Record. Settlement dana ke rekening operator OBP, lalu dialokasikan ke
              program Nurani.OS.
            </p>
          </div>
          <button type="submit" class="w-full bg-gold-500 hover:bg-gold-600 text-olive-900 px-4 py-3 rounded-lg font-semibold transition">
            <i class="fas fa-shield-halved mr-1"></i> Lanjutkan ke Checkout OBP
          </button>
        </form>
      </article>

      <article id="result" class="hidden bg-olive-50 border border-olive-300 rounded-xl p-6 mb-6"></article>

      <article class="bg-cream-100 border border-cream-200 rounded-xl p-5 text-sm text-olive-700">
        <h3 class="font-semibold text-olive-900 mb-2">Kebijakan Halal &amp; Transparansi</h3>
        <ul class="list-disc list-inside space-y-1">
          <li>Tidak ada riba, gharar, maysir.</li>
          <li>0% potongan layanan dari donasi (biaya PG ditanggung operator dari pool ekosistem).</li>
          <li>Laporan keuangan publish triwulan di <code>/legal/laporan</code>.</li>
          <li>Settlement legal entity: <strong>Oasis BI Pro</strong> · PSE Kominfo umbrella.</li>
        </ul>
      </article>

      <script dangerouslySetInnerHTML={{ __html: `
        const amountInput = document.querySelector('input[name="amount_idr"]');
        document.querySelectorAll('.quick-amount').forEach(b => {
          b.addEventListener('click', () => { amountInput.value = b.dataset.amount; });
        });

        document.getElementById('donate-form').addEventListener('submit', async (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          const body = Object.fromEntries(fd.entries());
          body.amount_idr = parseInt(body.amount_idr, 10);
          if (!body.donor_name) body.donor_name = 'Hamba Allah';

          const r = await fetch('/api/donasi', {
            method:'POST',
            headers:{'Content-Type':'application/json'},
            body: JSON.stringify(body)
          });
          const j = await r.json();
          const res = document.getElementById('result');
          res.classList.remove('hidden');
          if (j.ok) {
            res.innerHTML = \`
              <h3 class="font-semibold text-olive-900 mb-2"><i class="fas fa-check-circle text-olive-700 mr-1"></i> Intent donasi dibuat</h3>
              <p class="text-sm text-olive-700">Ref: <code class="bg-white px-2 py-0.5 rounded border border-cream-300">\${j.ref_code}</code></p>
              <p class="text-sm text-olive-700 mt-1">Jenis: <strong>\${j.intent_type}</strong> · Rp \${j.amount_idr.toLocaleString('id-ID')} · PSP: \${j.psp}</p>
              <p class="text-sm text-olive-700 mt-2">Lanjutkan pembayaran di Checkout OBP:</p>
              <a href="\${j.checkout_url}" target="_blank" rel="noopener" class="inline-block mt-2 bg-olive-700 text-cream-50 px-4 py-2 rounded-lg text-sm">
                <i class="fas fa-external-link-alt mr-1"></i> Buka pay.oasis-bi-pro.web.id/nu/\${j.ref_code}
              </a>
              <p class="text-xs text-olive-600 mt-3 italic">Catatan demo: checkout URL adalah placeholder OBP. Integrasi Xendit/Duitku live akan menggantikan stub ini di production setelah PSE umbrella terdaftar.</p>
            \`;
          } else {
            res.innerHTML = '<p class="text-red-700">'+ (j.error || 'Gagal membuat intent.') +'</p>';
          }
          res.scrollIntoView({behavior:'smooth'});
        });
      `}} />
    </section>,
    { title: 'Donasi / Waqf' }
  )
})

/* ──────────────────────────────────────────────────────────
 * TENTANG
 * ────────────────────────────────────────────────────────── */
app.get('/tentang', (c) => {
  return c.render(
    <section class="max-w-3xl mx-auto px-4 py-10 prose-olive">
      <h1 class="text-3xl font-bold text-olive-900 mb-4">Tentang Nurani.OS</h1>
      <p class="text-olive-700 mb-4">
        <strong>Nurani.OS</strong> adalah sub-brand publik P3 dari ekosistem <strong>SparkMind</strong>,
        difokuskan pada layanan spiritual digital untuk Muslim Indonesia. Posisi brand:
        <em> "Tadarus-first, halal-by-default, no-tracking."</em>
      </p>

      <h2 class="text-xl font-semibold text-olive-900 mt-6 mb-2">Doctrine</h2>
      <ul class="list-disc list-inside text-olive-700 space-y-1">
        <li>Tadarus dan jadwal sholat <strong>tanpa tracking</strong> — progress disimpan anonim di perangkat.</li>
        <li><strong>Halal-by-default</strong>: tidak ada iklan, tidak ada riba, tidak ada gharar.</li>
        <li><strong>NU + Muhammadiyah dual-acceptance</strong> — mushaf &amp; hisab netral, Kemenag RI sebagai default.</li>
        <li><strong>Public-Safe Doctrine</strong> — tidak mengekspos PII donatur tanpa consent.</li>
      </ul>

      <h2 class="text-xl font-semibold text-olive-900 mt-6 mb-2">4-Layer Brand Architecture</h2>
      <div class="bg-white border border-cream-200 rounded-xl p-5 text-sm">
        <table class="w-full text-left">
          <thead class="text-olive-600">
            <tr><th class="py-1">Layer</th><th>Entity</th><th>Concern</th></tr>
          </thead>
          <tbody class="text-olive-800">
            <tr class="border-t border-cream-100"><td class="py-1.5">1 · Brand</td><td><strong>Nurani.OS</strong> (publik)</td><td>UX, story, devotional</td></tr>
            <tr class="border-t border-cream-100"><td class="py-1.5">2 · Merchant</td><td><strong>Oasis BI Pro</strong> (MoR)</td><td>Settlement, dispute, PSP, tax</td></tr>
            <tr class="border-t border-cream-100"><td class="py-1.5">3 · Domain</td><td><code>nurani.os.sparkmind.web.id</code></td><td>Frontend; checkout di <code>pay.oasis-bi-pro.web.id/nu</code></td></tr>
            <tr class="border-t border-cream-100"><td class="py-1.5">4 · Compliance</td><td>PSE Kominfo umbrella (OBP)</td><td>BI PBI 10/2025, UU PDP, Komdigi</td></tr>
          </tbody>
        </table>
      </div>

      <h2 class="text-xl font-semibold text-olive-900 mt-6 mb-2">Tech Stack</h2>
      <ul class="list-disc list-inside text-olive-700 space-y-1">
        <li>100% Cloudflare-native: Pages + Workers + D1</li>
        <li>Hono framework (TypeScript) — edge-first</li>
        <li>Tailwind via CDN — zero build for styles</li>
        <li>Quran data: EQuran.id (Kemenag) + alquran.cloud fallback</li>
        <li>Jadwal sholat: Aladhan API (method 20 = Kemenag RI)</li>
      </ul>

      <h2 class="text-xl font-semibold text-olive-900 mt-6 mb-2">Status</h2>
      <p class="text-olive-700">
        Versi: <strong>v1.0 (P3 launch)</strong> · Doctrine alignment: MASTER-ARCHITECT-PROMPT v7.0 ·
        Bundle: SPARKMIND-OBP-HYBRID v1.0.
      </p>
    </section>,
    { title: 'Tentang' }
  )
})

/* ──────────────────────────────────────────────────────────
 * LEGAL PAGES
 * ────────────────────────────────────────────────────────── */
app.get('/legal/:slug', (c) => {
  const slug = c.req.param('slug')
  const pages: Record<string, { title: string; body: any }> = {
    privacy: {
      title: 'Privacy',
      body: (
        <>
          <p>Nurani.OS menerapkan doctrine <strong>no-tracking</strong>. Yang kami simpan:</p>
          <ul class="list-disc list-inside space-y-1">
            <li>Progress tadarus anonim (UUID dihasilkan di perangkatmu, tanpa akun, tanpa email).</li>
            <li>Intent donasi (nama opsional, pesan opsional, nominal, PSP) — settlement via Oasis BI Pro.</li>
            <li>Kota untuk jadwal sholat — diproses di browser-mu; tidak dikirim ke server.</li>
          </ul>
          <p class="mt-3">Tidak ada cookie pihak ketiga. Tidak ada analytics/ads. Tidak ada profiling.</p>
        </>
      )
    },
    terms: {
      title: 'Syarat &amp; Ketentuan',
      body: (
        <>
          <p><em>"Layanan ini disediakan sebagai bagian dari ekosistem SparkMind, yang dimiliki dan dikembangkan oleh Reza Estes/Haidar. Operator pembayaran resmi adalah Oasis BI Pro, yang merupakan Merchant-of-Record yang terverifikasi pada Duitku dan Xendit. Seluruh proses penagihan, settlement dana, dan kewajiban kepada Penyedia Jasa Pembayaran dijalankan oleh Oasis BI Pro. Pengguna yang melakukan pembayaran setuju untuk diproses pembayarannya melalui Oasis BI Pro selama berhubungan dengan produk SparkMind dan turunannya (BarberKas, KuratorKas, PaceLokal, Nurani.OS)."</em></p>
        </>
      )
    },
    halal: {
      title: 'Halal Compliance',
      body: (
        <>
          <p>Nurani.OS dirancang halal-by-default:</p>
          <ul class="list-disc list-inside space-y-1">
            <li>Tidak ada produk berbasis riba, gharar, atau maysir.</li>
            <li>Donasi/waqf disalurkan transparan; laporan triwulan dipublikasikan.</li>
            <li>PSP (Xendit/Duitku) memproses transaksi rupiah konvensional sesuai regulasi BI &amp; UU.</li>
            <li>Niat &amp; ikrar waqf bersifat ta\u02BClim (edukasi), bukan akad syar\u02BCi yang mengikat tanpa wali waqf resmi.</li>
          </ul>
        </>
      )
    },
    laporan: {
      title: 'Laporan Keuangan',
      body: (
        <p>Laporan triwulan akan dipublikasikan di sini setelah satu siklus settlement OBP selesai. Status: <strong>menunggu D60</strong>.</p>
      )
    }
  }
  const p = pages[slug]
  if (!p) return c.notFound()
  return c.render(
    <section class="max-w-3xl mx-auto px-4 py-10">
      <h1 class="text-3xl font-bold text-olive-900 mb-4">{p.title}</h1>
      <div class="text-olive-800 space-y-3 leading-relaxed">{p.body}</div>
      <p class="text-xs text-olive-500 mt-8">Doctrine ref: BRAND-ARCH-4LAYER v1.0 · COMPLIANCE-RISK-MATRIX v1.0</p>
    </section>,
    { title: p.title.replace(/&amp;/g,'&') }
  )
})

/* ──────────────────────────────────────────────────────────
 * API · Tadarus progress
 * ────────────────────────────────────────────────────────── */
app.post('/api/tadarus/progress', async (c) => {
  try {
    const { anon_id, surah_number, ayah_number, juz } = await c.req.json<{
      anon_id: string; surah_number: number; ayah_number: number; juz?: number
    }>()
    if (!anon_id || !surah_number || !ayah_number) {
      return c.json({ ok: false, error: 'Missing fields' }, 400)
    }
    if (c.env?.DB) {
      await c.env.DB.prepare(
        `INSERT INTO tadarus_progress (anon_id, surah_number, ayah_number, juz)
         VALUES (?, ?, ?, ?)
         ON CONFLICT(anon_id, surah_number) DO UPDATE SET
           ayah_number = excluded.ayah_number,
           juz = excluded.juz,
           updated_at = CURRENT_TIMESTAMP`
      ).bind(anon_id, surah_number, ayah_number, juz ?? null).run()
    }
    return c.json({ ok: true })
  } catch (e: any) {
    return c.json({ ok: false, error: e?.message || 'error' }, 500)
  }
})

app.get('/api/tadarus/progress/:anon', async (c) => {
  const anon = c.req.param('anon')
  if (!c.env?.DB) return c.json({ ok: true, items: [] })
  const r = await c.env.DB.prepare(
    `SELECT surah_number, ayah_number, juz, updated_at FROM tadarus_progress WHERE anon_id = ? ORDER BY updated_at DESC`
  ).bind(anon).all()
  return c.json({ ok: true, items: r.results || [] })
})

/* ──────────────────────────────────────────────────────────
 * API · Donasi intent (OBP stub)
 * ────────────────────────────────────────────────────────── */
function makeRef(prefix = 'NU') {
  const d = new Date()
  const ymd = d.getFullYear().toString() + String(d.getMonth()+1).padStart(2,'0') + String(d.getDate()).padStart(2,'0')
  const rand = Math.random().toString(36).slice(2,8).toUpperCase()
  return `${prefix}-${ymd}-${rand}`
}

app.post('/api/donasi', async (c) => {
  try {
    const body = await c.req.json<{
      intent_type: string; amount_idr: number; donor_name?: string;
      donor_message?: string; psp?: string
    }>()
    if (!body.intent_type || !body.amount_idr) {
      return c.json({ ok: false, error: 'Missing fields' }, 400)
    }
    if (body.amount_idr < 10000) {
      return c.json({ ok: false, error: 'Minimal Rp 10.000' }, 400)
    }
    const validTypes = ['infaq', 'sedekah', 'waqf']
    if (!validTypes.includes(body.intent_type)) {
      return c.json({ ok: false, error: 'Jenis donasi tidak valid' }, 400)
    }
    const psp = body.psp === 'duitku' ? 'duitku' : 'xendit'
    const ref = makeRef('NU')
    const checkout = `https://pay.oasis-bi-pro.web.id/nu/${ref}`

    if (c.env?.DB) {
      await c.env.DB.prepare(
        `INSERT INTO donation_intents
           (ref_code, intent_type, amount_idr, donor_name, donor_message, psp, status, checkout_url)
         VALUES (?, ?, ?, ?, ?, ?, 'pending', ?)`
      ).bind(
        ref, body.intent_type, body.amount_idr,
        body.donor_name || 'Hamba Allah',
        body.donor_message || null,
        psp, checkout
      ).run()
    }

    return c.json({
      ok: true,
      ref_code: ref,
      intent_type: body.intent_type,
      amount_idr: body.amount_idr,
      psp,
      mor_entity: 'Oasis BI Pro',
      checkout_url: checkout,
      status: 'pending'
    })
  } catch (e: any) {
    return c.json({ ok: false, error: e?.message || 'error' }, 500)
  }
})

app.get('/api/donasi/:ref', async (c) => {
  const ref = c.req.param('ref')
  if (!c.env?.DB) return c.json({ ok: false, error: 'DB unavailable' }, 503)
  const r = await c.env.DB.prepare(
    `SELECT * FROM donation_intents WHERE ref_code = ?`
  ).bind(ref).first()
  if (!r) return c.json({ ok: false, error: 'Not found' }, 404)
  return c.json({ ok: true, intent: r })
})

/* ──────────────────────────────────────────────────────────
 * API · Health & meta
 * ────────────────────────────────────────────────────────── */
app.get('/api/health', (c) => c.json({
  ok: true,
  brand: 'Nurani.OS',
  mother_brand: 'SparkMind',
  mor: 'Oasis BI Pro',
  doctrine: 'MASTER-ARCHITECT-PROMPT v7.0',
  bundle: 'SPARKMIND-OBP-HYBRID v1.0',
  ts: new Date().toISOString()
}))

app.get('/api/surahs', (c) => c.json({ ok: true, count: SURAHS.length, items: SURAHS }))

/* ──────────────────────────────────────────────────────────
 * 404
 * ────────────────────────────────────────────────────────── */
app.notFound((c) => {
  c.status(404)
  return c.render(
    <section class="max-w-xl mx-auto px-4 py-20 text-center">
      <p class="text-6xl text-gold-500 mb-4"><i class="fas fa-search-minus"></i></p>
      <h1 class="text-2xl font-bold text-olive-900 mb-2">Halaman tidak ditemukan</h1>
      <p class="text-olive-700 mb-6">Mungkin sudah dipindah, atau memang belum ada.</p>
      <a href="/" class="bg-olive-700 text-cream-50 px-5 py-2.5 rounded-lg">← Beranda</a>
    </section>,
    { title: '404' }
  )
})

export default app
