# Blueprint Website Rosy Chibi

Disusun: 26 November 2026
Pemilik: Rosy, brand Rosy Chibi, akun Fiverr rocket_bucket (Psyche Vector)

## 0. Petunjuk untuk Claude Code
Pemilik web ini artist, bukan programmer. Jelaskan setiap langkah dengan bahasa sehari-hari dan tanya dulu kalau ada pilihan.

Saat diminta "Baca BLUEPRINT.md lalu bangun websitenya" (atau "bangun halaman pertamanya"), kerjakan sekaligus tanpa berhenti di tengah:
1. Baca seluruh file ini. Kalau isi file ini ditempel di chat bersama perintah membuat folder, buat folder dan file-nya dulu, lalu kerjakan semuanya di dalam folder itu. Salin isi folder `bahan-web` di folder kerja ke `bahan/` kalau ada. Kalau di dalamnya ada `desain-kasar.html`, pindahkan ke folder utama proyek (di luar `site/`) dan jadikan acuan tampilan: arah A "Candy Sticker". Kalau karya asli belum ada, pakai penanda gambar dan minta artist memasukkan karyanya setelah pratinjau terbuka.
2. Buat `README.md`, `CLAUDE.md`, dan `.gitignore` sesuai aturan tiga file pegangan, lalu `git init`. Di `CLAUDE.md` tulis aturan ini: setiap selesai mengubah kode, perbarui `README.md`, `CLAUDE.md`, dan `BLUEPRINT.md` lalu commit. Sebelum sesi ditutup, atau saat pengguna bilang selesai, catat semua keputusan dan perubahan hari ini ke tiga file itu lalu commit, walaupun belum ada kode yang berubah. Kalau git belum terpasang di laptop, lewati git dan catat di README.md, jangan berhenti karena itu.
3. Bangun semua halaman di bagian 3 sebagai file terpisah (satu halaman satu topik sesuai kata kuncinya), dengan menu yang sama di setiap halaman dan beranda yang pendek. Link antarhalaman ditulis tanpa `.html` (misalnya `/commission-prices`, dan beranda `/`), dan semua halaman mengikuti `references/tampil-profesional.md` di skill bangun-website-code. Pakai HTML dan CSS biasa di folder `site/` yang bisa dibuka langsung dengan klik dua kali, tanpa memasang apa pun. `bahan/` dan `desain-kasar.html` tetap di luar `site/` supaya tidak ikut tayang. Jangan membuat file pengaturan hosting dulu. Hosting di bagian 8 masih "belum ditentukan", jadi sebutkan di ringkasan akhir sebagai keputusan yang perlu diambil. Pakai gaya di bagian 6 dan aturan di `references/desain-dan-fitur.md` dari skill bangun-website-code: tampilan tidak boleh disederhanakan jadi template umum, dan fitur unggulan di bagian 5 ikut dibuat. Pakai isi asli dari bagian 1, 4, dan 7. Bagian yang bahannya belum ada ditandai "belum ada", tidak dikarang.
4. Commit di laptop. Belum perlu GitHub atau hosting.
5. Buka pratinjau di browser dan jelaskan cara melihatnya.
6. Perbarui status Tahap 1 di bagian 9 dan Catatan perubahan, lalu tulis ringkasan pendek: apa yang dibuat, cara mengecek, dan apa yang perlu keputusan pemilik.

## 1. Brand dan tujuan
- Niche dan layanan: graphic for stream. Utama: emote Twitch/Discord (statis dan animasi) dan ilustrasi anime. Pendukung: chibi, character reference sheet, DnD character art. Terbuka untuk gaya lain.
- Model bisnis: komisi langsung lewat web (bayar PayPal.me) dan gig marketplace (Fiverr: fiverr.com/rocket_bucket).
- Positioning satu kalimat: Cute chibi emotes and anime art for VTubers, streamers and gamers, ready to use on Twitch, Discord, YouTube and Kick.
- Pembeda dari studio lain di niche yang sama: belum dipilih artist. Usulan yang menunggu pilihan: (a) emote yang tetap jelas terbaca di ukuran 28px, (b) bonus emote animasi di setiap bundle, (c) satu artist untuk semua kebutuhan stream, dari emote, PFP, sampai character sheet. Sementara, desain dan fitur unggulan memakai (a).
- Tindakan utama pengunjung: isi form order (Start an order). Jalur kedua: order di Fiverr.
- Ukuran berhasil: belum ditentukan.

