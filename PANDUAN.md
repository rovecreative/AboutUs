# Panduan mengisi website Rove Creative

Semua isi yang sering berubah (nomor WhatsApp, video portofolio, paket Production, program Academy, klien, testimoni, FAQ) ada di satu file: **`konten.js`**. Website ini satu halaman saja, jadi kamu tidak perlu menyentuh kode.

| Bagian di menu | Alamat langsung |
|---|---|
| Production | https://rovecreative.id/#layanan (harga: `/#harga`) |
| Academy | https://rovecreative.id/#academy |
| Portofolio | https://rovecreative.id/#karya |
| About Us (founder) | https://rovecreative.id/#about |
| FAQ | https://rovecreative.id/#faq |

Alamat lama `/production`, `/academy`, dan `/about` otomatis diarahkan ke bagian yang sesuai. Jangan hapus `production.html`, `academy.html`, dan `about.html`, supaya tautan yang sudah tersebar tetap jalan.

Ucapan peserta webinar ada di `testimoniWebinar` di `konten.js`: satu kalimat per baris, diapit tanda kutip.

> Catatan: di panduan ini, sebutan "halaman Production", "halaman Academy", dan "halaman About Us" sekarang berarti bagian dengan nama itu di halaman utama. Isian `fotoAbout`, `angka`, `gradingSebelum`/`gradingSesudah`, dan `videoAcademy` tidak ditampilkan lagi di versi satu halaman.

---

## 1. Cara mengubah isi website (5 langkah)

1. Buka https://github.com/rovecreative/AboutUs
2. Klik file **`konten.js`**
3. Klik ikon **pensil** (Edit this file) di kanan atas
4. Ubah teks di antara tanda kutip `"..."`
5. Klik **Commit changes**, tunggu 1–2 menit, lalu buka website dan tekan **Ctrl+Shift+R** (Mac: Cmd+Shift+R)

Bagian yang kosong (`""`) atau daftar kosong (`[]`) otomatis disembunyikan, jadi aman dikosongkan selama datanya belum ada.

---

## 2. Checklist materi yang perlu disiapkan

Urut dari yang paling berpengaruh untuk menarik klien:

| No | Materi | Tampil di | Catatan |
|---|---|---|---|
| 1 | **Showreel 60–90 detik** | Tombol "Tonton showreel" di Beranda | Upload ke YouTube (boleh *Unlisted*), isi di `showreel` |
| 2 | **Video hasil produksi** | Halaman Production, "Hasil produksi kami" | Isi di `videoProduction`. Landscape dan portrait otomatis dipisah. Judul disembunyikan lewat `judulVideo: false` |
| 3 | Thumbnail tiap video | Kartu video | 1280×720 px, JPG, di bawah 300 KB. Boleh dikosongkan untuk video YouTube (diambil otomatis) |
| 4 | Foto kegiatan | Halaman About Us | Isi di `fotoAbout`: judul, gambar, dan deskripsi (opsional) |
| 5 | **2–3 testimoni klien** | Bagian "Kata klien kami" di Beranda | Kutipan asli + nama + jabatan/perusahaan, dengan izin |
| 6 | Logo klien | Strip "Dipercaya oleh" di Beranda | PNG latar transparan, tinggi sekitar 100 px. Tanpa logo pun bisa, cukup nama |
| 7 | Angka nyata | Halaman About Us | Contoh: jumlah video diproduksi, klien, peserta kelas. Jangan dikira-kira |
| 8 | Harga paket Standard, Premium, dan editing reels | Halaman Production | Ubah di `paket` → `tarif`, tabel centang di `bandingkan`, dan reels di `editingReels` |
| 9 | 1 pasang frame sebelum & sesudah editing | Halaman Production, slider "Lihat bedanya sebelum dan sesudah editing" | Dua gambar dari frame yang sama, ukuran sama (misal 1600×900) |
| 10 | Link pendaftaran/pembelian | Halaman Academy | Webinar, buku digital, community. Kalau kosong, tombol diarahkan ke WhatsApp |
| 11 | Email bisnis, channel YouTube (opsional) | Footer | |
| 12 | Kalimat penguat tombol (opsional) | Di bawah tombol WhatsApp utama Beranda | Contoh `"Konsultasi pertama gratis."`, isi hanya kalau memang benar |

