/* =====================================================================
   KONTEN WEBSITE ROVE CREATIVE
   ---------------------------------------------------------------------
   Semua isi yang sering berubah ada di file ini: nomor WhatsApp, link
   media sosial, video portofolio, paket Production, program Academy,
   klien, testimoni, dan FAQ. Dipakai oleh ketiga halaman:
   Beranda (index.html), Production (production.html), Academy (academy.html).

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
  // Alamat "dapur" (Google Apps Script) untuk mencatat siapa saja yang klik Beli.
  // Kosongkan ("") untuk mematikan formulir pesanan.
  dapur: "https://script.google.com/macros/s/AKfycbynZ9E9zd1ecFmoge7Bcdm72L7ShiC8taZ1QoN6TzaQ5zXOBqlS7p34OuOFvlBOf3xB8g/exec",

  whatsapp: "6285111356135",          // format internasional: 62 + nomor tanpa angka 0 di depan
  whatsappTampil: "0851-1135-6135",   // nomor yang ditampilkan di website
  pesanWhatsapp: "Halo Rove Creative! Saya mau diskusi proyek.", // pesan otomatis saat tombol WhatsApp diklik
  kota: "Jakarta",
  email: "",                          // opsional, contoh: "halo@rovecreative.id"
  instagram: "https://www.instagram.com/rovecreative_/",
  tiktok: "https://www.tiktok.com/@rovecreativee_",
  youtube: "",                        // opsional: link channel YouTube

  /* 2. KALIMAT PENGUAT DI BAWAH TOMBOL WHATSAPP BERANDA (opsional) ----- */
  // Isi hanya kalau memang benar, contoh: "Konsultasi pertama gratis."
  catatanTombol: "",

  /* 3. SHOWREEL (Beranda) --------------------------------------------- */
  // Video 60–90 detik berisi cuplikan karya terbaik.
  // Kalau diisi, tombol "Tonton showreel" muncul di layar pembuka.
  showreel: "",

  /* 4. PORTOFOLIO VIDEO (Beranda) ------------------------------------- */
  // Item pertama tampil paling besar, jadi taruh karya terbaik di atas.
  // kategori : "Production" atau "Academy"
  // video    : link YouTube / YouTube Shorts / Vimeo / Google Drive /
  //            Instagram Reels / TikTok / file .mp4 di folder assets.
  //            Kosongkan kalau belum ada: kartu tampil sebagai foto biasa.
  // gambar   : thumbnail (rasio 16:9, misalnya 1280x720 piksel).
  //            Boleh dikosongkan untuk video YouTube, thumbnail diambil otomatis.
  // klien, tahun, deskripsi : opsional.
  portofolio: [
    {
      judul: "Di balik layar bersama tim",
      kategori: "Production",
      video: "",
      gambar: "assets/cine3.jpg",
      klien: "",
      tahun: "",
      deskripsi: ""
    },
    {
      judul: "Editing",
      kategori: "Production",
      video: "",
      gambar: "assets/edit.jpg",
      klien: "",
      tahun: "",
      deskripsi: "Menyusun footage jadi video yang enak ditonton sampai habis."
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

  /* VIDEO YANG BISA DIPUTAR LANGSUNG DI HALAMAN -------------------------- */
  // videoProduction → tampil di halaman Production ("Hasil produksi kami")
  // videoAcademy    → tampil di halaman Academy ("Cuplikan kelas")
  // video  : link YouTube / Shorts / Vimeo / Google Drive / Instagram Reels / TikTok,
  //          atau file MP4 di folder assets (contoh "assets/video/podcast.mp4")
  // gambar : opsional. Kosong = thumbnail YouTube diambil otomatis.
  // Video pertama tampil paling besar. Bagian ini tersembunyi selama daftarnya kosong.
  videoProduction: [
    { judul: "Intro Men's Fashion Week Universitas Terbuka", video: "https://youtu.be/kB9FeWqexF8", gambar: "assets/video/mfw-ut-tenun-baduy.jpg", deskripsi: "" },
    // { judul: "Podcast Kopi Senja Eps. 1", video: "https://youtu.be/XXXXXXXXXXX", gambar: "", deskripsi: "Podcast 2 kamera di studio." },
  ],
  videoAcademy: [
    // { judul: "Webinar AI untuk konten", video: "https://youtu.be/XXXXXXXXXXX", gambar: "", deskripsi: "" },
  ],

  /* 5. PAKET PRODUCTION (halaman Production) --------------------------- */
  // sorot: true  → paket tampil menonjol (kartu hitam).
  // tarif        → harga per jenis video. Kalau kosong, dipakai isian harga.
  // bayar        → link pembayaran Midtrans (Payment Link). Kosong = tombol membuka WhatsApp.
  paket: [
    {
      nama: "Standard",
      ringkas: "Kamera + gimbal, sudah diedit",
      deskripsi: "Direkam dengan kamera dan gimbal, lalu diedit jadi video yang siap tayang.",
      poin: [],
      tarif: [
        { jenis: "Event (1 hari)", harga: "Rp1.000.000" },
        { jenis: "Company Profile", harga: "Rp1.500.000" },
        { jenis: "Documentary", harga: "Rp2.000.000" }
      ],
      harga: "",
      bayar: "",
      tombol: "Pilih paket Standard",
      sorot: false
    },
    {
      nama: "Premium",
      ringkas: "Kamera + gimbal + drone, sudah diedit",
      deskripsi: "Semua yang ada di Standard, ditambah gambar udara dari drone dan konsep cerita.",
      poin: [],
      tarif: [
        { jenis: "Event (1 hari)", harga: "Rp2.500.000" },
        { jenis: "Company Profile", harga: "Rp3.000.000" },
        { jenis: "Documentary", harga: "Rp4.000.000" }
      ],
      harga: "",
      bayar: "",
      tombol: "Pilih paket Premium",
      sorot: true
    }
  ],

  // Tabel perbandingan: true = centang, false = silang.
  bandingkan: [
    { isi: "Kamera dan gimbal", ket: "", standard: true, premium: true },
    { isi: "Editing sampai siap tayang", ket: "Event dan Company Profile 2–3 menit, Documentary 5–10 menit", standard: true, premium: true },
    { isi: "2 kru di lokasi", ket: "Area Jakarta", standard: true, premium: true },
    { isi: "File hasil syuting", ket: "", standard: true, premium: true },
    { isi: "Drone", ket: "Selama lokasi dan cuaca mengizinkan", standard: false, premium: true },
    { isi: "Lighting dan audio", ket: "", standard: false, premium: true },
    { isi: "Konsep dan alur cerita", ket: "Untuk Company Profile dan Documentary", standard: false, premium: true },
    { isi: "Bonus video pendek", ket: "1 reels, atau trailer 1 menit untuk Documentary", standard: false, premium: true },
    { isi: "Revisi 2x", ket: "", standard: false, premium: true }
  ],
  catatanPaket: "Jumlah hari syuting disepakati di awal. Belum termasuk transport dan penginapan luar Jakarta, sewa lokasi, talent, dan voice over.",

  // Paket editing reels (halaman Production). sorot: true = kartu kuning.
  editingReels: [
    { nama: "1 video", harga: "Rp99.000", per: "", hemat: "", bayar: "", sorot: false },
    { nama: "10 video", harga: "Rp890.000", per: "Rp89.000 per video", hemat: "Hemat Rp100.000", bayar: "", sorot: false },
    { nama: "15 video", harga: "Rp1.290.000", per: "Rp86.000 per video", hemat: "Hemat Rp195.000", bayar: "", sorot: true }
  ],
  catatanReels: "Untuk video sampai 60 detik dari footage kamu. Sudah termasuk subtitle, musik, dan 1x revisi per video.",

  /* 6. CONTOH SEBELUM & SESUDAH EDITING (halaman Production, opsional) - */
  // Dua gambar dari frame yang sama: sebelum dan sesudah diedit.
  // Kalau keduanya diisi, muncul slider "geser untuk membandingkan".
  gradingSebelum: "",
  gradingSesudah: "",

  /* 7. PROGRAM ACADEMY (halaman Academy) ------------------------------- */
  // Item pertama tampil sebagai kartu kuning kalau tidak punya gambar.
  // link   : halaman pendaftaran/pembelian atau link pembayaran Midtrans. Kosong = WhatsApp.
  // langsung : true = tombol langsung membuka link tanpa formulir pemesanan.
  // gambar, poin, harga : opsional.
  academy: [
    {
      judul: "Webinar",
      deskripsi: "Kelas online untuk belajar bareng mengembangkan akun media sosialmu. Mulai dari membangun mental ngonten, memanfaatkan AI, sampai materi seru lainnya.",
      gambar: "assets/webinar.jpg",
      poin: [],
      harga: "",
      link: "",
      tombol: "Tanya jadwal webinar"
    },
    {
      judul: "Buku Digital",
      deskripsi: "E-book “Siap Ngonten dari Nol” dan “100 Template Hook Konten Video” untuk mulai bikin konten hari ini.",
      gambar: "assets/product.jpg",
      poin: [],
      harga: "",
      link: "",
      tombol: "Dapatkan bukunya"
    },
    {
      judul: "Community",
      deskripsi: "Tempat kumpul para kreator untuk berbagi ide, saling belajar, dan tumbuh bareng bersama Rove.",
      gambar: "assets/community.jpg",
      poin: [],
      harga: "",
      link: "https://lynk.id/rovestudios/70eryx4qm91m",
      langsung: true,
      ikon: "komunitas",
      tombol: "Investasi Sekarang"
    }
  ],

  /* 8. BUKTI: ANGKA, KLIEN, TESTIMONI (Beranda) ------------------------ */
  // Pakai data asli saja. Bagian yang kosong tidak ditampilkan.
  angka: [
    // { nilai: "120+", label: "Video diproduksi" },
    // { nilai: "40+",  label: "Klien & brand" },
  ],
  klien: [
    // { nama: "Nama Klien", logo: "assets/klien/nama-klien.png" },  // logo opsional (PNG transparan)
    { nama: "Universitas Terbuka", logo: "assets/klien/universitas-terbuka.png" },
  ],
  testimoni: [
    // { kutipan: "Tulis ucapan klien di sini.", nama: "Nama Klien", peran: "Jabatan, Perusahaan" },
  ],

  /* 9. FAQ (Beranda) ---------------------------------------------------- */
  faq: [
    {
      tanya: "Berapa biaya produksi video di Rove Creative?",
      jawab: "Biaya menyesuaikan paket, durasi, jumlah lokasi, dan kebutuhan kru. Kirim brief singkat lewat WhatsApp, nanti kami kirimkan penawaran yang sesuai kebutuhanmu."
    },
    {
      tanya: "Apakah bisa syuting di luar Jakarta?",
      jawab: "Kami berbasis di Jakarta. Untuk proyek di luar kota, ceritakan lokasi dan jadwalnya lewat WhatsApp supaya kebutuhannya bisa kami hitung."
    },
    {
      tanya: "Berapa lama proses pengerjaannya?",
      jawab: "Tergantung skala proyek. Jadwal syuting dan tanggal penyerahan file disepakati di awal, sebelum produksi dimulai."
    },
    {
      tanya: "Bagaimana cara mulai kerja sama?",
      jawab: "Klik tombol WhatsApp atau isi brief singkat di bagian bawah halaman. Brief kamu langsung terbuka di WhatsApp kami, tinggal tekan kirim."
    }
  ]
};
