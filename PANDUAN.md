# Panduan mengisi website Rove Creative

Semua isi yang sering berubah (nomor WhatsApp, video portofolio, klien, testimoni, harga, produk, FAQ) ada di satu file: **`konten.js`**. Kamu tidak perlu menyentuh kode website.

Website: https://rovecreative.id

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
| 1 | **Showreel 60–90 detik** | Tombol "Tonton showreel" di layar pembuka dan portofolio | Upload ke YouTube (boleh *Unlisted*), isi di `showreel` |
| 2 | **6–9 video portofolio terbaik** | Bagian Portofolio | Minimal 2 per lini: Production, Cinema & Post, Academy. Taruh yang terbaik paling atas, karena item pertama tampil paling besar |
| 3 | Thumbnail tiap video | Kartu portofolio | 1280×720 px, JPG, di bawah 300 KB. Boleh dikosongkan untuk video YouTube (diambil otomatis) |
| 4 | Nama klien & tahun proyek | Kartu portofolio | Hanya kalau klien mengizinkan |
| 5 | **2–3 testimoni klien** | Bagian "Kata klien kami" | Kutipan asli + nama + jabatan/perusahaan, dengan izin |
| 6 | Logo klien | Strip "Dipercaya oleh" di bawah layar pembuka | PNG latar transparan, tinggi sekitar 100 px. Tanpa logo pun bisa, cukup nama |
| 7 | Angka nyata | Bagian Tentang | Contoh: jumlah video diproduksi, klien, peserta kelas. Jangan dikira-kira |
| 8 | Harga mulai per lini (opsional) | Bagian Layanan | Contoh `"Rp 3.500.000"` |
| 9 | Link pendaftaran/pembelian | Bagian Academy | E-book, template, workshop. Kalau kosong, tombol diarahkan ke WhatsApp |
| 10 | 1 pasang frame sebelum & sesudah color grading | Slider "Lihat bedanya color grading" | Dua gambar dari frame yang sama, ukuran sama (misal 1600×900) |
| 11 | Email bisnis, channel YouTube (opsional) | Footer | |
| 12 | Kalimat penguat tombol (opsional) | Di bawah tombol WhatsApp utama | Contoh `"Konsultasi pertama gratis."`, isi hanya kalau memang benar |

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
  kategori: "Production",
  video: "https://youtu.be/XXXXXXXXXXX",
  gambar: "assets/portofolio/aftermovie-seminar.jpg",
  klien: "Universitas Contoh",
  tahun: "2026",
  deskripsi: "Aftermovie 2 menit, multi-kamera, dengan color grading."
},
```

Kategori harus salah satu dari: `"Production"`, `"Cinema & Post"`, `"Academy"` (penulisan harus sama persis supaya filter berfungsi).

---

## 5. Cara upload gambar, logo, atau video kecil

1. Di GitHub, buka folder **`assets`**
2. Klik **Add file → Upload files**, lalu seret filenya
3. Beri nama huruf kecil tanpa spasi, pakai tanda `-` (contoh: `aftermovie-seminar.jpg`)
4. Klik **Commit changes**
5. Tulis lokasinya di `konten.js`, contoh: `gambar: "assets/aftermovie-seminar.jpg"`

Untuk merapikan, kamu boleh membuat subfolder dengan mengetik `portofolio/` atau `klien/` di depan nama file saat upload.

---

## 6. Nomor WhatsApp

Ada di bagian paling atas `konten.js`:

```js
whatsapp: "6285111356135",          // 62 + nomor tanpa angka 0 di depan
whatsappTampil: "0851-1135-6135",   // yang terlihat di website
pesanWhatsapp: "Halo Rove Creative! Saya mau diskusi proyek.",
```

Semua tombol WhatsApp, formulir brief, dan tombol mengambang di pojok kanan bawah otomatis memakai nomor ini.

Formulir **Brief singkat** menyusun pesan seperti ini, lalu membuka WhatsApp. Calon klien tinggal menekan kirim:

```
Halo Rove Creative! Saya mau diskusi proyek.

*Nama:* Sinta
*Brand/usaha:* Kopi Senja
*Layanan:* Production, Cinema & Post
*Jenis proyek:* Podcast / video talk
*Perkiraan budget:* Rp 5–15 juta
*Target tanggal:* 20 Januari 2027

*Cerita proyek:*
Podcast 4 episode untuk YouTube.

(Dikirim dari website Rove Creative)
```

---

## 7. Mengubah teks lain

Teks yang jarang berubah (deskripsi layanan, cara kerja, tentang kami) ada di `index.html`. Buka file itu di GitHub, tekan **Ctrl+F** untuk mencari kalimatnya, ubah, lalu **Commit changes**.

---

## 8. Sebelum website dipromosikan

- Cek ulang FAQ, isi layanan, dan "Cocok untuk". Semuanya masih draf awal, sesuaikan dengan cara kerja Rove yang sebenarnya.
- Tampilkan karya dan logo klien hanya yang sudah diizinkan.
- Foto portofolio yang sekarang adalah foto dari profil perusahaan. Ganti dengan thumbnail video asli begitu link videonya siap.

---

## 9. Kalau website berantakan setelah edit

Hampir selalu karena salah ketik di `konten.js`. Yang paling sering:

- Lupa koma setelah `}` atau setelah sebuah isian
- Ada tanda kutip `"` di dalam teks. Ganti dengan kutip miring `“ ”` atau kutip tunggal `' '`
- Kurung `[ ]` atau `{ }` tidak ditutup

Cara cepat memperbaiki: buka `konten.js` di GitHub → klik **History** → buka perubahan terakhir untuk melihat apa yang berubah, lalu perbaiki atau kembalikan.

Selama `konten.js` error, bagian utama website (layanan, cara kerja, tentang, kontak, tombol WhatsApp) tetap tampil. Yang tersembunyi hanya portofolio, Academy, dan FAQ, sampai filenya diperbaiki.

---

## 10. Domain rovecreative.id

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

- **Perpanjang domain setiap tahun.** Kalau domain kedaluwarsa, website tidak bisa dibuka dan nama domain bisa dibeli orang lain. Aktifkan perpanjangan otomatis di registrar kalau tersedia.
- Kalau suatu saat pindah ke domain lain: ganti isi `CNAME`, lalu di `index.html` ganti semua `https://rovecreative.id/` (ada di bagian atas file dan di bagian data untuk mesin pencari), juga di `robots.txt` dan `sitemap.xml`.