## 2. Pembeli
- Siapa: VTuber, streamer, dan gamer (termasuk pemain DnD/TTRPG).
- Datang dari mana: media sosial dan Discord (akun belum ada di bahan), Google. Bukan dari Fiverr.
- Yang mereka cari: emote yang lucu dan siap pakai di semua ukuran platform, PFP atau ilustrasi karakter, reference sheet untuk model VTuber, karakter DnD dengan token.
- Kata yang mereka ketik di Google: usulan, menunggu persetujuan: "custom twitch emotes", "chibi emotes commission", "vtuber emotes", "animated emotes", "anime pfp commission", "character reference sheet commission", "dnd character art commission".
- Bahasa publik dan pasar: Inggris, pasar global.

## 3. Halaman
| Halaman | Isi | Tombol utama | Kata kunci utama dan pendukung |
|---|---|---|---|
| Beranda `/` | Banner slider 3 slide (chibi besar + stiker emote), deretan blok Artwork / Popular requests / Try in chat / kartu info, 6 karya pilihan dengan filter, fitur "See your emote in chat", ringkasan 6 layanan dengan harga mulai, 3 langkah order | Start an order | custom chibi emotes; vtuber emotes, anime art for streamers |
| Gallery `/emote-and-anime-gallery` | 9 sampai 12 karya terbaik, filter Emotes / Anime / Chibi / Character sheet / DnD, klik untuk perbesar | Start an order | chibi emote portfolio; anime commission examples |
| Prices `/commission-prices` | 6 layanan, masing-masing 3 paket dengan harga dan isi paket (bagian 4), tombol Order per paket dan link Fiverr per layanan | Order (per paket) | twitch emote commission price; anime art commission prices |
| Terms `/commission-terms` | Revisi, lama pengerjaan, hak pakai, cara bayar, refund, hal yang tidak dikerjakan | Start an order | art commission terms |
| FAQ `/emote-commission-faq` | Ukuran file emote, platform yang didukung, cara kirim referensi, cara bayar PayPal, beda order di web dan di Fiverr | Start an order | how to order custom emotes |
| Meet Rosy `/meet-rosy` | Cerita singkat Rosy (menggambar sejak SMA, suka anime, spesialis chibi dan anime), gaya karya, link akun resmi | Start an order | chibi artist for vtubers |
| Order `/order-emotes` | Form order (paket, nama/channel, email atau Discord, link referensi, ide), total harga mulai, langkah setelah kirim, tombol PayPal muncul setelah dikonfirmasi, link Fiverr | Send order request | order custom emotes; commission chibi artist |

Alamat halaman (nama file): `index.html`, `emote-and-anime-gallery.html`, `commission-prices.html`, `commission-terms.html`, `emote-commission-faq.html`, `meet-rosy.html`, `order-emotes.html`. Nama di menu: Gallery, Prices, Terms, FAQ, Meet Rosy, lalu tombol "Start an order".

## 4. Layanan dan harga
Harga dalam USD, sama dengan paket Fiverr per 26 November 2026. Artist boleh memasang harga web berbeda. Kalau berubah, ganti di sini dulu.

| Layanan | Harga mulai | Yang didapat | Contoh karya |
|---|---|---|---|
| Emotes for Twitch & Discord | $5 | Basic $5: 1 emote statis. Standard $35: 5 statis + 1 animasi. Premium $80: 10 statis + 2 animasi + free panel. PNG 1000, 112, 56, 28px | bahan/emotes |
| Animated emotes | $20 | Basic $20: 1 emote animasi. Standard $100: 5. Premium $200: 10 + 1 gratis. GIF 1000, 112, 56, 28px | bahan/emotes |
| Anime illustration & PFP | $15 | Bust up $15, half body $30, full body + simple BG $55. 350 DPI, maks 4000px, PNG/JPG | bahan/anime-art |
| Chibi character | $10 | Half body $10 (PNG), full body $25 (PNG + PSD), couple full body $70 (+ 1 full body gratis, PSD). 3000x3000px | bahan/chibi |
| Character reference sheet | $40 | 1 full body depan $40; 2 view + 2 headshot $90; 3 view + 3 headshot $120. Source file dan commercial use termasuk, tanpa background | bahan/layout |
| DnD character art | $15 | Headshot + token $15; half body + token $40; full body + BG + token $70. 300 DPI, min 3000px | bahan/dnd |

