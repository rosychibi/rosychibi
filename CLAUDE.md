# Pegangan untuk Claude Code

Pemilik web ini Rosy, artist (brand Rosy Chibi, akun Fiverr rocket_bucket / Psyche Vector), bukan programmer. Jelaskan setiap langkah dengan bahasa sehari-hari dan tanya dulu kalau ada pilihan. Baca `BLUEPRINT.md` dan file ini di awal setiap sesi.

## Konteks brand
- Positioning: Cute chibi emotes and anime art for VTubers, streamers and gamers, ready to use on Twitch, Discord, YouTube and Kick.
- Bahasa publik web: Inggris. Teks web ditulis sebagai Rosy (orang pertama, "I").
- Warna per peran (dipilih pemilik 26 Nov 2026): latar utama #FFE5EE, navbar #FFF4F7, hero #E6D8F1 (juga bagian selang-seling), tombol utama #B394B5 dengan teks #3E2733, tombol kedua #F3C2D8, kartu #FFFFFF, footer #D9C7ED, teks judul dan isi #5C3E4E, elemen hiasan #C7B4CD (lengkungan hero, bulatan langkah, garis menu aktif). Turunan: teks aksen/harga/link #7d4a68, teks pudar #7a5a6c, garis kartu #efd3e0, bayangan tombol #8f7091 dan #d9a2bd. Teks tombol utama tidak memakai #5C3E4E (kontras 3,5) atau putih (2,7).
- Huruf: judul Fredoka 700, isi Nunito 400/600/800 (Google Fonts).
- Arah desain: A "Candy Sticker" dari `desain-kasar.html`, dengan tata letak UI mengikuti referensi pemilik (26 Nov 2026): banner slider bulat, menu tengah bergaris bawah, deretan blok kartu putih berbayang lembut tanpa garis tepi, kartu karya bergaya poster. Jangan disederhanakan jadi template umum. Slider tidak boleh dibuat bergeser otomatis (pemilik minta "mudah dipakai").
- Slide hero: tiap slide adalah `.slide` di `index.html`. Hanya slide pertama yang memakai `<h1>`, sisanya `<h2>`. Gambar banner tiap slide adalah karya berlatar layout (`karya/banner-*.webp`) yang dibuat di `alat/olah-gambar.py` bagian BANNERS (atur potongan lewat kotak crop di sana, posisi lewat `.slide-photo.<nama>` di CSS).

## Teknologi dan susunan folder
- HTML dan CSS biasa di `site/`, tanpa alat build. Hosting Cloudflare Pages, folder tayang `site`.
- Menu atas dan footer: sumbernya `alat/bagian-bersama.html`. Setelah mengubahnya, jalankan `python3 -I alat/samakan-menu.py`. Jangan memuat menu lewat JavaScript.
- Gambar: karya asli di `bahan/` (tidak ikut git), diolah dengan `python3 -I alat/olah-gambar.py` ke `site/karya/` (WebP, tanpa metadata).
- Link antarhalaman tanpa `.html`. Aset memakai alamat relatif (`rosy.css`, `karya/...`), kecuali `404.html` yang memakai alamat absolut.
- Alamat sementara di canonical, og:url, sitemap, dan robots: `https://rosychibi.pages.dev`. Kalau nama proyek di Cloudflare berbeda, atau domain sendiri sudah aktif, ganti di semua halaman, `sitemap.xml`, dan `robots.txt`.
- CSP di `site/_headers` melarang skrip inline dan style inline. Semua skrip di `stiker.js`, semua gaya di `rosy.css`. Kalau menambah layanan luar (form, analitik), tambahkan domainnya di CSP.
- Gambar display toko dan portofolio: `site/karya/display/<nama>.webp` (persegi 1400px) dan `-kecil.webp` (640px), sumber di `bahan/display/`, daftar dan nama di `alat/olah-gambar.py` bagian DISPLAY.
- Kursor: `site/karya/kursor-pita.png` (32x32, titik klik di pojok kiri atas), digambar ulang dengan `python3 -I alat/kursor.py`. Efek kilau ada di `stiker.js` dan harus tetap mati untuk HP dan pengaturan kurangi gerak.
- Setiap selesai mengubah halaman: jalankan `python3 -I <folder skill>/references/cek-seo.py site` sampai LOLOS.

## Aturan kerja
- Satu tahap sekali jalan. Tunjukkan pratinjau, tunggu artist setuju, baru lanjut.
- Jangan mengarang fakta, harga, klaim, atau testimoni. Bahan yang belum ada ditandai "belum ada".
- Jangan menyimpan password, token, atau kunci API di file mana pun. Kunci rahasia hanya di pengaturan Cloudflare atau `.env` (masuk `.gitignore`).
- Jangan push ke GitHub atau mengubah hosting tanpa persetujuan artist di tahap itu.
- Link web ini tidak dipasang di profil, gig, atau chat Fiverr.
- Setiap selesai mengubah kode, perbarui `README.md`, `CLAUDE.md`, dan `BLUEPRINT.md` lalu commit. Sebelum sesi ditutup, atau saat pengguna bilang selesai, catat semua keputusan dan perubahan hari ini ke tiga file itu lalu commit, walaupun belum ada kode yang berubah. Kalau git belum terpasang di laptop, lewati git dan catat di README.md, jangan berhenti karena itu.
