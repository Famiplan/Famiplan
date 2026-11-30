# Famiplan — Web Package Siap Deploy

Paket ini sudah siap langsung diunggah ke hosting gratis (**Netlify Drop**, **GitHub Pages**, **Vercel**, atau **Cloudflare Pages**) dan sudah mendukung mode aplikasi HP (**PWA / Add to Home Screen**).

## Isi Paket
1. `index.html` — Aplikasi utama Famiplan (Dashboard, 30 Hari, Mingguan, Master Menu, Component Database).
2. `manifest.json` — Konfigurasi PWA agar bisa diinstal di layar utama HP Android & iOS.
3. `icon.svg` — Ikon aplikasi Famiplan.
4. `sw.js` — Service Worker untuk caching ringan saat online/offline.
5. `supabase_setup.sql` — Skrip SQL siap pakai jika nanti ingin menghubungkan penyimpanan ke Supabase.

## Cara Deploy Cepat (Gratis)
1. Ekstrak file ZIP ini ke dalam satu folder.
2. Buka **app.netlify.com/drop** (atau upload ke **GitHub Pages**).
3. Drag & drop folder hasil ekstrak tadi ke halaman tersebut.
4. Selesai! Link HTTPS aplikasi langsung aktif dan bisa dibuka dari HP maupun laptop.
