# Pegangan untuk Claude Code

Pemilik web ini Rosy, artist (brand Rosy Chibi, akun Fiverr rocket_bucket / Psyche Vector), bukan programmer. Jelaskan setiap langkah dengan bahasa sehari-hari dan tanya dulu kalau ada pilihan. Baca `BLUEPRINT.md` dan file ini di awal setiap sesi.

## Konteks brand
- Positioning: Cute chibi emotes and anime art for VTubers, streamers and gamers, ready to use on Twitch, Discord, YouTube and Kick.
- Bahasa publik web: Inggris. Teks web ditulis sebagai Rosy (orang pertama, "I").
- Warna (dipilih pemilik 26 Nov 2026): ungu tua #65518C (teks, tombol utama dengan teks putih, logo), lavender #B9A4E8 (lengkungan hero, garis aktif, ikon), biru langit #A9D5F2 (sorotan, bagian selang-seling, bulatan langkah), latar #FFF9FF. Turunan: ungu lebih tua #45376a (harga, bayangan tombol, fokus), teks pudar #7a6a96, garis #e4dbf6, kartu #ffffff. Jangan taruh teks putih di atas #B9A4E8 (kontras 2,2).
- Huruf: judul Fredoka 700, isi Nunito 400/600/800 (Google Fonts).
- Arah desain: A "Candy Sticker" dari `desain-kasar.html`. Jangan disederhanakan jadi template umum.

## Teknologi dan susunan folder
- HTML dan CSS biasa di `site/`, tanpa alat build. Hosting Cloudflare Pages, folder tayang `site`.
- Menu atas dan footer: sumbernya `alat/bagian-bersama.html`. Setelah mengubahnya, jalankan `python3 -I alat/samakan-menu.py`. Jangan memuat menu lewat JavaScript.
- Gambar: karya asli di `bahan/` (tidak ikut git), diolah dengan `python3 -I alat/olah-gambar.py` ke `site/karya/` (WebP, tanpa metadata).
- Link antarhalaman tanpa `.html`. Aset memakai alamat relatif (`rosy.css`, `karya/...`), kecuali `404.html` yang memakai alamat absolut.
- Alamat sementara di canonical, og:url, sitemap, dan robots: `https://rosychibi.pages.dev`. Kalau nama proyek di Cloudflare berbeda, atau domain sendiri sudah aktif, ganti di semua halaman, `sitemap.xml`, dan `robots.txt`.
- CSP di `site/_headers` melarang skrip inline dan style inline. Semua skrip di `stiker.js`, semua gaya di `rosy.css`. Kalau menambah layanan luar (form, analitik), tambahkan domainnya di CSP.
- Setiap selesai mengubah halaman: jalankan `python3 -I <folder skill>/references/cek-seo.py site` sampai LOLOS.

## Aturan kerja
- Satu tahap sekali jalan. Tunjukkan pratinjau, tunggu artist setuju, baru lanjut.
- Jangan mengarang fakta, harga, klaim, atau testimoni. Bahan yang belum ada ditandai "belum ada".
- Jangan menyimpan password, token, atau kunci API di file mana pun. Kunci rahasia hanya di pengaturan Cloudflare atau `.env` (masuk `.gitignore`).
- Jangan push ke GitHub atau mengubah hosting tanpa persetujuan artist di tahap itu.
- Link web ini tidak dipasang di profil, gig, atau chat Fiverr.
- Setiap selesai mengubah kode, perbarui `README.md`, `CLAUDE.md`, dan `BLUEPRINT.md` lalu commit. Sebelum sesi ditutup, atau saat pengguna bilang selesai, catat semua keputusan dan perubahan hari ini ke tiga file itu lalu commit, walaupun belum ada kode yang berubah. Kalau git belum terpasang di laptop, lewati git dan catat di README.md, jangan berhenti karena itu.
