# Blueprint Website Rosy Chibi

Disusun: 27 November 2026 · Diperbarui: 2 Desember 2026 (dibangun di Claude Code 2 Desember 2026)
Pemilik: Rosy (Rosy Chibi)

Web ini punya dua bagian:
- **Fase 1, web pembeli** (bagian 1 sampai 11): web portofolio dan jalur order. Ini yang dibangun sekarang.
- **Fase 2, dashboard penjual** (bagian 12): ruang kerja Rosy untuk mengatur order, portfolio, layanan, diskon, wallet, dan TOS. Desainnya sudah disetujui, tapi baru dibangun setelah web pembeli tayang, karena butuh login, database, dan tempat menyimpan file.

## 0. Petunjuk untuk Claude Code
Pemilik web ini artist, bukan programmer. Jelaskan setiap langkah dengan bahasa sehari-hari dan tanya dulu kalau ada pilihan.

Saat diminta "Baca BLUEPRINT.md lalu bangun websitenya" (atau "bangun halaman pertamanya"), kerjakan sekaligus tanpa berhenti di tengah:
1. Baca seluruh file ini. Kalau isi file ini ditempel di chat bersama perintah membuat folder, buat folder dan file-nya dulu, lalu kerjakan semuanya di dalam folder itu. Kalau folder dan BLUEPRINT.md lama sudah ada, ganti BLUEPRINT.md dengan versi ini dan catat di Catatan perubahan. Salin isi folder `bahan-web` di folder kerja ke `bahan/` kalau ada. Kalau ada `desain-kasar.html` (di folder proyek atau di `bahan/`), jadikan acuan tampilan utama web pembeli: warna, huruf, susunan bagian, animasi, dan fitur di file itu sudah disetujui pemilik. File itu memakai pembagian halaman lewat tanda `#` dalam satu file; di web asli setiap halaman jadi file sendiri. `dashboard-penjual.html` adalah acuan Fase 2 (bagian 12): JANGAN dibangun di tahap ini dan jangan ikut tayang. Kalau karya asli belum ada, pakai penanda gambar dan minta artist memasukkan karyanya setelah pratinjau terbuka.
2. Buat `README.md`, `CLAUDE.md`, dan `.gitignore` sesuai aturan tiga file pegangan, lalu `git init`. Di `CLAUDE.md` tulis aturan ini: setiap selesai mengubah kode, perbarui `README.md`, `CLAUDE.md`, dan `BLUEPRINT.md` lalu commit. Sebelum sesi ditutup, atau saat pengguna bilang selesai, catat semua keputusan dan perubahan hari ini ke tiga file itu lalu commit, walaupun belum ada kode yang berubah. Kalau git belum terpasang di laptop, lewati git dan catat di README.md, jangan berhenti karena itu.
3. Bangun semua halaman di bagian 3 sebagai file terpisah (satu halaman satu topik sesuai kata kuncinya), dengan menu yang sama di setiap halaman dan beranda yang pendek. Link antarhalaman ditulis tanpa `.html` (misalnya `/nama-halaman`, dan beranda `/`), dan semua halaman mengikuti `references/tampil-profesional.md` di skill bangun-website-code. Pakai HTML dan CSS biasa di folder `site/` yang bisa dibuka langsung dengan klik dua kali, tanpa memasang apa pun. `bahan/`, `desain-kasar.html`, dan `dashboard-penjual.html` tetap di luar `site/` supaya tidak ikut tayang. Jangan membuat file pengaturan hosting dulu. Hosting di bagian 8 baru dikerjakan di Tahap 7, dan kalau masih "belum ditentukan", sebutkan di ringkasan akhir sebagai keputusan yang perlu diambil. Pakai gaya di bagian 6 dan aturan di `references/desain-dan-fitur.md` dari skill bangun-website-code: tampilan tidak boleh disederhanakan jadi template umum, dan fitur unggulan di bagian 5 ikut dibuat. Pakai isi asli dari bagian 1, 4, dan 7. Bagian yang bahannya belum ada ditandai "belum ada", tidak dikarang.
4. Commit di laptop. Belum perlu GitHub atau hosting.
5. Buka pratinjau di browser dan jelaskan cara melihatnya.
6. Perbarui status Tahap 1 di bagian 9 dan Catatan perubahan, lalu tulis ringkasan pendek: apa yang dibuat, cara mengecek, dan apa yang perlu keputusan pemilik.