Aturan order:
- Revisi: emote dan character sheet unlimited; anime dan chibi unlimited di tahap sketsa. Batas revisi setelah warna: belum ada.
- Lama pengerjaan: emote 3 / 5 / 7 hari (Basic / Standard / Premium); character sheet 3 / 4 / 5 hari. Layanan lain: belum ada.
- Hak pakai: commercial use termasuk (sesuai deskripsi gig).
- Cara bayar: lewat paypal.me/RiskaFaradilaSari setelah Rosy mengonfirmasi pesanan. Bayar penuh di depan atau DP: belum ditentukan.
- Refund: belum ada.
- Diskon pembeli pertama 10% dan diskon party DnD ada di Fiverr. Berlaku juga di web atau tidak: belum ditentukan.

## 5. Fitur dan jalur order
| Fitur | Keterangan | Perlu simpan data? |
|---|---|---|
| Form order | Paket otomatis terisi dari tombol Order. Kolom: nama/channel, email atau Discord, link referensi, ide. Layanan form (Tally atau Formspree) dipilih di Tahap 4; sampai saat itu form hanya menampilkan pesan terima kasih. Honeypot antispam. Satu kalimat soal pemakaian data. Tidak menerima data pembayaran | Ya, di layanan form |
| Tombol PayPal | Link `https://paypal.me/RiskaFaradilaSari/{harga}USD` muncul di pesan setelah kirim form, dengan keterangan "pay after Rosy confirms your order" | Tidak |
| Fitur unggulan 1: See your emote in chat | Pilih emote, lihat di chat Twitch tiruan mode gelap/terang, plus pratinjau 112 / 56 / 28px. Di beranda dan FAQ | Tidak |
| Fitur unggulan 2: Galeri dengan filter | Chip filter per layanan dan lightbox (klik untuk perbesar) | Tidak |
| Status komisi | Label "Commissions open" di menu dan hero, satu baris teks yang diganti lewat Claude Code | Tidak |
| Link Fiverr | Di setiap kartu layanan, di form order, dan di langkah order: "Prefer Fiverr? Order there" | Tidak |

Catatan aturan platform: link web ini tidak dipasang di profil, gig, atau chat Fiverr. Web ini untuk pembeli dari luar Fiverr.

## 6. Gaya visual
- Warna per peran (palet keempat, dipilih pemilik 26 Nov 2026): latar utama #FFE5EE, navbar #FFF4F7, hero #E6D8F1, tombol utama #B394B5 (teks #3E2733), tombol kedua #F3C2D8, kartu #FFFFFF, footer #D9C7ED, teks #5C3E4E, hiasan #C7B4CD. Turunan untuk keterbacaan: aksen teks #7d4a68, teks pudar #7a5a6c.
- Huruf: judul Fredoka (700), isi Nunito (400, 600, 800), dari Google Fonts.
- Kesan: lucu, manis, ceria.
- Contoh web artist yang disukai: Artistree (artistree.io): kartu karya, filter kategori, status komisi.
- Arah desain: "Candy Sticker": manis, ceria, siap stream. Warna dari karya dan brand "pinky girl". Elemen khas: emote sebagai stiker bulat yang melayang pelan di sekitar chibi besar, sudut membulat (22px), tombol pil dengan bayangan bawah.
- Huruf judul dan huruf isi: Fredoka / Nunito.
- Desain kasar yang disetujui: beranda versi 1 dengan tiga arah (A Candy Sticker, B Berry Night Stream, C Strawberry Milk Menu). Artist bilang "sudah suka" tanpa memilih arah dan tanpa memberi nilai 1 sampai 10, jadi dipakai arah A. Urutan beranda: menu (logo, status open, Gallery, Prices, Terms, FAQ, Meet Rosy, Start an order) → hero → strip kepercayaan (★ 4.8 from 584 Fiverr reviews, data 26 Nov 2026; Twitch · Discord · YouTube · Kick sizes; Commercial use included; Free animated emote in bundles) → Recent works dengan filter → See your emote in chat → Pricing (6 kartu) → How to order (3 langkah + PayPal atau Fiverr) → footer. File acuan: `desain-kasar.html`.

