# Rosy Chibi, website portofolio dan order

Web portofolio dan jalur order untuk Rosy Chibi (emote Twitch/Discord, ilustrasi anime, chibi, character sheet, DnD art). Bahasa publik: Inggris.

- Alamat sementara (setelah tayang): `https://rosychibi.<subdomain-akun>.workers.dev` (nama Worker di Cloudflare: `rosychibi`)
- Hosting: Cloudflare Workers (aset statis), paket gratis
- Domain sendiri: belum ada
- Email domain: belum ada
- Repo GitHub: https://github.com/rosychibi/rosychibi (private disarankan; cek di Settings → General → Danger Zone → Change visibility)
- Layanan form order: fungsi Cloudflare sendiri + Workers KV `rosychibi-orders`

Sesi Claude Code berikutnya dibuka langsung di folder ini (`rosy-chibi`). Web punya dua fase: Fase 1 web pembeli (sekarang) dan Fase 2 dashboard penjual (nanti, lihat BLUEPRINT bagian 12).

## Isi folder
| Folder / file | Isi | Ikut tayang? |
|---|---|---|
| `site/` | Semua file web: 7 halaman `.html` + `404.html`, `rosy.css` (tampilan), `mode.js` dan `rosy.js` (mode gelap, slider, menu, Chat Me, contoh emote, form, efek), `huruf/` (Matcha Style), `karya/` (gambar web), `_headers` (aturan keamanan), `_redirects` (alamat lama ke baru), `robots.txt`, `sitemap.xml` | Ya, hanya folder ini |
| `bahan/` | Karya resolusi penuh dari Drive, `tos.md`, logo, font, arsip web versi lama (`arsip-web/`) dan blueprint lama | Tidak, dan tidak masuk git (file aslinya tetap di Drive) |
| `alat/` | Skrip bantu: `olah-gambar.py` (perkecil karya ke WebP tanpa data tersembunyi), `samakan-menu.py` (salin pita, header, Chat Me, dan footer ke semua halaman), `bagian-bersama.html` (sumbernya), `kartu-og.html` (sumber gambar pratinjau link) | Tidak |
| `desain-kasar.html` | Desain kasar web pembeli yang disetujui (2 Des 2026) | Tidak |
| `dashboard-penjual.html` | Desain kasar dashboard penjual untuk Fase 2, belum dibangun | Tidak |
| `BLUEPRINT.md`, `CLAUDE.md`, `README.md` | Tiga file pegangan | Tidak |

## Cara melihat pratinjau di laptop
Minta Claude Code: "jalankan pratinjau". Claude menjalankan:

    python3 -I <folder skill bangun-website-code>/references/pratinjau.py site

lalu buka http://localhost:8000. File `site/index.html` juga bisa dibuka dengan klik dua kali, tapi pindah halaman lewat menu baru berfungsi lewat pratinjau atau setelah tayang.

## Cara menerbitkan ulang
Setelah Worker `rosychibi` tersambung ke repo GitHub, setiap perubahan yang di-push ke GitHub otomatis tayang dalam 1 sampai 2 menit. Pengaturan ada di `wrangler.jsonc`.

## Cara merawat lewat Claude Code (contoh prompt)
- Status komisi: "ganti status jadi Closed". Claude mengubah label Open di header dan "Commissions open" di beranda.
- Promo Christmas selesai: "hapus pita promo Christmas".
- Ganti karya di slider: taruh file asli di `bahan/`, lalu "ganti slot Chibi 2 dengan file X". Claude mengolah gambarnya, menulis teks alternatif baru, dan memperbarui sitemap.
- Ganti harga: ubah dulu di `BLUEPRINT.md` bagian 4, lalu "samakan harga di web dengan blueprint". Harga ada di `emote-commissions.html` dan pilihan paket di `order-emotes.html`.
- Ganti TOS: ubah `bahan/tos.md`, lalu "samakan TOS di web dengan tos.md".
- Setelah mengubah apa pun, Claude menjalankan `cek-seo.py` sampai LOLOS.