## 1. Brand dan tujuan
- Niche dan layanan: ilustrator gaya anime dan chibi. Custom emote (statis dan animasi) untuk Twitch, Discord, YouTube, dan Kick; chibi art; anime art dan PFP; character sheet. Juga menggambar karakter DnD dan fantasy (belum ditampilkan di web).
- Model bisnis: komisi lewat web (bayar PayPal penuh di awal setelah order dikonfirmasi) dan gig marketplace di Fiverr.
- Positioning satu kalimat: Cute chibi emotes and anime art for VTubers, streamers and gamers, ready for Twitch, Discord, YouTube and Kick.
- Pembeda dari studio lain di niche yang sama: emote yang tetap terbaca jelas di ukuran 28 px; gaya kawaii "pinky girl" pink-biru pastel dengan logo karakter Rosy; pembeli bisa melihat emote di contoh chat sebelum order; update dari sketsa sampai file final.
- Tindakan utama pengunjung: tombol **Order Now** ke halaman order.
- Ukuran berhasil: belum ditentukan.

## 2. Pembeli
- Siapa: VTuber, streamer, dan gamer.
- Datang dari mana: Instagram, Twitch, Discord, X, YouTube, dan Google. Link web TIDAK dipasang di profil atau pesan Fiverr (aturan Fiverr).
- Yang mereka cari: emote lucu yang jelas di chat, chibi, PFP anime, character sheet untuk VTuber atau OC, harga yang terlihat, dan proses order yang mudah.
- Kata yang mereka ketik di Google: usulan di bagian 3, menunggu persetujuan pemilik.
- Bahasa publik dan pasar: Inggris, pasar global.

## 3. Halaman
| Halaman | Isi | Tombol utama | Kata kunci utama dan pendukung (usulan, menunggu persetujuan) |
|---|---|---|---|
| Beranda | Pendek, sekitar 3 kali scroll: hero, 4 kartu portfolio (Emotes, Anime, Chibi, Character Sheet) + See all, 4 review bintang 5, kotak "Ready to get your emotes?" berpita | Order Now | chibi emote artist; custom twitch emotes, vtuber emotes |
| Portfolio | Slider 16:9, 4 slot per niche (Emotes, Anime, Chibi, Character Sheet), panah, tombol niche, penanda "1 / 4" | Order Now | chibi emotes portfolio; anime pfp art, character sheet artist |
| Commission | 4 kartu harga (bagian 4), lalu contoh emote di chat | Order Now | emote commission prices; chibi commission, anime commission |
| FAQ | 8 pertanyaan buka-tutup: 2 Emotes, 2 Anime, 2 Chibi, 2 semua layanan | Order Now | emote commission faq |
| TOS | Terms of Service lengkap (file `bahan/tos.md`), 8 bagian buka-tutup + Final agreement | Order Now | art commission terms of service |
| Profile | Avatar bulat, "Hi, I'm Rosy!", deskripsi dua paragraf (draf, menunggu dicek pemilik), tombol Instagram, Twitch, Discord | Order Now | anime chibi artist rosy chibi |
| Order | Langkah order 3 langkah, form order, cara bayar, kotak "Ready to get your emotes?" berpita | Kirim form | order custom emotes |

Alamat halaman (nama file): `/` (beranda), `/chibi-emote-portfolio`, `/emote-commissions`, `/commission-faq`, `/commission-terms`, `/about-rosy`, `/order-emotes`.

Menu header berurutan: Portfolio (menu turunan: Chibi, Emotes, Anime, Character Sheet, langsung membuka niche itu di slider), Commission, FAQ, TOS, Profile. Tidak ada menu Social Media di header. Logo gambar di header membawa ke beranda.

Elemen di semua halaman:
- Pita pengumuman di paling atas: "SPECIAL OFFER FOR CHRISTMAS" + tiket kuning bergoyang "DISC 10% ALL ITEM" + tombol See offer + tombol tutup. Dekorasi: bola hiasan bergoyang, holly, permen tongkat, salju turun di dalam pita, tepi bawah bergelombang putih.
- Header: kiri logo gambar + label hijau "Open" berdenyut; tengah menu; kanan tombol tema (ikon matahari dan bulan saja, tanpa tulisan) dan tombol **Order Now**.
- Tombol melayang **Chat Me** di kanan bawah (hot pink, naik-turun pelan). Jendela berisi avatar dan nama Rosy Chibi, sapaan, tombol "Chat on Discord" dan "DM on Instagram".
- Footer: logo, deskripsi singkat, daftar halaman (Portfolio, Commission, FAQ, TOS, Profile), cara order, deretan logo Instagram, X, Twitch, Discord, YouTube di paling bawah.