## 7. Bahan
| Bahan | Status | Lokasi file |
|---|---|---|
| Karya Tampil | Ada | Drive "Rosy Chibi" → diunduh ke `Documents/bahan-web`. Subfolder: Emotes (Rosy rev, Rosy Marine, Rosy Kobo, Rosy Graw Gura rev 2, Layout emotes 1-3), Anime Art (redraw anime rosy finish, Holycosmic, Retouch Anime, mauvika fanart), Chibi (Asset chibi Rosy 2, chibi art ironmuse, chibi art rosy), DnD (Dnd Fiverr Rosy 3/5/6, dnd character tiefling, Layout dnd 1-2), Layout Portrait 1-10, Package Anime / Emotes / DND |
| Logo dan foto profil | Belum ada (sementara logo teks + ikon wajah chibi) | - |
| Teks (bio, harga, ToS, FAQ) | Bio dan harga ada (dari Fiverr, bagian 1 dan 4). ToS dan FAQ belum ada, Claude Code boleh membuat draf untuk dicek artist | - |
| Akun resmi dan link | Fiverr: fiverr.com/rocket_bucket. PayPal: paypal.me/RiskaFaradilaSari. Twitter/X, Instagram, Discord, email kontak: belum ada | - |

## 8. Teknologi dan tempat tayang
- Tingkat web: tingkat 2 (statis dengan layanan form). Layanan form belum dipilih.
- Yang mengganti isi: lewat Claude Code (usulan, belum dikonfirmasi).
- Hosting: Cloudflare Pages paket gratis (dipilih pemilik 26 Nov 2026: "hosting dan domain gratis"). Folder tayang `site`, tanpa build command. Penayangan lewat sambungan GitHub di dashboard Cloudflare.
- Akses Claude Code ke hosting: belum. Lingkungan cloud Claude saat ini memblokir api.cloudflare.com, jadi sambungan repo ke Cloudflare dikerjakan pemilik di dashboard (dipandu).
- Email domain: belum ditentukan.
- Video: belum ada video. Emote animasi dipasang sebagai GIF/WebP kecil.
- Domain: belum ada. Sementara memakai alamat gratis `rosychibi.pages.dev` (HTTPS otomatis). Domain sendiri (.com atau .my.id) bisa menyusul di Tahap 8.
- Form dan fitur data: Formspree paket gratis (dipilih pemilik 26 Nov 2026). Menunggu kode form dari Rosy untuk dipasang di `data-endpoint`.
- Crawler AI: sementara memakai usulan (izinkan pencarian AI, tolak pelatihan model) di `site/robots.txt`, menunggu konfirmasi pemilik. Googlebot tidak diblokir.

## 9. Rencana tahap
| No | Tahap | Status |
|---|---|---|
| 1 | Menyiapkan proyek dan semua halaman | Selesai 2026-11-26 |
| 2 | Kerangka dan tampilan halaman lain | Selesai 2026-11-26, menunggu dicek pemilik |
| 3 | Isi halaman | Selesai 2026-11-26 dengan karya asli dari Drive. ToS dan FAQ berupa draf, menunggu dicek |
| 4 | Fitur | Sebagian: filter galeri, lightbox, See your emote in chat, form order (belum tersambung ke layanan form) |
| 5 | Rapi di HP | Dicek otomatis di 390, 768, 1440px: tidak ada geser ke samping. Menunggu dicek di HP pemilik |
| 6 | SEO dasar dan kecepatan | cek-seo.py LOLOS. Lighthouse belum dijalankan |
| 7 | Tayang | Berjalan: menunggu GitHub tersambung dan proyek Cloudflare Pages dibuat |
| 8 | Domain | Belum |
| 9 | Daftar ke Google dan cek indeks | Belum |
| 10 | Panduan merawat | Belum |

