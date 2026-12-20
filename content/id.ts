import type { Dictionary } from "./types";

export const id: Dictionary = {
  metaDescription:
    "Software engineer dan penulis. Catatan tentang membangun untuk web, pengalaman developer, dan belajar di depan publik.",
  bio: [
    "Saya M Rizal Rifa'i, software engineer yang membangun untuk web. Saya suka alat kecil, antarmuka yang jelas, dan software yang melakukan satu hal dengan baik.",
    "Ini tempat saya menyimpan catatan dan tulisan yang lebih panjang. Semuanya teks biasa dan sengaja dibuat cepat.",
  ],
  notesHeading: "Catatan",
  blogHeading: "Tulisan",
  notes: [
    {
      slug: "beliefs",
      title: "Hal-hal yang saya yakini",
      paragraphs: [
        "Sederhana mengalahkan pintar. Software terbaik adalah software yang bisa dipahami orang, diubah, dan dipercaya.",
        "Sebagian besar nilainya ada di bagian yang membosankan: nama yang jelas, error yang jujur, dan test yang mendeskripsikan perilaku.",
      ],
    },
    {
      slug: "developer-experience",
      title: "Pengalaman developer",
      paragraphs: [
        "Pengalaman developer yang baik adalah soal menghilangkan friksi: umpan balik cepat, error yang jelas, dan default yang sulit salah.",
        "Ini juga bentuk empati. Setiap sudut tajam yang dibiarkan di sebuah alat adalah pajak kecil yang dibayar semua orang yang memakainya.",
      ],
    },
    {
      slug: "personal-software",
      title: "Software personal",
      paragraphs: [
        "Software paling menarik sering kali dibuat untuk satu orang saja: script yang menghemat sepuluh menit sehari, halaman yang hanya kamu baca.",
        "Alat personal adalah tempat kamu bisa bereksperimen tanpa roadmap, dan sering jadi asal ide-ide terbaik.",
      ],
    },
    {
      slug: "linux-experience",
      title: "Pengalaman menggunakan Linux",
      paragraphs: [
        "Linux sudah jadi sistem operasi harian saya. Yang paling saya suka: tidak ada yang disembunyikan. Kalau ada yang rusak, saya bisa baca log, cari konfigurasinya, dan perbaiki sendiri.",
        "Alur kerja berbasis terminal membuat saya cepat. Package manager yang baik, beberapa dotfile, dan window manager tiling sudah cukup untuk sebagian besar kebutuhan.",
        "Kekurangannya adalah godaan untuk mengutak-atik. Gampang menghabiskan satu malam untuk menyetel konfigurasi daripada bekerja, jadi saya berusaha menjaga setup tetap membosankan dan mudah direproduksi.",
      ],
    },
    {
      slug: "coffee-tea-water",
      title: "Kopi, teh, atau air putih",
      paragraphs: [
        "Kopi untuk berpikir, teh untuk menenangkan diri, air putih untuk mengingat bahwa saya manusia dan bukan mesin.",
        "Pagi tanpa kopi biasanya berakhir dengan commit yang isinya cuma \"fix\".",
        "Teh saya pilih saat membaca kode orang lain: lebih tenang, lebih sabar. Air putih adalah minuman di antaranya: setelah kopi ketiga dan sebelum kopi keempat.",
      ],
    },
    {
      slug: "critical-and-realistic",
      title: "Pemikir kritis, realistis",
      paragraphs: [
        "Saya cenderung mempertanyakan hal sebelum menerimanya. Bukan karena ingin terlihat pintar, tapi karena ide yang tidak diuji biasanya mahal biayanya nanti.",
        "Realistis bagi saya bukan berarti pesimis. Ini soal membedakan apa yang saya harapkan dengan apa yang sebenarnya terjadi, lalu mengambil keputusan dari sana.",
        "Praktisnya: cari bukti dulu, pisahkan fakta dari asumsi, dan siapkan rencana untuk kemungkinan yang tidak menyenangkan. Setelah itu baru boleh optimis.",
      ],
    },
  ],
  posts: [
    {
      slug: "hello-world",
      title: "Halo, dunia",
      date: "2026-08-01",
      summary: "Kenapa akhirnya saya mulai menuliskan sesuatu.",
      paragraphs: [
        "Ini tulisan pertama di situs ini. Sudah lama saya ingin lebih sering menulis, dan situs statis kecil terasa seperti cara paling ringan untuk memulai.",
        "Rencananya sederhana: catatan pendek saat belajar sesuatu, dan esai lebih panjang kalau idenya memang butuh ruang. Tanpa jadwal, tanpa popup newsletter.",
      ],
    },
    {
      slug: "why-minimal-websites",
      title: "Kenapa situs saya sengaja membosankan",
      date: "2026-07-18",
      summary: "Tanpa animasi, tanpa popup, hanya teks.",
      paragraphs: [
        "Situs pribadi tidak perlu seperti peluncuran produk. Teks, tautan, dan font yang nyaman dibaca sudah cukup untuk bilang siapa saya dan apa yang sedang saya pikirkan.",
        "Membosankan juga berarti cepat, aksesibel, dan mudah dirawat. Saya lebih memilih menghabiskan waktu untuk menulis daripada menyetel animasi.",
      ],
    },
    {
      slug: "learning-in-public",
      title: "Belajar di depan publik",
      date: "2026-11-02",
      summary: "Menulis sebagai cara berpikir jernih.",
      paragraphs: [
        "Menulis memaksa kamu menyadari apa yang sebenarnya belum kamu pahami. Paragraf yang kabur biasanya adalah ide yang kabur.",
        "Mempublikasikannya membuat sedikit tidak nyaman, dan justru itu yang membuatnya bekerja. Tujuannya bukan selalu benar, tapi siap dikoreksi.",
      ],
    },
    {
      slug: "running-a-game-server",
      title: "Dua tahun mengelola server game",
      date: "2026-12-20",
      summary: "Apa yang saya pelajari tentang operasional dan orang dari mengelola server privat selama dua tahun.",
      paragraphs: [
        "Selama kurang lebih dua tahun saya mengelola server game privat. Mulai dari iseng mengundang beberapa teman, lama-lama jadi tempat yang dipakai banyak orang setiap hari.",
        "Kerjaannya bukan cuma menyalakan server. Ada update, konfigurasi, backup, debugging tengah malam, menangani pemain yang bermasalah, dan menjaga komunitas tetap hidup. Saya belajar bahwa uptime itu soal detail kecil yang berulang: backup yang benar, log yang terbaca, dan perubahan satu per satu.",
        "Yang paling berkesan bukan bagian teknisnya, tapi orangnya. Saya melihat bagaimana komunitas tumbuh, kenapa aturan harus jelas, dan bagaimana satu keputusan kecil bisa mengubah suasana seluruh server.",
        "Setelah dua tahun saya berhenti. Bukan karena bosan, tapi karena waktunya harus pindah. Pengalaman itu yang membuat saya nyaman dengan Linux, troubleshooting, dan tanggung jawab operasional.",
      ],
    },
  ],
  footer: "Dibuat dengan Next.js",
  back: "← Kembali",
};
