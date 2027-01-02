/* =====================================================================
   KONTEN WEBSITE ROVE CREATIVE
   ---------------------------------------------------------------------
   Semua isi yang sering berubah ada di file ini: nomor WhatsApp, link
   media sosial, video portofolio, paket Production, program Academy,
   klien, testimoni, dan FAQ. Dipakai oleh website satu halaman (index.html).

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

  /* 4. FOTO KEGIATAN (halaman About Us) ------------------------------- */
  // gambar: file di folder assets. deskripsi: opsional.
  fotoAbout: [
    { judul: "Di balik layar bersama tim", gambar: "assets/cine3.jpg", deskripsi: "" },
    { judul: "Editing", gambar: "assets/edit.jpg", deskripsi: "Menyusun footage jadi video yang enak ditonton sampai habis." },
    { judul: "Sesi pengambilan gambar", gambar: "assets/cine2.jpg", deskripsi: "" },
    { judul: "Produksi konten di studio", gambar: "assets/hero.jpg", deskripsi: "Persiapan syuting dengan lighting studio dan kamera." }
  ],

  /* VIDEO YANG BISA DIPUTAR LANGSUNG DI HALAMAN -------------------------- */
  // videoProduction → tampil di halaman Production ("Hasil produksi kami")
  // videoAcademy    → tampil di halaman Academy ("Cuplikan kelas")
  // video  : link YouTube / Shorts / Vimeo / Google Drive / Instagram Reels / TikTok,
  //          atau file MP4 di folder assets (contoh "assets/video/podcast.mp4")
  // gambar : opsional. Kosong = thumbnail YouTube diambil otomatis.
  // Video landscape dan portrait (Shorts / Reels) otomatis dipisah.
  // Bagian ini tersembunyi selama daftarnya kosong.
  // judulVideo: false = judul tidak ditulis di bawah video (tetap diisi untuk pembaca layar).
  judulVideo: false,
  videoProduction: [
    { judul: "Intro Men's Fashion Week Universitas Terbuka", video: "https://youtu.be/kB9FeWqexF8", gambar: "assets/video/mfw-ut-tenun-baduy.jpg", deskripsi: "" },
    { judul: "Melangkah Tanpa Arah\nKeselamatan Tunanetra Terabaikan", video: "https://youtu.be/vW5qn7Reoe8", gambar: "https://i.ytimg.com/vi/vW5qn7Reoe8/maxresdefault.jpg", deskripsi: "" },
    { judul: "Ukuran Asli Peta Dunia", video: "https://youtube.com/shorts/Ypk4_1mCUog", gambar: "https://i.ytimg.com/vi/Ypk4_1mCUog/oar2.jpg", deskripsi: "" },
    { judul: "Sensor Film", video: "https://www.youtube.com/shorts/HnAUcgTfKgY", gambar: "https://i.ytimg.com/vi/HnAUcgTfKgY/oar2.jpg", deskripsi: "" },
    { judul: "Tiga efek Capcut yang bikin videomu lebih aesthetic", video: "https://www.youtube.com/shorts/qFD0slnpxhw", gambar: "https://i.ytimg.com/vi/qFD0slnpxhw/oar2.jpg", deskripsi: "" },
    { judul: "Alur Film", video: "https://www.youtube.com/shorts/PuICDOlHOqo", gambar: "https://i.ytimg.com/vi/PuICDOlHOqo/oar2.jpg", deskripsi: "" },
    { judul: "Pimple Patch", video: "https://www.youtube.com/shorts/_dilOpO-SG8", gambar: "https://i.ytimg.com/vi/_dilOpO-SG8/oar2.jpg", deskripsi: "" },
    { judul: "Editing Motion Graphic", video: "https://www.youtube.com/shorts/1CA5fNNshmU", gambar: "https://i.ytimg.com/vi/1CA5fNNshmU/oar2.jpg", deskripsi: "" },
    // { judul: "Podcast Kopi Senja Eps. 1", video: "https://youtu.be/XXXXXXXXXXX", gambar: "", deskripsi: "Podcast 2 kamera di studio." },
  ],
  videoAcademy: [
    // { judul: "Webinar AI untuk konten", video: "https://youtu.be/XXXXXXXXXXX", gambar: "", deskripsi: "" },
  ],

  /* 5. PAKET PRODUCTION (bagian Production) --------------------------- */
  // sorot: true  → paket tampil menonjol (kartu hitam).
  // tarif        → harga per jenis video. Kalau kosong, dipakai isian harga.
  // bayar        → link pembayaran Midtrans (Payment Link). Kosong = tombol membuka WhatsApp.
  paket: [
    {
      nama: "Standard",
      ringkas: "",
      deskripsi: "",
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
      ringkas: "",
      deskripsi: "",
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

  // Tabel perbandingan: true = centang, false = silang, teks (misal "2x") = tampil apa adanya.
  bandingkan: [
    { isi: "Peralatan lengkap", ket: "", standard: true, premium: true },
    { isi: "Editing", ket: "", standard: true, premium: true },
    { isi: "Video high quality", ket: "", standard: true, premium: true },
    { isi: "Konsep dan alur cerita", ket: "", standard: false, premium: true },
    { isi: "Bonus", ket: "", standard: false, premium: true },
    { isi: "Revisi", ket: "", standard: "2x", premium: "4x" }
  ],
  catatanPaket: "Jumlah hari syuting disepakati di awal. Belum termasuk transport dan penginapan luar Jakarta, sewa lokasi, talent, dan voice over.",

  // Paket editing reels (bagian Production). sorot: true = terpilih lebih dulu.
  editingReels: [
    { nama: "1 video", harga: "Rp99.000", per: "", hemat: "", bayar: "", sorot: true },
    { nama: "10 video", harga: "Rp890.000", per: "", hemat: "", bayar: "", sorot: false },
    { nama: "15 video", harga: "Rp1.290.000", per: "", hemat: "", bayar: "", sorot: false }
  ],
  catatanReels: "Untuk video sampai 60 detik dari footage kamu. Sudah termasuk subtitle, musik, dan 1x revisi per video.",

  /* 6. CONTOH SEBELUM & SESUDAH EDITING (tidak dipakai di versi satu halaman) - */
  // Dua gambar dari frame yang sama: sebelum dan sesudah diedit.
  // Kalau keduanya diisi, muncul slider "geser untuk membandingkan".
  gradingSebelum: "",
  gradingSesudah: "",

  /* 7. PROGRAM ACADEMY (bagian Academy) ------------------------------- */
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
    { nama: "The Conversation", logo: "assets/klien/the-conversation.png" },
    { nama: "Universitas Multimedia Nusantara (UMN)", logo: "assets/klien/umn.png" },
    { nama: "Kaniki Action Partner", logo: "assets/klien/kaniki.png" },
  ],
  testimoni: [
    // { kutipan: "Tulis ucapan klien di sini.", nama: "Nama Klien", peran: "Jabatan, Perusahaan" },
  ],

  // Ucapan peserta webinar (berjalan ke samping di bagian Rove Academy).
  testimoniWebinar: [
    "Webinar ini bagus sekali untuk orang-orang yang ingin mulai jadi konten kreator. Penjelasan sistematis, narasumber dan host juga ramah dan terbuka, gaya pembawaan materinya sangat interaktif. 2 jam beneran nggak kerasa.",
    "Pematerinya luar biasa dan sangat keren.",
    "Menambah motivasi untuk bisa/mau belajar dan mencoba “ngonten”.",
    "Menurutku yang bagus dari webinar hari ini cara penyampaian/cara ngomong kakak sih, soalnya apa yang tadi dijelaskan itu langsung nyambung dan cara bicaranya mudah dipahami, jadi ngebuat kita nggak bosen. Sekian dari saya, terima kasih.",
    "Materi yang disampaikan sangat menarik dan bermanfaat.",
    "Secara keseluruhan sudah baik dalam hal materi dan penyampaiannya.",
    "Bagus menurutku, soalnya sabar untuk menjawab seluruh pertanyaan peserta. Berdaginggg banget. Semoga ke depannya lebih seruuu.",
    "Menambah wawasan cara menjadi content creator yang terarah.",
    "Sangat bagus dan bermanfaat untuk setiap orang yang ingin memulai mengonten dari awal.",
    "Webinarnya sangat seru dan menarik, dimulai dari penyampaian materi, isi webinar sangat bermanfaat, dan sebagai pemateri Kak Roychins menyampaikan dan menjawab semua pertanyaan peserta dengan sangat jelas. Semoga bisa bertemu lagi di webinar selanjutnya.",
    "Sangat membantu dan menginspirasi, sehingga banyak ilmu yang bisa diambil.",
    "Dari segi menjawab semua pertanyaan komentator, materi yang dijelaskan baik dan lugas.",
    "Ilmu dan wawasan baru: mendapatkan materi langsung dari pembicara ahlinya.",
    "Materinya bagus buat saya yang mau mengawali konten, apalagi waktu materi kalender konten biar konsisten dan sistem target juga, biar semangat ngonten dan rajin.",
    "Memberikan berbagai cara untuk bikin konten dan tidak monoton, jadi ikuti algoritma.",
    "Webinar ini sangat bermanfaat untuk saya, dan terima kasih untuk Kak Roychins.",
    "Menurut saya webinar ini sudah bagus, tapi lebih bagus lagi kalau sering diadakan webinar seperti ini, misal 2 bulan sekali.",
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