## 4. Layanan dan harga
Harga dari gig Fiverr per 2 Desember 2026. Harga order lewat web: belum ditentukan (sama dengan Fiverr atau berbeda).

Kartu di halaman Commission (urutan ini):
| Kartu | Harga | Isi kartu |
|---|---|---|
| Emotes for Twitch & Discord | from $5 up to $80 | PNG at 1000, 112, 56 and 28px · Free animated emote in bundles |
| Chibi Art | from $10 up to $70 | Half body, full body or couple · 3000 × 3000px, PSD from the full body package |
| Anime Illustration & PFP | from $15 up to $55 | 350 DPI, up to 4000px · PNG or JPG |
| Character Sheet | from $40 up to $120 | Up to 3 views + 3 headshots · Source file included |

Paket lengkap per layanan (untuk halaman Commission dan dashboard):
| Layanan | Basic | Standard | Premium | Lama kerja |
|---|---|---|---|---|
| Emotes | $5: 1 static emote | $35: 5 static + 1 animated | $80: 10 static + 2 animated + free panel | 3 / 5 / 7 hari |
| Animated Emotes (tidak punya kartu sendiri) | $20: 1 animated | $100: 5 animated | $200: 10 animated + 1 free | belum ada |
| Chibi | $10: half body PNG | $25: full body PNG + PSD | $70: couple + 1 free full body | belum ada |
| Anime | $15: bust up | $30: halfbody | $55: full body + free simple background | belum ada |
| Character Sheet | $40: 1 view | $90: 2 views + 2 headshots | $120: 3 views + 3 headshots | 3 / 4 / 5 hari |

Catatan: TOS menulis estimasi 10–14 hari untuk order lewat web. Lama kerja per paket di atas dari Fiverr. Pemilik perlu memutuskan angka yang tampil di web.

Aturan order: pakai teks Terms of Service dari pemilik apa adanya. File teksnya ada di `bahan/tos.md`. Kalau file itu belum ada, ambil teks TOS dari halaman TOS di `desain-kasar.html`. Inti aturannya: personal use (komersial butuh lisensi terpisah), bayar penuh di awal lewat PayPal, revisi sketsa tanpa batas, revisi warna 2–3 minor, estimasi 10–14 hari, rush order +50%, tidak ada refund setelah bayar, karya boleh dipajang di portfolio kecuali klien minta privat, dilarang dipakai untuk AI.

PERLU KEPUTUSAN PEMILIK sebelum tayang: jawaban FAQ "Can I use the art for my stream or business?" di desain kasar masih "Yes, commercial use is included", bertentangan dengan TOS. Usulan pengganti: "Yes for your stream, social media and content. Merch, ads or other money-making uses need a separate commercial license, so please ask me first."

## 5. Fitur dan jalur order
| Fitur | Keterangan | Perlu simpan data? |
|---|---|---|
| Form order | Layanan form belum ditentukan (Tally yang bisa menerima unggahan referensi, atau Google Form, tersambung ke Google Sheet). Isi: nama atau handle, kontak (email atau Discord), layanan dan paket, deskripsi karakter, ekspresi atau pose, gambar referensi, deadline, centang setuju TOS. Tidak menerima data pembayaran | Ya, di layanan form |
| Pembayaran | PayPal setelah order dikonfirmasi pemilik (bagian 7). Bukan di form | Tidak |
| Contoh emote di chat (fitur unggulan) | Halaman Commission. 8 pilihan emote (2 baris × 4), chat Dark atau Light, ukuran 112/56/28 px. Nanti diisi emote asli, termasuk GIF | Tidak |
| Slider portfolio | 16 slot 16:9, panah, tombol niche, usap di HP, tombol keyboard | Tidak |
| Menu turunan Portfolio | Chibi, Emotes, Anime, Character Sheet | Tidak |
| Mode Light dan Dark | Ikon matahari dan bulan, pilihan diingat di browser pengunjung | Tidak (localStorage) |
| Chat Me | Link ke Discord dan Instagram, bukan live chat | Tidak |
| Pita Christmas | Promo DISC 10% ALL ITEM, tanggal berakhir belum ada | Tidak |
| Efek | Kursor pink berbintang dan jejak sparkle di seluruh halaman (hanya mouse), efek muncul saat scroll, label "Commissions open" bergoyang dengan kilau dan titik hijau berdenyut, pita bergoyang di atas kotak "Ready to get your emotes?". Semua gerak mati kalau pengunjung memakai pengaturan kurangi gerak | Tidak |
| FAQ dan TOS buka-tutup | Elemen details/summary | Tidak |