## 10. Catatan keputusan
- 2026-11-26 Bahasa web Inggris karena pembeli global (VTuber, streamer, gamer).
- 2026-11-26 Arah desain A "Candy Sticker" karena artist bilang suka dan arah ini paling dekat dengan brand "pinky girl yang cute". Boleh diganti ke B atau C sebelum Tahap 2.
- 2026-11-26 Pembayaran lewat PayPal.me setelah Rosy mengonfirmasi pesanan, supaya pembeli tidak membayar sebelum detailnya jelas. Fiverr tetap jadi jalur kedua.
- 2026-11-26 Harga web sama dengan Fiverr sampai artist menentukan lain.
- 2026-11-26 Palet diganti ke #dd87a8, #f2e5e5, #cbe7e2 atas permintaan pemilik. Teks tombol pink memakai ungu tua #4a1834 karena teks putih di atas #dd87a8 sulit dibaca (kontras 2,6). Arah desain tetap A "Candy Sticker".
- 2026-11-26 Palet diganti lagi ke #B9A4E8, #A9D5F2, #FFF9FF, #65518C atas permintaan pemilik. #65518C jadi warna teks dan tombol utama (teks putih, kontras 6,8). Lavender tidak dipakai di bawah teks putih karena kontrasnya 2,2.
- 2026-11-26 Palet keempat dipasang per peran sesuai daftar pemilik. Teks tombol utama memakai #3E2733 (versi lebih tua dari #5C3E4E) supaya terbaca di atas #B394B5.
- 2026-11-26 Tata letak UI diubah mengikuti gambar referensi dari pemilik (gaya dashboard fan site): menu di tengah dengan garis bawah, tombol garis "Fiverr" dan tombol isi "Start an order" di kanan, hero berupa banner bulat dengan slider 3 slide (Emotes, Anime, DnD & chibi) dan karakter yang keluar dari kartu, deretan blok di bawah hero (Artwork, Popular requests, tile emote "Try in chat", kartu info), kartu karya bergaya poster dengan keterangan di atas gambar. Supaya mudah dipakai: slider tidak bergeser sendiri, bisa digeser jari dan tombol panah keyboard, tombol minimal 44px, dan tombol order di bawah layar HP baru muncul setelah banner terlewati. Strip kepercayaan pindah ke kartu info. Isi referensi (karakter Genshin) tidak dipakai, hanya gaya tampilannya.
- 2026-11-26 Atas permintaan pemilik, banner hero memakai gambar karakter dengan latar layout: Layout emotes 3 (dipotong ke wajah chibi dan tulisan Free animated), Layout anime pfp (Retouch Anime), dan Layout dnd 2 (latar perkamen). Gambar mengisi sisi kanan banner dan memudar ke kiri; di HP gambar di atas teks. Potongan karakter transparan dan stiker emote di banner tidak dipakai lagi.
- 2026-11-26 Ditemukan perbedaan antara gambar Package di Drive dan blueprint: Package Emotes menulis Standard $30 (blueprint $35) dan pengiriman 3/6/10 hari (blueprint 3/5/7); Package Anime menulis pengiriman 3/4/5 hari dan Package DnD 2/3/4 hari (di blueprint belum ada). Web tetap memakai angka blueprint sampai pemilik memastikan.
- 2026-11-27 Display toko dan portofolio memakai folder Drive "display" dari pemilik (17 gambar persegi berlayout: custom emotes 1-3, character sheet 1-2, chibi character 1-4, anime art 1-3, dnd art 1-4). Kartu layanan di beranda dan halaman harga memakai gambar ini, galeri memuat ke-17 gambar, beranda memuat 6. Kartu karya kini persegi dengan keterangan di bawah gambar supaya hiasan layout tidak tertutup. Gambar fan art (Gura, Kobo, Marine, Mavuika, Hu Tao, Nezuko) diberi label "fan art". Lembar emote bajak laut memuat satu emote gestur jari tengah; dipasang di galeri karena pemilik memberikannya sebagai display, tapi tidak di beranda.
- 2026-11-27 Dua GIF emote animasi di folder display (22 MB) belum bisa dipasang: terlalu besar untuk diunduh lewat sambungan Drive, dan juga terlalu berat untuk web. Kartu Animated emotes sementara masih memakai thumbnail gig lama.
- 2026-11-27 Kursor diganti ke kursor piksel panah dengan pita pink, digambar sendiri dengan warna brand (bukan salinan gambar contoh dari pemilik). Ditambah efek kilau: jejak bintang mengikuti kursor, ledakan kecil saat klik, dan bintang berkelip di banner. Efek mati otomatis di HP dan untuk pengunjung yang memilih kurangi gerak, dan tidak menghalangi klik.
- 2026-11-26 Hosting Cloudflare Pages gratis dengan alamat rosychibi.pages.dev, karena pemilik minta hosting dan domain gratis yang tetap layak dipakai. Syarat Cloudflare dicek dari referensi skill (17 Nov 2026): berkas statis gratis, HTTPS otomatis, tidak ada larangan komersial di halaman batas Pages. Domain gratis lain (misalnya .tk) tidak dipakai karena sering ditarik dan dianggap spam.
- 2026-11-26 Pengaturan keamanan (`_headers`: HSTS, CSP, larangan iframe, Permissions-Policy) dibuat sekarang karena pemilik minta keamanan dan langsung tayang.
- 2026-11-26 Form order memakai Formspree (gratis, 50 order/bulan, masuk ke email, ada antispam). CSP sudah mengizinkan formspree.io.
- 2026-11-26 Repo GitHub dibuat private (pemilik membuat repo kosong `rosy-chibi`, Claude yang push). Folder `bahan/` tidak masuk git karena berisi file resolusi penuh yang aslinya sudah di Drive.
- 2026-11-26 Contoh character sheet dan animated emote memakai gambar gig Fiverr (680px) dari desain kasar, karena karya aslinya belum ada di Drive.
- 2026-11-26 Emote fan art (Gura, Kobo, Marine) dan Mavuika ditandai "fan art" di galeri. Satu emote dengan gestur jari tengah tidak dipakai di web.
- 2026-11-26 Selama layanan form belum dipilih, form menampilkan pesan "belum terkirim, coba lagi atau order di Fiverr", bukan pesan terima kasih palsu, supaya order tidak hilang setelah web tayang.

