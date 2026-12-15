/* =====================================================
   PUSAT PENGATURAN WEBSITE SANSCRAPPKU_
   Ubah informasi di file ini agar mudah memperbarui web.
   Nomor WhatsApp gunakan format internasional tanpa +.
   Contoh Indonesia: 6281234567890
   ===================================================== */
const SITE_DATA = {
  storeName: "Sanscrappku_",
  whatsapp: "6281927638493",
  currency: "Rp",

  // Tambahkan atau ubah daftar layanan di bawah ini.
  services: [
    { icon: "📱", title: "HP rusak & mati total", description: "Perangkat HP rusak atau sudah tidak digunakan. Tanyakan dahulu apakah jenis dan kondisinya dapat diterima." },
    { icon: "🔧", title: "Komponen elektronik", description: "Komponen atau spare part elektronik bekas. Sertakan foto agar lebih mudah diperiksa." },
    { icon: "🧩", title: "IC & scrap elektronik", description: "IC dan material scrap elektronik tertentu. Jenis, jumlah, dan kondisinya perlu dikonfirmasi dahulu." }
  ],

  // EDIT HARGA DI SINI.
  // Contoh: { name: "IC A Grade", detail: "Per kg", price: 150000 }
  // Jika belum ingin menampilkan harga, biarkan array kosong: []
  priceList: [],

  steps: [
    { title: "Foto barang", description: "Ambil foto dari beberapa sisi. Sertakan tipe, jumlah, dan kondisi kerusakannya jika diketahui." },
    { title: "Kirim WhatsApp", description: "Kirim foto dan detail barang untuk ditanyakan apakah barang dapat ditampung." },
    { title: "Konfirmasi kesepakatan", description: "Jika sesuai, bahas penilaian, harga, dan metode penyerahan sebelum transaksi." }
  ],

  faqs: [
    { question: "Apakah semua HP rusak diterima?", answer: "Belum tentu. Kirim foto, tipe, dan kondisi HP terlebih dahulu untuk dikonfirmasi." },
    { question: "Bagaimana mengetahui harga?", answer: "Harga bergantung pada jenis, kondisi, jumlah, dan hasil pemeriksaan. Konfirmasi sebelum transaksi." },
    { question: "Bisa mengirim foto lewat WhatsApp?", answer: "Bisa. Klik tombol WhatsApp dan lampirkan foto barang pada chat." },
    { question: "Apakah harus langsung mengirim barang?", answer: "Tidak. Sepakati detail penerimaan terlebih dahulu sebelum mengirim atau menyerahkan barang." }
  ]
};