## 6. Gaya visual
- Warna: pink #F7B8D2, hot pink #F0559A (tombol, judul), hot pink gelap #C23A78 (bayangan tombol), biru pastel #BFDDF7, lavender #D9C8F2, krem #FFF7FA (latar bertitik pink), plum #5A3E55 (teks), kuning bintang #FFD23F. Mode Dark: latar #2A1F2F, kartu #3A2B42, teks #FBEAF3.
- Huruf: judul hero memakai Matcha Style (font dafont, gratis untuk komersial, file di `bahan/`); judul bagian Lilita One; teks isi Baloo 2 (Google Fonts). Logo memakai file gambar logo, bukan teks.
- Kesan: kawaii, manis, ceria seperti stiker.
- Contoh web artist yang disukai: astratelier.carrd.co, yoshiovt.carrd.co, beruizumiart (papan emote berkertas kotak), artistree.io, VGen (untuk dashboard).
- Arah desain: lucu, manis, rapi. Warna dari logo dan karakter Rosy (pink-biru). Elemen khas: kartu seperti stiker pink bertepi putih dengan bayangan bawah, bintang kuning bergaris plum di depan setiap judul, awan bergelombang di bawah hero, pita.
- Huruf judul dan huruf isi: Matcha Style / Lilita One untuk judul, Baloo 2 untuk isi.
- Desain kasar yang disetujui (pemilik: "aku udah suka"): `desain-kasar.html`. Hero: label "Commissions open" bergerak, judul "Cute chibi emotes for your stream" (kata "stream" kuning), kalimat "Hi, I'm Rosy! I draw emotes that still read clearly at 28px, ready for Twitch, Discord, YouTube and Kick.", centang "Static emotes from $5" dan "Free animated emote in bundles", tombol Start an Order dan See Emote Prices, gambar karakter besar dengan gelembung "Free animated!". Koreksi yang sudah diminta pemilik: tanpa kartu Artwork/platform size/commercial use di bawah hero, tanpa filter di portfolio, tanpa slide kedua di hero, tanpa tema Christmas penuh (hanya pita), tanpa menu Social Media di header.

## 7. Bahan
| Bahan | Status | Lokasi file |
|---|---|---|
| Karya Tampil (16 slot 16:9 + 4 kartu beranda + kartu harga + 8 emote contoh chat, termasuk GIF) | Ada: 16 slot dan gambar hero dari folder Drive "portfolio final" (2 Des 2026). 8 emote contoh chat masih dari lembar emote lama. GIF emote animasi belum | Drive pemilik; disalin ke `bahan/portfolio-final/` |
| Logo | Ada, diambil dari desain kasar (600×246). File asli resolusi tinggi belum diberikan | `bahan/logo-rosy-chibi.webp` |
| Foto profil atau avatar | Sementara memakai gambar hero chibi Rosy tersenyum | `bahan/portfolio-final/hero.png` |
| Font Matcha Style | Ada, diambil dari desain kasar (.woff) | `bahan/matcha-style.woff`, `site/huruf/` |
| Teks TOS | Ada | `bahan/tos.md` |
| Teks harga dan paket | Ada | Bagian 4 |
| Teks FAQ | Ada (draf dari gig Fiverr) | `desain-kasar.html` halaman FAQ |
| Deskripsi Profile | Draf dari gig Fiverr, menunggu dicek pemilik | `desain-kasar.html` halaman Profile |
| Review | Ada, 4 review bintang 5 dari Fiverr, nama klien inisial + negara | `desain-kasar.html` beranda |
| Instagram | Ada | https://www.instagram.com/rosychibi_official/ |
| Discord | Belum benar: https://discord.com/users/rosy_rubi butuh angka User ID, atau pakai link undangan server discord.gg. Sementara web menampilkan username rosy_rubi dengan tombol salin | belum ada |
| Twitch, X, YouTube | Belum | belum ada |
| PayPal | Ada | paypal.me/RiskaFaradilaSari |
| Fiverr | Ada | fiverr.com/rocket_bucket |