## 11. Catatan perubahan
- 2026-11-26 Blueprint dibuat dari desain kasar beranda (3 arah) di chat. Belum ada kode.
- 2026-11-26 Tahap 1 sampai 3 dikerjakan sekaligus: 7 halaman + 404 di `site/`, karya asli dari Drive diolah ke WebP (tanpa metadata), 24 emote satuan dipotong dari lembar emote, favicon dan gambar pratinjau link 1200x630, sitemap dengan gambar, robots.txt, `_headers`, `_redirects`, skrip `alat/`. cek-seo.py LOLOS. Git lokal dibuat.
- 2026-11-26 Warna web, gambar pratinjau link, dan favicon diganti ke palet baru (#dd87a8, #f2e5e5, #cbe7e2). Pratinjau pribadi diterbitkan sebagai Artifact untuk dicek pemilik.
- 2026-11-26 Palet ketiga (#B9A4E8, #A9D5F2, #FFF9FF, #65518C) dipasang di web, gambar pratinjau link, dan favicon.
- 2026-11-26 Palet keempat (per peran: latar, navbar, hero, tombol, kartu, footer, teks, hiasan) dipasang di web, gambar pratinjau link, dan favicon.
- 2026-11-26 UI beranda, menu, dan galeri dibangun ulang mengikuti referensi pemilik. Tiga potongan karakter transparan baru untuk slide (`slide-*.webp`) dibuat oleh `alat/olah-gambar.py`, termasuk penghapusan latar putih otomatis untuk karya anime.
- 2026-11-26 Banner hero diganti ke gambar karakter berlatar layout (`banner-*.webp`, dibuat oleh `alat/olah-gambar.py` bagian BANNERS). File layout dan package dari Drive disalin ke `bahan/layout/`.
- 2026-11-27 Kursor pita (`karya/kursor-pita.png`, dibuat oleh `alat/kursor.py`) dan efek kilau (`stiker.js`, `.kilau` dan `.kelip` di `rosy.css`) ditambahkan.
- 2026-11-27 Galeri, Recent works, kartu Artwork, dan kartu layanan memakai gambar dari folder Drive display (`site/karya/display/`, dibuat oleh `alat/olah-gambar.py` bagian DISPLAY; sumber di `bahan/display/`). Sitemap gambar diperbarui.
