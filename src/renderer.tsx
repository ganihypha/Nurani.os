import { jsxRenderer } from 'hono/jsx-renderer'

export const renderer = jsxRenderer(({ children, title }) => {
  const pageTitle = title ? `${title} · Nurani.OS` : 'Nurani.OS — Tadarus-first, halal-by-default'
  return (
    <html lang="id">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{pageTitle}</title>
        <meta name="description" content="Nurani.OS — Spiritual OS untuk Muslim Indonesia. Tadarus-first, halal-by-default, no-tracking. Bagian dari ekosistem SparkMind." />
        <meta name="robots" content="index,follow" />
        {/* No third-party analytics — doctrine: no-tracking */}
        <script src="https://cdn.tailwindcss.com"></script>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
        <link href="/static/style.css" rel="stylesheet" />
        <script dangerouslySetInnerHTML={{ __html: `
          tailwind.config = {
            theme: {
              extend: {
                colors: {
                  olive: { 50:'#f5f6ee', 100:'#e7ead0', 200:'#cfd5a1', 300:'#b3bd71', 400:'#9aa64f', 500:'#7d893d', 600:'#606b2f', 700:'#4a5226', 800:'#3a401f', 900:'#262a14' },
                  cream: { 50:'#fdfbf5', 100:'#faf5e6', 200:'#f3ead0', 300:'#e9d9a8', 400:'#dfc580' },
                  gold:  { 400:'#d9b66a', 500:'#c39a3f', 600:'#a07c2b', 700:'#7d5f1f' }
                },
                fontFamily: {
                  sans: ['Inter','ui-sans-serif','system-ui'],
                  arabic: ['Amiri','serif']
                }
              }
            }
          }
        `}} />
      </head>
      <body class="bg-cream-50 text-olive-900 font-sans antialiased min-h-screen flex flex-col">
        <Header />
        <main class="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
})

const Header = () => (
  <header class="bg-olive-800 text-cream-50 sticky top-0 z-40 shadow-md">
    <nav class="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
      <a href="/" class="flex items-center gap-2 font-semibold text-lg">
        <span class="w-9 h-9 rounded-lg bg-gold-500 text-olive-900 flex items-center justify-center">
          <i class="fas fa-mosque"></i>
        </span>
        <span>Nurani<span class="text-gold-400">.OS</span></span>
      </a>
      <ul class="hidden md:flex items-center gap-6 text-sm">
        <li><a href="/tadarus" class="hover:text-gold-400 transition"><i class="fas fa-book-quran mr-1"></i> Tadarus</a></li>
        <li><a href="/sholat" class="hover:text-gold-400 transition"><i class="fas fa-clock mr-1"></i> Jadwal Sholat</a></li>
        <li><a href="/donasi" class="hover:text-gold-400 transition"><i class="fas fa-hand-holding-heart mr-1"></i> Donasi / Waqf</a></li>
        <li><a href="/tentang" class="hover:text-gold-400 transition"><i class="fas fa-info-circle mr-1"></i> Tentang</a></li>
      </ul>
      <button id="mobile-menu-toggle" class="md:hidden text-cream-50" aria-label="Menu">
        <i class="fas fa-bars text-xl"></i>
      </button>
    </nav>
    <ul id="mobile-menu" class="hidden md:hidden bg-olive-700 px-4 py-3 space-y-2 text-sm">
      <li><a href="/tadarus" class="block py-1"><i class="fas fa-book-quran mr-2"></i> Tadarus</a></li>
      <li><a href="/sholat" class="block py-1"><i class="fas fa-clock mr-2"></i> Jadwal Sholat</a></li>
      <li><a href="/donasi" class="block py-1"><i class="fas fa-hand-holding-heart mr-2"></i> Donasi / Waqf</a></li>
      <li><a href="/tentang" class="block py-1"><i class="fas fa-info-circle mr-2"></i> Tentang</a></li>
    </ul>
  </header>
)

const Footer = () => (
  <footer class="bg-olive-900 text-cream-100 mt-16">
    <div class="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-4 gap-8 text-sm">
      <section id="footer-brand">
        <h3 class="font-semibold text-gold-400 mb-3 flex items-center gap-2">
          <i class="fas fa-mosque"></i> Nurani.OS
        </h3>
        <p class="text-cream-200 leading-relaxed">
          Spiritual OS untuk Muslim Indonesia. <br/>
          <em class="text-gold-400">Tadarus-first, halal-by-default, no-tracking.</em>
        </p>
        <p class="mt-3 text-xs text-cream-300">
          NU + Muhammadiyah dual-acceptance.
        </p>
      </section>

      <section id="footer-product">
        <h4 class="font-semibold text-cream-50 mb-3">Produk</h4>
        <ul class="space-y-1 text-cream-200">
          <li><a href="/tadarus" class="hover:text-gold-400">Tadarus Quran</a></li>
          <li><a href="/sholat" class="hover:text-gold-400">Jadwal Sholat</a></li>
          <li><a href="/donasi" class="hover:text-gold-400">Donasi / Waqf</a></li>
        </ul>
      </section>

      <section id="footer-ecosystem">
        <h4 class="font-semibold text-cream-50 mb-3">Ekosistem SparkMind</h4>
        <ul class="space-y-1 text-cream-200">
          <li><span class="text-cream-300">Mother brand:</span> SparkMind</li>
          <li><span class="text-cream-300">Sister apps:</span> BarberKas · KuratorKas · PaceLokal</li>
          <li><span class="text-cream-300">Operator:</span> Oasis BI Pro</li>
        </ul>
      </section>

      {/* 4-Layer Brand Architecture Disclosure (BRAND-ARCH-4LAYER v1.0) */}
      <section id="footer-compliance" class="text-xs">
        <h4 class="font-semibold text-cream-50 mb-3">Compliance &amp; MoR</h4>
        <p class="text-cream-300 leading-relaxed">
          Operator pembayaran resmi adalah <strong class="text-gold-400">Oasis BI Pro</strong> sebagai
          Merchant-of-Record terverifikasi pada <strong>Duitku</strong> (live) dan <strong>Xendit</strong>.
          Settlement dana, kewajiban PSP, dispute, dan kepatuhan PSE Kominfo dijalankan oleh OBP.
        </p>
        <p class="mt-2 text-cream-300">
          PSP utama Nurani.OS: <strong>Xendit</strong> (donation/waqf flow). Fallback: <strong>Duitku</strong>.
        </p>
      </section>
    </div>

    <div class="border-t border-olive-700">
      <div class="max-w-6xl mx-auto px-4 py-4 flex flex-col md:flex-row justify-between text-xs text-cream-300 gap-2">
        <p>© 2026 SparkMind Ecosystem · Reza Estes / Haidar — Sovereign AI Dev</p>
        <p>
          <a href="/legal/privacy" class="hover:text-gold-400">Privacy</a> ·
          <a href="/legal/terms" class="hover:text-gold-400 ml-1">T&amp;C</a> ·
          <a href="/legal/halal" class="hover:text-gold-400 ml-1">Halal Compliance</a>
        </p>
      </div>
    </div>

    <script dangerouslySetInnerHTML={{ __html: `
      document.getElementById('mobile-menu-toggle')?.addEventListener('click', () => {
        document.getElementById('mobile-menu')?.classList.toggle('hidden');
      });
    `}} />
  </footer>
)