## 8. Teknologi dan tempat tayang
- Tingkat web Fase 1: 2 (statis dengan layanan form).
- Tingkat Fase 2 (dashboard penjual): 4 (login, database, penyimpanan file). Lihat bagian 12.
- Yang mengganti isi: lewat Claude Code (belum dikonfirmasi pemilik).
- Hosting: Cloudflare Pages paket gratis (dipilih pemilik 26 Nov 2026), alamat sementara `rosychibi.pages.dev`, folder tayang `site`, tanpa build command. Pilihan untuk Fase 2 dibahas ulang sebelum Fase 2 dimulai.
- Akses Claude Code ke hosting: baca dan buat penyimpanan lewat sambungan MCP Cloudflare. Pemilik tidak memberikan API token (7 Des 2026), jadi unggah web dikerjakan pemilik lewat Direct Upload (seret-lepas zip) di dashboard. Proyek Direct Upload tidak bisa dipindah ke sambungan GitHub nanti; kalau butuh GitHub, buat proyek Pages baru.
- Email domain: belum ditentukan.
- Video: GIF dan animasi diubah ke WebP animasi atau video pendek supaya ringan; file asli tetap di Drive.
- Domain: belum ada. Sementara memakai alamat gratis rosychibi.pages.dev.
- Form dan fitur data: penerima form sendiri di Cloudflare (dipilih pemilik 7 Des 2026), file `site/_worker.js`. Order dan gambar referensi disimpan di Workers KV `rosychibi-orders` (sudah dibuat di akun pemilik, id f98ef5f98f1b48309fa1570e4c396b1c) selama 180 hari. Notifikasi ke Rosy lewat email (Resend) dan/atau Discord webhook, kuncinya diisi pemilik di pengaturan Cloudflare. Formspree tidak dipakai lagi.
- Crawler AI: memakai usulan (izinkan pencarian AI, tolak pelatihan, sejalan dengan TOS 1.7) di `site/robots.txt`, menunggu konfirmasi pemilik. Googlebot tidak diblokir.

## 9. Rencana tahap
| No | Tahap | Status |
|---|---|---|
| 1 | Menyiapkan proyek dan semua halaman | Selesai 2026-12-02 (dibangun ulang dari blueprint ini) |
| 2 | Kerangka dan tampilan halaman lain | Selesai 2026-12-02, menunggu dicek pemilik |
| 3 | Isi halaman | Sebagian: 16 slot portfolio dan hero terisi; GIF belum, Profile masih draf |
| 4 | Fitur | Selesai di sisi kode: slider, menu turunan, mode gelap, Chat Me, pita, contoh emote di chat, efek, form order dengan lampiran gambar dan penerima Cloudflare (diuji lokal). Menunggu tayang dan kunci notifikasi |
| 5 | Rapi di HP | Dicek otomatis di 390, 768, 1440 px: tidak ada geser ke samping. Menunggu dicek di HP pemilik |
| 6 | SEO dasar dan kecepatan | cek-seo.py LOLOS. Lighthouse belum dijalankan |
| 7 | Tayang | Berjalan: kode sudah di GitHub `rosychibi/rosychibi`. Menunggu pemilik membuat proyek Cloudflare Pages dari repo itu (Connect to Git, output `site`), memasang binding KV `ORDERS` dan kunci notifikasi |
| 8 | Domain | Belum |
| 9 | Daftar ke Google dan cek indeks | Belum |
| 10 | Panduan merawat | Belum |
| 11 | Fase 2: dashboard penjual (bagian 12) | Belum, mulai setelah tahap 1–10 selesai |