---

## 3. Format link video yang didukung

| Platform | Contoh link | Catatan |
|---|---|---|
| YouTube | `https://www.youtube.com/watch?v=XXXXXXXXXXX` atau `https://youtu.be/XXXXXXXXXXX` | Status *Unlisted* boleh. Pastikan "Izinkan penyematan" (*Allow embedding*) aktif |
| YouTube Shorts | `https://www.youtube.com/shorts/XXXXXXXXXXX` | Diputar dalam format vertikal |
| Vimeo | `https://vimeo.com/123456789` | |
| Google Drive | `https://drive.google.com/file/d/ID_FILE/view` | Atur akses ke **"Siapa saja yang memiliki link"** |
| Instagram Reels | `https://www.instagram.com/reel/ABC123xyz/` | Akun harus publik |
| TikTok | `https://www.tiktok.com/@rovecreativee_/video/7300000000000000000` | Pakai link lengkap dari browser. Link pendek `vt.tiktok.com/...` tetap bisa, tapi dibuka di tab baru, bukan di pemutar website |
| File MP4 | `assets/portofolio/nama-video.mp4` | Maksimal 25 MB lewat upload web GitHub. Video lebih besar sebaiknya lewat YouTube/Vimeo |

Video yang diklik diputar di jendela pemutar di halaman yang sama. Di bawah pemutar ada tombol **"Mau video seperti ini? Chat kami"** yang membuka WhatsApp dengan judul video tersebut.

---

## 4. Contoh mengisi satu video portofolio

```js
{
  judul: "Aftermovie Seminar Nasional 2026",
  video: "https://youtu.be/XXXXXXXXXXX",
  gambar: "assets/portofolio/aftermovie-seminar.jpg",
  deskripsi: "Aftermovie 2 menit, multi-kamera, sudah diedit."
},
```

Kategori harus salah satu dari: `"Production"` atau `"Academy"` (penulisan harus sama persis supaya filter berfungsi).

---

## 5. Paket Production dan program Academy

**Paket** (halaman Production) ada di bagian `paket` di `konten.js`. Setiap paket punya:

```js
{
  nama: "Premium",
  ringkas: "Kamera + gimbal + drone, sudah diedit",
  deskripsi: "Untuk kamu yang ingin terima beres: video sudah diedit dan siap tayang.",
  poin: [
    "Semua yang ada di paket Standard",
    "Editing: footage disusun jadi video yang siap tayang",
    "File video hasil editing diserahkan ke kamu"
  ],
  harga: "",                 // contoh "Mulai Rp 3.500.000". Kosong = "Harga menyesuaikan kebutuhan proyek"
  tombol: "Pilih paket Premium",
  sorot: true                // true = kartu hitam yang menonjol
},
```

Tombol setiap paket membuka WhatsApp dengan pesan *"Halo Rove Creative! Saya tertarik dengan paket Production Premium (kamera + gimbal + drone, sudah diedit). Bisa info jadwal dan harganya?"*

**Program Academy** (halaman Academy) ada di bagian `academy`: Webinar, Buku Digital, dan Community. Isi `link` dengan halaman pendaftaran atau pembelian; kalau kosong, tombolnya membuka WhatsApp.

---

## 6. Cara upload gambar, logo, atau video kecil

1. Di GitHub, buka folder **`assets`**
2. Klik **Add file → Upload files**, lalu seret filenya
3. Beri nama huruf kecil tanpa spasi, pakai tanda `-` (contoh: `aftermovie-seminar.jpg`)
4. Klik **Commit changes**
5. Tulis lokasinya di `konten.js`, contoh: `gambar: "assets/aftermovie-seminar.jpg"`

