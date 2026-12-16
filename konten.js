/* =====================================================================
   KONTEN WEBSITE ROVE CREATIVE
   ---------------------------------------------------------------------
   Semua isi yang sering berubah ada di file ini: nomor WhatsApp, link
   media sosial, video portofolio, klien, testimoni, harga, produk, FAQ.
   Ubah teks di antara tanda kutip "..." lalu klik "Commit changes".
   Website otomatis diperbarui sekitar 1–2 menit kemudian.

   ATURAN PENULISAN (supaya website tidak error):
   1. Teks selalu diapit tanda kutip "...". Kalau di dalam teks butuh
      tanda kutip, pakai kutip miring “ ” atau kutip tunggal ' '.
   2. Setiap isian diakhiri koma.
   3. Setiap item di dalam daftar [ ... ] dibungkus { ... } dan
      dipisahkan dengan koma.
   4. Isian kosong ("") atau daftar kosong [] otomatis disembunyikan
      dari website. Jadi aman dikosongkan kalau datanya belum ada.
   5. Baris yang diawali // adalah catatan, tidak tampil di website.

   Panduan lengkap + daftar materi yang perlu disiapkan: PANDUAN.md
   ===================================================================== */

window.ROVE = {

  /* 1. KONTAK --------------------------------------------------------- */
  whatsapp: "6285111356135",          // format internasional: 62 + nomor tanpa angka 0 di depan
  whatsappTampil: "0851-1135-6135",   // nomor yang ditampilkan di website
  pesanWhatsapp: "Halo Rove Creative! Saya mau diskusi proyek.", // pesan otomatis saat tombol WhatsApp diklik
  kota: "Jakarta",
  email: "",                          // opsional, contoh: "halo@rovecreative.id"
  instagram: "https://www.instagram.com/rovecreative_/",
  tiktok: "https://www.tiktok.com/@rovecreativee_",
  youtube: "",                        // opsional: link channel YouTube

  /* 2. KALIMAT PENGUAT DI BAWAH TOMBOL WHATSAPP (opsional) ------------- */
  // Isi hanya kalau memang benar, contoh: "Konsultasi pertama gratis."
  catatanTombol: "",

  /* 3. SHOWREEL ------------------------------------------------------- */
  // Video 60–90 detik berisi cuplikan karya terbaik.
  // Kalau diisi, tombol "Tonton showreel" muncul di layar pembuka website.
  showreel: "",

  /* 4. PORTOFOLIO VIDEO ------------------------------------------------ */
  // Item pertama tampil paling besar, jadi taruh karya terbaik di atas.
  // kategori : "Production", "Cinema & Post", atau "Academy"
  // video    : link YouTube / YouTube Shorts / Vimeo / Google Drive /
  //            Instagram Reels / TikTok / file .mp4 di folder assets.
  //            Kosongkan kalau belum ada: kartu tampil sebagai foto biasa.
  // gambar   : thumbnail (rasio 16:9, misalnya 1280x720 piksel).
  //            Boleh dikosongkan untuk video YouTube, thumbnail diambil otomatis.
  // klien, tahun, deskripsi : opsional.
  portofolio: [
    {
      judul: "Di balik layar bersama tim",
      kategori: "Cinema & Post",
      video: "",
      gambar: "assets/cine3.jpg",
      klien: "",
      tahun: "",
      deskripsi: ""
    },
    {
      judul: "Color grading & editing",
      kategori: "Cinema & Post",
      video: "",
      gambar: "assets/edit.jpg",
      klien: "",
      tahun: "",
      deskripsi: "Mengolah warna dan ritme supaya footage terasa sinematik."
    },
    {
      judul: "Konten Reels & TikTok",
      kategori: "Production",
      video: "",
      gambar: "assets/content.jpg",
      klien: "",
      tahun: "",
      deskripsi: "Video pendek dengan hook yang menahan penonton sejak detik pertama."
    },
    {
      judul: "Sesi pengambilan gambar",
      kategori: "Production",
      video: "",
      gambar: "assets/cine2.jpg",
      klien: "",
      tahun: "",
      deskripsi: ""
    },
    {
      judul: "Webinar Siap Ngonten",
      kategori: "Academy",
      video: "",
      gambar: "assets/edu.jpg",
      klien: "",
      tahun: "",
      deskripsi: "Berbagi cara bikin konten bersama komunitas kreator."
    },
    {
      judul: "Produksi konten di studio",
      kategori: "Production",
      video: "",
      gambar: "assets/hero.jpg",
      klien: "",
      tahun: "",
      deskripsi: "Persiapan syuting dengan lighting studio dan kamera."
    }
  ],

  /* 5. BUKTI: ANGKA, KLIEN, TESTIMONI --------------------------------- */
  // Pakai data asli saja. Bagian yang kosong tidak ditampilkan.
  angka: [
    // { nilai: "120+", label: "Video diproduksi" },
    // { nilai: "40+",  label: "Klien & brand" },
  ],
  klien: [
    // { nama: "Nama Klien", logo: "assets/klien/nama-klien.png" },  // logo opsional (PNG transparan)
  ],
  testimoni: [
    // { kutipan: "Tulis ucapan klien di sini.", nama: "Nama Klien", peran: "Jabatan, Perusahaan" },
  ],

  /* 6. CONTOH COLOR GRADING (opsional) -------------------------------- */
  // Dua gambar dari frame yang sama: sebelum dan sesudah di-grade.
  // Kalau keduanya diisi, muncul slider "geser untuk membandingkan".
  gradingSebelum: "",
  gradingSesudah: "",

  /* 7. HARGA MULAI (opsional) ----------------------------------------- */
  // Contoh: "Rp 3.500.000". Kalau kosong, tampil "Harga menyesuaikan kebutuhan proyek".
  harga: {
    production: "",
    cinema: "",
    academy: ""
  },

  /* 8. ACADEMY & PRODUK ----------------------------------------------- */
  // Item pertama tampil sebagai sorotan (kartu kuning).
  // link   : halaman pendaftaran/pembelian. Kalau kosong, tombol diarahkan ke WhatsApp.
  // gambar : opsional.
  // poin   : opsional, daftar singkat yang tampil sebagai butir.
  academy: [
    {
      judul: "Workshop AI untuk bisnis",
      deskripsi: "Belajar menyusun “tim AI” yang membantu riset, menulis naskah dan caption, membalas pelanggan, sampai merencanakan konten sebulan. Bisa untuk tim perusahaan maupun komunitas.",
      gambar: "",
      poin: ["Asisten riset", "Penulis naskah & caption", "Admin balas pelanggan", "Perencana konten"],
      link: "",
      tombol: "Tanya jadwal workshop"
    },
    {
      judul: "Pelatihan & mentoring konten",
      deskripsi: "Kelas praktis untuk individu, UMKM, dan tim marketing: menemukan ide, menulis hook, syuting dengan HP, sampai editing.",
      gambar: "",
      link: "",
      tombol: "Tanya jadwal kelas"
    },
    {
      judul: "E-book & template konten",
      deskripsi: "“Siap Ngonten dari Nol” dan “100 Template Hook Konten Video” untuk kamu yang ingin mulai bikin konten hari ini.",
      gambar: "assets/product.jpg",
      link: "",
      tombol: "Dapatkan produknya"
    }
  ],

  /* 9. FAQ -------------------------------------------------------------- */
  faq: [
    {
      tanya: "Berapa biaya produksi video di Rove Creative?",
      jawab: "Biaya menyesuaikan jenis video, durasi, jumlah lokasi, dan kebutuhan kru. Kirim brief singkat lewat WhatsApp, nanti kami kirimkan penawaran yang sesuai kebutuhanmu."
    },
    {
      tanya: "Apakah bisa syuting di luar Jakarta?",
      jawab: "Kami berbasis di Jakarta. Untuk proyek di luar kota, ceritakan lokasi dan jadwalnya lewat WhatsApp supaya kebutuhannya bisa kami hitung."
    },
    {
      tanya: "Berapa lama proses pengerjaannya?",
      jawab: "Tergantung skala proyek. Jadwal syuting dan tanggal file final disepakati di awal, sebelum produksi dimulai."
    },
    {
      tanya: "Saya sudah punya footage. Bisa hanya editing atau color grading?",
      jawab: "Bisa. Lini Cinema & Post mengerjakan editing, color grading, motion graphic, dan sound design untuk footage yang sudah kamu punya."
    },
    {
      tanya: "Workshop AI-nya cocok untuk siapa?",
      jawab: "Untuk pemilik usaha, tim marketing, dan kreator yang ingin bekerja lebih cepat dengan bantuan AI, misalnya untuk riset, menulis naskah, membalas pelanggan, dan merencanakan konten."
    },
    {
      tanya: "Bagaimana cara mulai kerja sama?",
      jawab: "Klik tombol WhatsApp atau isi brief singkat di bagian bawah halaman. Brief kamu langsung terbuka di WhatsApp kami, tinggal tekan kirim."
    }
  ]
};
