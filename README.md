# Rosy Chibi, website portofolio dan order

Web portofolio dan jalur order untuk Rosy Chibi (emote Twitch/Discord, ilustrasi anime, chibi, character sheet, DnD art). Bahasa publik: Inggris.

- Alamat sementara (setelah tayang): https://rosychibi.pages.dev (nama proyek di Cloudflare: `rosychibi`)
- Hosting: Cloudflare Pages, paket gratis
- Domain sendiri: belum ada
- Email domain: belum ada
- Repo GitHub: belum dibuat (menunggu GitHub disambungkan)
- Layanan form order: Formspree gratis, belum tersambung (lihat "Form order" di bawah)

Sesi Claude Code berikutnya dibuka langsung di folder ini (`rosy-chibi`).

## Isi folder
| Folder / file | Isi | Ikut tayang? |
|---|---|---|
| `site/` | Semua file web: halaman `.html`, `rosy.css` (tampilan), `stiker.js` (filter galeri, perbesar gambar, pratinjau emote, form), `karya/` (gambar web), `_headers` (aturan keamanan), `_redirects`, `robots.txt`, `sitemap.xml` | Ya, hanya folder ini |
| `bahan/` | Karya resolusi penuh dari Drive "bahan-web" | Tidak, dan tidak masuk git (file aslinya tetap di Drive) |
| `alat/` | Skrip bantu: `olah-gambar.py` (perkecil karya ke WebP tanpa data tersembunyi), `samakan-menu.py` (salin menu dan footer ke semua halaman), `bagian-bersama.html` (sumber menu dan footer), `kartu-og.html` (sumber gambar pratinjau link) | Tidak |
| `desain-kasar.html` | Desain kasar yang disetujui di chat (arah A "Candy Sticker") | Tidak |
| `BLUEPRINT.md`, `CLAUDE.md`, `README.md` | Tiga file pegangan | Tidak |

## Cara melihat pratinjau di laptop
Minta Claude Code: "jalankan pratinjau". Claude menjalankan:

    python3 -I <folder skill bangun-website-code>/references/pratinjau.py site

lalu buka http://localhost:8000. File `site/index.html` juga bisa dibuka dengan klik dua kali, tapi pindah halaman lewat menu baru berfungsi lewat pratinjau atau setelah tayang.

## Cara menerbitkan ulang
Setelah Cloudflare Pages tersambung ke repo GitHub, setiap perubahan yang di-push ke GitHub otomatis tayang dalam 1 sampai 2 menit. Pengaturan proyek di Cloudflare:
- Framework preset: None
- Build command: (kosong)
- Build output directory: `site`

## Cara merawat lewat Claude Code (contoh prompt)
- Status komisi: "ganti status jadi Commissions closed". Claude mengubah teks di `alat/bagian-bersama.html` (dan tanda di beranda), menambah class `closed` pada `.slot`, lalu menjalankan `alat/samakan-menu.py`.
- Ganti atau tambah karya: taruh file asli di `bahan/`, lalu "ganti karya Shark hoodie emotes dengan file X". Claude menjalankan `alat/olah-gambar.py`, menulis teks alternatif (alt) dan keterangan baru, dan menambah gambarnya ke `sitemap.xml`.
- Ganti harga: ubah dulu di `BLUEPRINT.md` bagian 4, lalu "samakan harga di web dengan blueprint". Harga ada di `commission-prices.html`, `order-emotes.html` (pilihan paket dan `data-price`), dan kartu di `index.html`.
- Halaman baru wajib punya judul, deskripsi, dan entri di `sitemap.xml`. Setelah mengubah apa pun, jalankan `cek-seo.py` sampai LOLOS.

## Form order
Form di `/order-emotes` sudah jadi, tapi belum tersambung ke layanan penerima. Selama `data-endpoint` di form masih kosong, pembeli yang menekan "Send order request" melihat pesan untuk mencoba lagi atau order di Fiverr, jadi tidak ada order yang hilang diam-diam.
Untuk menyambungkan: buat formulir di layanan form yang dipilih, lalu minta Claude memasang alamatnya di `data-endpoint` dan di `connect-src` serta `form-action` pada `site/_headers`.

## Keamanan
- `site/_headers` memasang HTTPS paksa (HSTS), larangan web dibingkai situs lain, Content-Security-Policy (hanya skrip dari web ini sendiri dan huruf dari Google Fonts), dan pembatasan izin browser.
- Tidak ada password, token, atau kunci API di repo ini. Kunci rahasia (kalau nanti ada) hanya disimpan di pengaturan Cloudflare.
- Repo GitHub dibuat private. Nyalakan verifikasi dua langkah di GitHub dan Cloudflare.
- Gambar web dibuat ulang dari piksel saja, jadi data tersembunyi (EXIF, software, lokasi) tidak ikut.

## Daftar cek setelah tayang (Tahap 9, nanti)
- 3 sampai 7 hari setelah daftar ke Google Search Console: cek menu Pages.
- 2 sampai 4 minggu: cek menu Performance.