Untuk merapikan, kamu boleh membuat subfolder dengan mengetik `portofolio/` atau `klien/` di depan nama file saat upload.

---

## 7. Nomor WhatsApp

Ada di bagian paling atas `konten.js`:

```js
whatsapp: "6285111356135",          // 62 + nomor tanpa angka 0 di depan
whatsappTampil: "0851-1135-6135",   // yang terlihat di website
pesanWhatsapp: "Halo Rove Creative! Saya mau diskusi proyek.",
```

Semua tombol WhatsApp di ketiga halaman, formulir brief, dan tombol mengambang di pojok kanan bawah otomatis memakai nomor ini.

Formulir **Brief singkat** di Beranda menyusun pesan seperti ini, lalu membuka WhatsApp. Calon klien tinggal menekan kirim:

```
Halo Rove Creative! Saya mau diskusi proyek.

*Nama:* Sinta
*Brand/usaha:* Kopi Senja
*Layanan:* Production Premium
*Jenis proyek:* Podcast
*Perkiraan budget:* Rp 5–15 juta
*Target tanggal:* 20 Januari 2027

*Cerita proyek:*
Podcast 4 episode untuk YouTube.

(Dikirim dari website Rove Creative)
```

---

## 8. Mengubah teks lain

Teks yang jarang berubah ada di file ini:

- Judul, menu, kalimat pembuka, nama founder: `index.html`
- Keterangan singkat tiap layanan (Event, Company Profile, dst.): `assets/beranda.js`

Buka filenya di GitHub, tekan **Ctrl+F** untuk mencari kalimatnya, ubah, lalu **Commit changes**. Desain (warna, ukuran huruf) ada di `assets/beranda.css` dan `assets/site.css`, sebaiknya tidak diubah kalau tidak perlu.

---

## 9. Sebelum website dipromosikan

- Cek ulang FAQ, isi paket, dan program Academy. Semuanya masih draf awal, sesuaikan dengan cara kerja Rove yang sebenarnya.
- Tampilkan karya dan logo klien hanya yang sudah diizinkan.

---

## 10. Kalau website berantakan setelah edit

Hampir selalu karena salah ketik di `konten.js`. Yang paling sering:

- Lupa koma setelah `}` atau setelah sebuah isian
- Ada tanda kutip `"` di dalam teks. Ganti dengan kutip miring `“ ”` atau kutip tunggal `' '`
- Kurung `[ ]` atau `{ }` tidak ditutup

Cara cepat memperbaiki: buka `konten.js` di GitHub → klik **History** → buka perubahan terakhir untuk melihat apa yang berubah, lalu perbaiki atau kembalikan.

Selama `konten.js` error, bagian utama website (layar pembuka, tentang, cara kerja, kontak, tombol WhatsApp) tetap tampil. Foto About Us dan FAQ disembunyikan, sedangkan kartu paket dan program Academy diganti ajakan bertanya lewat WhatsApp, sampai filenya diperbaiki.

---

## 11. Domain rovecreative.id

- Nama domain disimpan di file **`CNAME`** (isinya hanya `rovecreative.id`). Jangan dihapus, karena tanpa file ini website kembali ke alamat lama.
- Pengaturan DNS ada di panel registrar tempat domain dibeli:

| Tipe | Host/Nama | Nilai |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | rovecreative.github.io |
| TXT | `_github-pages-challenge-rovecreative` | kode verifikasi dari GitHub (biarkan tetap ada) |

- **Perpanjang domain tepat waktu.** Kalau domain kedaluwarsa, website tidak bisa dibuka dan nama domain bisa dibeli orang lain. Aktifkan perpanjangan otomatis di registrar kalau tersedia.
- Kalau suatu saat pindah ke domain lain: ganti isi `CNAME`, lalu ganti semua `https://rovecreative.id/` di bagian atas `index.html`, `production.html`, dan `academy.html`, di `assets/site.js` (data untuk mesin pencari), juga di `robots.txt` dan `sitemap.xml`.

