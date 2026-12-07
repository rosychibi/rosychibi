# Pegangan untuk Claude Code

Pemilik web ini Rosy, artist (brand Rosy Chibi, akun Fiverr rocket_bucket), bukan programmer. Jelaskan setiap langkah dengan bahasa sehari-hari dan tanya dulu kalau ada pilihan. Baca `BLUEPRINT.md` dan file ini di awal setiap sesi.

## Dua fase
- Fase 1, web pembeli: yang sekarang dibangun, di `site/`.
- Fase 2, dashboard penjual (BLUEPRINT bagian 12): JANGAN dibangun sebelum tahap 1 sampai 10 selesai. Acuannya `dashboard-penjual.html` (data di dalamnya rekaan). Sebelum mulai, jelaskan dulu pilihan login, database, biaya, keamanan, cadangan, dan siapa yang merawat.

## Konteks brand
- Positioning: Cute chibi emotes and anime art for VTubers, streamers and gamers, ready for Twitch, Discord, YouTube and Kick.
- Bahasa publik: Inggris. Teks web ditulis sebagai Rosy (orang pertama, "I").
- Acuan tampilan: `desain-kasar.html` (disetujui pemilik). Jangan disederhanakan jadi template umum.
- Warna: pink #F7B8D2, hot pink #F0559A, hot pink gelap #C23A78, biru pastel #BFDDF7, lavender #D9C8F2, krem #FFF7FA (latar bertitik), plum #5A3E55 (teks), kuning bintang #FFD23F. Mode gelap: latar #2A1F2F, kartu #3A2B42, teks #FBEAF3. Semua di variabel `:root` di `site/rosy.css`.
- Huruf: judul hero Matcha Style (`site/huruf/matcha-style.woff`), judul bagian Lilita One, isi Baloo 2 (Google Fonts).
- Teks TOS di web harus sama persis dengan `bahan/tos.md`.

## Teknologi dan susunan folder
- HTML, CSS, dan JavaScript biasa di `site/`, tanpa alat build. Hosting Cloudflare Workers (aset statis + fungsi), nama Worker `rosychibi`, pengaturan di `wrangler.jsonc`, folder tayang `site`. Alamat tayang: `https://rosychibi.psychevector.workers.dev` (dipakai di canonical, og, sitemap, robots, JSON-LD). Kalau nanti pakai domain sendiri, ganti semuanya.
- Halaman: `index.html`, `chibi-emote-portfolio.html`, `emote-commissions.html`, `commission-faq.html`, `commission-terms.html`, `about-rosy.html`, `order-emotes.html`, `404.html`. Link antarhalaman tanpa `.html`. Aset memakai alamat yang diawali `/`.
- Bagian bersama (pita Christmas, header, Chat Me, footer): sumbernya `alat/bagian-bersama.html`. Setelah mengubahnya, jalankan `python3 -I alat/samakan-menu.py`. Jangan memuat menu lewat JavaScript.
- Skrip: `site/mode.js` (pasang mode gelap sebelum halaman digambar) dan `site/rosy.js` (semua fitur). CSP di `site/_headers` melarang skrip dan gaya inline, jadi semua gaya di `rosy.css` dan tidak boleh ada atribut `style=`. Kalau menambah layanan luar (form, analitik), tambahkan domainnya di CSP.
- Gambar: karya asli di `bahan/` (tidak masuk git). `python3 -I alat/olah-gambar.py` membuat WebP tanpa metadata: `site/karya/portfolio/` (slider 16:9 dan kartu harga, daftar PORTFOLIO, sumber `bahan/portfolio-final/`), `site/karya/rosy-chibi-smile*.webp` (hero, avatar), `site/karya/emote/` (emote satuan untuk contoh chat).
- Mengganti isi slider: ubah daftar PORTFOLIO di `alat/olah-gambar.py`, jalankan skripnya, lalu ubah `<figure class="pfslide">` di `chibi-emote-portfolio.html` (alt, angka "1 / 4") dan `sitemap.xml`.
- Status komisi Open/Closed: teks `<span class="open">` di `alat/bagian-bersama.html` (tambah class `closed` untuk Closed) dan label "Commissions open" di hero `index.html`.
- Pita Christmas: blok `<div class="xmas">` di `alat/bagian-bersama.html`. Tanggal promo berakhir belum ada; hapus bloknya dari bagian bersama saat promo selesai.
- Form order punya lampiran referensi (`#ref-files`, maks 5 gambar, 5 MB per file, total 25 MB); file dikirim sebagai `reference_files`. Layanan penerima harus bisa menerima file.
- Form order dikirim ke `/api/order`, ditangani `site/_worker.js` (`main` di `wrangler.jsonc`, `run_worker_first` hanya /api/*; `_routes.json` cadangan bila suatu saat pakai Pages). Binding KV `ORDERS` -> `rosychibi-orders` sudah tertulis di `wrangler.jsonc`. Variabel `ORDER_EMAIL` dan rahasia `RESEND_API_KEY` dan/atau `DISCORD_WEBHOOK_URL` diisi di Worker → Settings → Variables and Secrets (diisi pemilik, jangan pernah ditulis di file). Daftar paket dan harga di `_worker.js` (PACKAGES) harus sama dengan `order-emotes.html`.
- Uji lokal: `wrangler dev` dari folder proyek (port bebas) (wrangler di scratchpad, bukan dependensi proyek).
- Repo GitHub: `rosychibi/rosychibi` (remote `origin`, branch `main`). Push hanya setelah pemilik setuju di tahap itu. Folder `bahan/` tidak masuk git, file aslinya di Drive.
- Tayang: Worker `rosychibi` → Settings → Builds → Connect ke `rosychibi/rosychibi` branch `main`, deploy command `npx wrangler deploy`, jadi setiap push tayang otomatis. `site/.assetsignore` menyembunyikan `_worker.js` dan `_routes.json` dari publik. Cadangan tanpa GitHub: buat `rosy-chibi-site.zip` dari isi `site/` untuk diunggah pemilik di dashboard.
- Folder kerja Claude: `/home/user/rosy-chibi` (punya `bahan/`). Salinan `/home/user/rosychibi` hanya clone sesi; tarik (pull) setelah push.
- Setiap selesai mengubah halaman: jalankan `python3 -I <folder skill bangun-website-code>/references/cek-seo.py site` sampai LOLOS.
- Semua gerak (efek scroll, sparkle, salju, goyang) harus mati untuk pengaturan kurangi gerak, dan sparkle hanya untuk mouse.

## Aturan kerja
- Satu tahap sekali jalan. Tunjukkan pratinjau, tunggu artist setuju, baru lanjut.
- Jangan mengarang fakta, harga, klaim, atau testimoni. Bahan yang belum ada ditandai "belum ada".
- Jangan menyimpan password, token, atau kunci API di file mana pun. Kunci rahasia hanya di pengaturan Cloudflare atau `.env` (masuk `.gitignore`).
- Jangan push ke GitHub atau mengubah hosting tanpa persetujuan artist di tahap itu.
- Link web ini tidak dipasang di profil, gig, atau chat Fiverr.
- Setiap selesai mengubah kode, perbarui `README.md`, `CLAUDE.md`, dan `BLUEPRINT.md` lalu commit. Sebelum sesi ditutup, atau saat pengguna bilang selesai, catat semua keputusan dan perubahan hari ini ke tiga file itu lalu commit, walaupun belum ada kode yang berubah. Kalau git belum terpasang di laptop, lewati git dan catat di README.md, jangan berhenti karena itu.