## 10. Catatan keputusan
- 2026-11-27 Teks web berbahasa Inggris karena pembeli global (VTuber dan gamer).
- 2026-11-27 Memakai versi pink, bukan versi tema natal, karena pilihan pemilik.
- 2026-11-27 Web dibagi per halaman, beranda pendek sekitar 3 kali scroll, karena permintaan pemilik dan aturan satu halaman satu topik.
- 2026-11-27 Chat Me diarahkan ke akun Discord dan Instagram, bukan layanan live chat, karena pilihan pemilik.
- 2026-11-27 TOS memakai teks dari pemilik apa adanya.
- 2026-12-02 Kartu Animated Emotes di halaman Commission diganti Chibi Art; kartu Character Sheet ditulis "Source file included" supaya sesuai TOS personal use.
- 2026-12-02 Dashboard penjual dirancang (desain kasar disetujui) dan dijadwalkan sebagai Fase 2 karena butuh login, database, dan penyimpanan file (tingkat 4).
- 2026-11-26 (dari blueprint lama) Hosting Cloudflare Pages gratis dengan alamat rosychibi.pages.dev karena pemilik minta hosting dan domain gratis yang layak. Domain gratis lain (misalnya .tk) tidak dipakai karena sering ditarik dan dianggap spam.
- 2026-11-26 (dari blueprint lama) Keamanan `site/_headers`: HSTS, Content-Security-Policy (hanya skrip dari web sendiri, huruf dari Google Fonts dan web sendiri), larangan iframe, Permissions-Policy.
- 2026-11-26 (dari blueprint lama) Form order memakai Formspree. Repo GitHub private `rosy-chibi`; folder `bahan/` tidak masuk git.
- 2026-11-26 (dari blueprint lama) Selama layanan form belum tersambung, form menampilkan ajakan mencoba lagi, DM Instagram, atau order di Fiverr, bukan pesan terima kasih palsu.
- 2026-12-02 Jawaban FAQ "Can I use the art for my stream or business?" memakai usulan pengganti di bagian 4 supaya tidak bertentangan dengan TOS. Pemilik masih bisa mengubahnya.
- 2026-12-02 Kartu Animated Emotes tidak ada di Commission, tapi paket Animated tetap bisa dipilih di tombol See Packages kartu Emotes dan di form order, supaya harganya tetap terlihat.
- 2026-12-02 Link Discord belum benar (butuh User ID atau link server), jadi tombol Discord menampilkan dan menyalin username rosy_rubi, bukan link yang rusak. Twitch, X, dan YouTube tidak dipasang (belum ada link); footer memakai Instagram dan Fiverr dulu.
- 2026-12-02 Kursor dan efek kilau memakai versi desain kasar baru (kursor pink berbintang). Kursor pita lama dan galeri lama dipindah ke `bahan/arsip-web/`.
- 2026-12-02 Alamat lama dialihkan ke alamat baru lewat `site/_redirects` (misalnya /commission-prices ke /emote-commissions).
- 2026-12-02 Semua aset portfolio diganti dengan folder Drive "portfolio final" dari pemilik: 16 gambar 16:9 berlayout untuk slider (4 per niche), kartu pertama tiap niche untuk 4 kartu beranda, dan gambar "Pink-haired chibi girl with a big happy smile" untuk hero (dibingkai lengkung seperti desain kasar). Kartu harga memakai gambar dari folder yang sama (16:9). Avatar Profile dan Chat Me memakai wajah chibi hero. Gambar portfolio lama dipindah ke `bahan/arsip-web/portfolio-lama/`.
- 2026-12-07 Penerima form dibuat sendiri di Cloudflare (pilihan pemilik): `_worker.js` mode lanjutan Pages + `_routes.json` (fungsi hanya untuk /api/*). Disimpan di Workers KV, bukan R2, karena R2 di akun pemilik belum aktif dan biasanya meminta data pembayaran. Pengaman: cek asal web, jebakan spam, batas 5 order per jam per IP, jenis gambar dicek dari isi file, maks 5 gambar × 5 MB, link gambar hanya bisa dibuka dengan kunci acak per order. Batas lampiran diturunkan dari 10 MB ke 5 MB per gambar.
- 2026-12-07 Kode dikirim ke repo GitHub milik pemilik `rosychibi/rosychibi` (branch main, seluruh riwayat commit) setelah pemilik memasang Claude GitHub App. Repo `rosychibi/rosy-chibi` yang disebut sebelumnya tidak dipakai. Cara tayang yang disarankan berubah ke Cloudflare Pages Connect to Git (tayang otomatis setiap push); unggah zip tetap jadi cadangan.
- 2026-12-07 Pemeriksaan keamanan atas permintaan pemilik: tidak ada kunci rahasia di file maupun riwayat git; skrip tidak memakai innerHTML/eval. Penerima form diperketat: wajib datang dari web sendiri (Origin), wajib multipart dengan ukuran tercantum, total lampiran maks 25 MB, perbandingan kunci gambar tanpa bocor waktu, semua jawaban /api/* membawa HSTS, CSP ketat, larangan iframe, dan noindex. `_headers` ditambah browsing-topics, X-Permitted-Cross-Domain-Policies, worker-src 'none'. `robots.txt` menolak /api/. Kalimat privasi di form menyebut penyimpanan di Cloudflare dan penghapusan setelah 180 hari (sejalan UU PDP). Turnstile belum dipasang: dipakai kalau spam tetap masuk.
- 2026-12-07 Gambar yang tidak dipakai halaman mana pun (117 file, termasuk lembar emote dengan gestur jari tengah) dipindah dari `site/karya/` ke `bahan/arsip-web/karya-tak-terpakai/` supaya tidak ikut tayang.
- 2026-12-07 Form order punya alat lampiran referensi (permintaan pemilik): klik atau seret gambar, maks 5 file JPG/PNG/WebP/GIF, 10 MB per file, thumbnail dengan tombol hapus, dan kolom link tetap ada sebagai pilihan. File dikirim bersama form (multipart). Layanan penerima yang bisa menyimpan file belum dipilih: Formspree gratis tidak menerima file.
- 2026-12-02 Di HP, Chat Me jadi tombol bulat kecil tanpa tulisan dan pita pengumuman lebih pendek, supaya tidak menutupi isi halaman.

## 11. Catatan perubahan
- 2026-11-27 Desain kasar disetujui di chat, blueprint disusun.
- 2026-12-02 Blueprint diperbarui: logo gambar, Chat Me, logo sosmed di footer, halaman TOS dan Profile, menu tanpa Social Media, kartu Chibi Art, dan rancangan dashboard penjual (bagian 12).
- 2026-12-02 Blueprint ini menggantikan blueprint 26-27 Nov (arsip di `bahan/BLUEPRINT-lama-2026-11-27.md`). Web dibangun ulang di Claude Code: 7 halaman baru dengan alamat baru + 404, warna dan huruf baru (Matcha Style, Lilita One, Baloo 2), logo gambar, pita Christmas, Chat Me, mode gelap, slider portfolio 16:9, harga dengan paket buka-tutup, contoh emote di chat, FAQ dan TOS buka-tutup, form order dengan centang TOS, efek scroll dan sparkle. `desain-kasar.html` baru dan `dashboard-penjual.html` disimpan di folder proyek (tidak tayang). cek-seo.py LOLOS.

## 12. Fase 2: Dashboard penjual
JANGAN dibangun di Tahap 1–10. Acuan tampilan: `dashboard-penjual.html` (desain kasar yang disetujui, semua data di dalamnya contoh rekaan).

Kenapa fase terpisah: dashboard menyimpan data order dan klien, chat, file karya, dan uang. Itu butuh login yang aman (hanya Rosy), database, penyimpanan file, cadangan rutin, dan perlindungan data klien. Ini tingkat 4, lebih besar dan lebih berisiko dari web pembeli, dan sebaiknya ada orang yang bisa dimintai tolong. Sebelum Fase 2 dimulai, pakai jalan sementara: order masuk lewat form ke Google Sheet atau kotak masuk Tally, chat lewat Discord atau Instagram, status slot diganti lewat Claude Code.

Sebelum membangun Fase 2, Claude Code wajib menjelaskan dulu ke pemilik: pilihan teknologi login dan database, biaya bulanan, risiko keamanan, cara cadangan data, dan siapa yang merawat. Pemilik yang memutuskan.

Tampilan: tools bar kiri berwarna plum (di HP jadi satu baris di atas yang bisa digeser), logo, tombol "Go to my shop ↗" dan salin link toko, saklar "Commissions open/closed" yang mengubah status di web pembeli.

| Menu | Isi |
|---|---|
| Commissions | Tampilan Table (tab Attention, In progress, Completed, All), Board (kolom New request → Waiting payment → Sketch → Coloring → Delivered → Revision), dan Stats (pemasukan per layanan). Kotak pengingat merah untuk order yang deadline-nya ≤ 7 hari: nama klien merah + label URGENT berdenyut, sisa hari, angka menu merah. Order Revision memakai deadline revisi sendiri |
| Halaman order | Kiri: riwayat chat dengan klien (avatar, nama, tanggal-jam, lampiran gambar/GIF/video), template pesan + tombol tambah template dengan isian {client} {order} {package} {price} {service} {due}, tombol ☺ Emote (emoji + kaomoji Rosy), Attach, "Share as draft (ask approval)" dengan status Waiting for client approval / Approved. Kanan: Order details + label status, hitung mundur Days/Hours/Minutes/Seconds, Extend delivery date (pesan otomatis ke klien), Deliver now, info order, revisi (maks 3 minor, TOS 3.3–3.4), tombol pindah tahap, Mark as paid (sketsa baru boleh mulai setelah bayar, TOS 2.3) |
| Deliver your work | Quick response, deskripsi (maks 2.500 karakter), Upload work, Upload source files, "Add a sample to your portfolio" (pilih gambar dan niche, pengingat TOS 1.3 dan 6.1), Save draft, Deliver (pesan Delivery di chat, order pindah ke Delivered, sampel masuk Portfolio dengan label NEW) |
| Portfolio | Per niche: Upload new art (masuk depan dengan label NEW), geser untuk mengurutkan, ← → ★ ✕, Sort newest first, keterangan bisa diedit. 4 teratas tampil di slider web pembeli, sisanya di galeri |
| Wallet | Kiri: PayPal Connected, metode lain belum diatur, ringkasan uang (bulan ini, menunggu bayar, total). Kanan: tab All transactions (TXN# PayPal) dan Invoices (status Paid/Awaiting payment, lembar invoice berlogo, Copy invoice), filter layanan/status/bulan, ekspor CSV |
| Discounts | Kode, nama, besar diskon, Starts, Ends, status otomatis (Running, Scheduled, Ended, Paused), saklar Active, Delete dengan konfirmasi, peringatan tanpa tanggal berakhir |
| Services | Daftar layanan (cover 1:1, judul, tag, harga mulai, Show on shop, Edit). Editor 6 tab: Overview (nama, Title maks 80, tag maks 5), Pricing (3 paket: nama, isi, hari, harga, source file, commercial license; Extras; rush +50%), Description (maks 1.200), Gallery (maks 6 media 1:1, cover, urutan), Requirements (pertanyaan untuk klien: Free text/Multiple choice/File upload, wajib atau tidak, urutan), TOS (pakai TOS toko atau tambah aturan khusus). Shop preview langsung berubah |
| Forms | Kolom form order bisa dinyalakan, dimatikan, atau dijadikan wajib, dengan pratinjau form untuk pembeli |
| TOS | Edit 8 bagian TOS toko, Save dan Reset |

Halaman pesanan untuk klien (sisi pembeli, belum didesain): tempat klien membaca update, membalas chat, menyetujui draf, dan mengunduh hasil. Didesain saat Fase 2 dimulai.
- 2026-12-02 Aset diganti ke folder Drive "portfolio final" (16 slot portfolio + hero). cek-seo.py LOLOS, dicek di 390/768/1440 px tanpa error.
- 2026-12-07 Alat lampiran referensi ditambahkan di form order (`order-emotes.html`, `rosy.js`, `rosy.css`). CSP mengizinkan `blob:` untuk thumbnail. Diuji: tambah, tolak file bukan gambar, hapus, dan kirim dengan file.
- 2026-12-07 Penerima form Cloudflare (`site/_worker.js`, `site/_routes.json`) dibuat dan diuji dengan wrangler lokal: order + 2 gambar tersimpan, link gambar berkunci, file palsu/asal lain/paket palsu ditolak, batas 5 order per jam jalan. CSP tidak lagi mengizinkan formspree.io. KV `rosychibi-orders` dibuat lewat MCP.
- 2026-12-07 Pengetatan keamanan penerima form, header, robots.txt, dan kalimat privasi. Diuji ulang dengan wrangler lokal; paket `rosy-chibi-site.zip` dibuat ulang.
- 2026-12-07 Push pertama ke https://github.com/rosychibi/rosychibi berhasil (commit 7d6cfc3 sama di laptop dan GitHub).

### 7 Des 2026: pindah tayang ke Cloudflare Workers
- Cek sambungan: GitHub tersambung (repo `rosychibi/rosychibi` sama dengan folder kerja). KV `rosychibi-orders` ada. Worker `rosychibi` di Cloudflare masih isi bawaan "Hello world", jadi web belum tayang.
- Ditambah `wrangler.jsonc` (Worker `rosychibi`, aset dari `site/`, fungsi `site/_worker.js` untuk /api/*, binding KV `ORDERS`) dan `site/.assetsignore`. Diuji dengan `wrangler dev`: halaman, redirect, 404, header keamanan, dan form order dengan lampiran berjalan.
- Langkah pemilik: sambungkan Worker ke GitHub (Settings → Builds), isi kunci notifikasi, kirim alamat workers.dev supaya canonical dan sitemap diganti.
- Worker tersambung ke GitHub dan tayang di https://rosychibi.psychevector.workers.dev. Semua alamat rosychibi.pages.dev di halaman, sitemap, dan robots diganti ke alamat ini.