## Form order
Form di `/order-emotes` (paket, nama, kontak, karakter, ekspresi, lampiran sampai 5 gambar, link, deadline, centang TOS) dikirim ke fungsi Cloudflare `site/_worker.js`. Order dan gambar disimpan 180 hari di Workers KV `rosychibi-orders`, lalu Rosy dikabari lewat email atau Discord. Pembeli tidak pernah membayar lewat form; link PayPal muncul setelah kirim dengan catatan menunggu konfirmasi.

## Cara tayang otomatis dari GitHub (disarankan)
1. dash.cloudflare.com → Workers & Pages → klik Worker `rosychibi` → Settings → Builds → **Connect** → pilih GitHub, repo `rosychibi/rosychibi`, branch `main`.
2. Build command: kosong. Deploy command: `npx wrangler deploy`. Path (root directory): `/`. Save.
3. Klik Deployments untuk melihat prosesnya. Setelah hijau, alamat web muncul di kartu Worker (`rosychibi.<subdomain>.workers.dev`).
4. Settings → Variables and Secrets: isi kunci notifikasi seperti langkah 4 di bawah (binding KV `ORDERS` sudah otomatis dari `wrangler.jsonc`).
5. Setiap push ke GitHub tayang otomatis.

## Cara tayang cadangan (tanpa GitHub, unggah zip)
1. Minta Claude: "buat paket unggah". Hasilnya `rosy-chibi-site.zip`.
2. dash.cloudflare.com → Workers & Pages → Create → Pages → Upload assets (Direct Upload). Nama proyek `rosychibi`. Unggah zip → Deploy.
3. Proyek `rosychibi` → Settings → Bindings → Add → KV namespace: Variable name `ORDERS`, KV namespace `rosychibi-orders`.
4. Settings → Variables and Secrets, pilih salah satu atau keduanya:
   - Email: buat akun gratis di resend.com dengan email Rosy, buat API key, lalu tambah Secret `RESEND_API_KEY` dan Text `ORDER_EMAIL` (email Rosy yang sama).
   - Discord: di server Discord pribadi, Edit Channel → Integrations → Webhooks → New Webhook → Copy Webhook URL, lalu tambah Secret `DISCORD_WEBHOOK_URL`.
5. Deployments → Create deployment → unggah zip yang sama sekali lagi, supaya binding dan kunci aktif.
6. Coba kirim satu order percobaan dari web.

Kunci rahasia hanya diisi di dashboard Cloudflare, tidak pernah di chat atau di file proyek.

## Membaca order
- Notifikasi email atau Discord berisi detail order dan link gambar referensi (link berkunci, hanya bisa dibuka lewat link itu).
- Cadangan: Workers & Pages → KV → `rosychibi-orders`, kunci `order:<tanggal>-<kode>` berisi detail lengkap.

## Keamanan
- Penerima form (`site/_worker.js`) hanya menerima kiriman dari web ini sendiri, maksimal 5 order per jam per alamat, maksimal 5 gambar × 5 MB, dan jenis gambar dicek dari isi file. Link gambar referensi untuk Rosy memakai kunci acak per order. Data order dihapus otomatis setelah 180 hari.
- Akun yang wajib memakai verifikasi dua langkah: Cloudflare, GitHub, Resend atau Discord, PayPal, dan Google.
- Kalau nanti memberi API token ke Claude, beri izin sekecil mungkin (Pages Edit dan Workers KV Edit saja) dan simpan hanya di pengaturan environment, bukan di chat.
- `site/_headers` memasang HTTPS paksa (HSTS), larangan web dibingkai situs lain, Content-Security-Policy (hanya skrip dari web ini sendiri, huruf dari Google Fonts dan web sendiri), dan pembatasan izin browser.
- Tidak ada password, token, atau kunci API di repo ini. Kunci rahasia (kalau nanti ada) hanya disimpan di pengaturan Cloudflare.
- Repo GitHub dibuat private. Nyalakan verifikasi dua langkah di GitHub dan Cloudflare.
- Gambar web dibuat ulang dari piksel saja, jadi data tersembunyi (EXIF, software, lokasi) tidak ikut.

## Daftar cek setelah tayang (Tahap 9, nanti)
- 3 sampai 7 hari setelah daftar ke Google Search Console: cek menu Pages.
- 2 sampai 4 minggu: cek menu Performance.