---

## 12. Melihat jumlah pengunjung

Statistik pengunjung memakai **Cloudflare Web Analytics** (gratis, tanpa cookie).

1. Buka https://dash.cloudflare.com dan masuk dengan akun Google **studiosrove@gmail.com**
2. Menu kiri: **Analytics & Logs → Web Analytics** (di tampilan baru: **Observability → Analytics → Web analytics**), lalu klik **rovecreative.id**
3. Pilih rentang waktu di kanan atas (24 jam, 7 hari, 30 hari)

Yang terlihat: jumlah kunjungan dan halaman dilihat, halaman paling populer, asal pengunjung (*Referer*: Instagram, TikTok, Google, dll), negara, dan perangkat.

Kode penghitungnya ada di bagian bawah `index.html` (komentar "Cloudflare Web Analytics"), dan hanya menghitung kunjungan di rovecreative.id. Jangan dihapus.

---

## 13. Dapur: siapa saja yang klik Beli

Di halaman Production dan Academy, tombol paket/program membuka formulir singkat (nama, WhatsApp, email). Setelah diisi, datanya tersimpan ke spreadsheet **Rove Creative — Dapur** di Google Drive studiosrove@gmail.com, lalu pengunjung diarahkan ke link pembayaran (kalau `bayar`/`link` diisi) atau ke WhatsApp.

- Tab **Pesanan**: satu baris per orang yang klik Beli (waktu, nama, WhatsApp, email, produk, halaman, lanjut ke mana). Ubah kolom **Status** (Klik beli, Sudah dihubungi, Sudah bayar, Batal) setelah kamu follow-up atau mengecek dashboard Midtrans.
- Tab **Ringkasan**: jumlah klik Beli per produk, yang sudah bayar, persentase konversi, serta jumlah hari ini dan 7 hari terakhir.

Pengaturannya ada di `konten.js`, isian `dapur`. Kosongkan (`""`) untuk mematikan formulir; tombol kembali langsung ke WhatsApp/pembayaran. Kode Google Apps Script-nya disimpan sebagai cadangan di `tools/dapur-apps-script.gs`.

Setiap pengisi formulir otomatis menerima **email konfirmasi** dari studiosrove@gmail.com (pengirim tampil sebagai "Rove Creative"). Batas kirim akun Gmail biasa sekitar 100 email per hari. Kolom **Catatan** menunjukkan apakah email konfirmasi terkirim.

Hapus baris contoh bertuliskan "TES (hapus baris ini)" di tab Pesanan.

---

## 14. Video yang bisa diputar langsung di halaman

Di `konten.js` ada dua daftar:

- `videoProduction` → bagian **"Hasil produksi kami"** di halaman Production
- `videoAcademy` → bagian **"Cuplikan kelas"** di halaman Academy

Contoh isi:

```js
videoProduction: [
  { judul: "Podcast Kopi Senja Eps. 1", video: "https://youtu.be/XXXXXXXXXXX", gambar: "", deskripsi: "Podcast 2 kamera di studio." },
  { judul: "Company profile PT Contoh", video: "assets/video/compro.mp4", gambar: "assets/video/compro.jpg", deskripsi: "" },
],
```

Pengunjung klik gambar → video langsung diputar di tempat, tanpa pindah halaman. Video pertama tampil paling besar. Selama daftarnya kosong, bagian ini tidak muncul.

**Saran:** upload video ke YouTube (boleh *Unlisted*) lalu tempel link-nya. Lebih ringan dan kualitasnya menyesuaikan internet penonton. File MP4 langsung juga bisa (taruh di folder `assets/video/`), tapi upload lewat web GitHub maksimal 25 MB per file, jadi hanya cocok untuk klip pendek.
