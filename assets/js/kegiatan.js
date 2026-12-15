/* ============================================================
   Data kegiatan KKN Temu Rasa 2026
   Edit di file ini untuk mengganti isi halaman detail galeri.
   ============================================================ */
var KEGIATAN = [
  {
    id: 1,
    judul: "Rumah Belajar Temu Rasa",
    kategori: "Pendidikan",
    tanggal: "Desember 2026",
    lokasi: "Desa Banglarangan",
    gambar: "images/galeri-1.svg",
    alt: "Anak-anak belajar bersama mahasiswa KKN",
    deskripsi: [
      "Rumah Belajar Temu Rasa adalah ruang belajar sore untuk anak-anak Desa Banglarangan. Bersama mahasiswa KKN, mereka belajar membaca, menulis, dan berhitung dengan cara yang menyenangkan.",
      "Selain pelajaran dasar, kegiatan ini diisi dengan cerita, permainan edukatif, dan latihan kreativitas. Tujuannya sederhana: membuat anak-anak merasa bahwa belajar adalah hal yang seru.",
      "Kegiatan berlangsung rutin selama masa pengabdian dan terbuka untuk semua anak di lingkungan sekitar posko."
    ]
  },
  {
    id: 2,
    judul: "Posyandu Sehat Bersama",
    kategori: "Kesehatan",
    tanggal: "Desember 2026",
    lokasi: "Desa Kebagusan",
    gambar: "images/galeri-2.svg",
    alt: "Kegiatan posyandu bersama ibu-ibu dan balita",
    deskripsi: [
      "Mahasiswa KKN membantu jalannya kegiatan posyandu di Desa Kebagusan, mulai dari pendataan, penimbangan, hingga penyuluhan gizi untuk ibu dan balita.",
      "Selain mendampingi kader posyandu, tim juga berbagi informasi sederhana tentang pola hidup sehat, pentingnya gizi seimbang, dan kebersihan lingkungan.",
      "Kegiatan ini menjadi kesempatan belajar langsung tentang bagaimana pelayanan kesehatan desa berjalan sehari-hari."
    ]
  },
  {
    id: 3,
    judul: "UMKM Naik Kelas",
    kategori: "Ekonomi",
    tanggal: "Desember 2026",
    lokasi: "Desa Banglarangan",
    gambar: "images/galeri-3.svg",
    alt: "Pendampingan produk UMKM desa",
    deskripsi: [
      "Tim KKN mendampingi pelaku UMKM desa untuk mempercantik kemasan, memotret produk, dan memasarkan dagangan lewat media sosial.",
      "Mulai dari memberi nama produk yang mudah diingat, membuat foto yang menarik, sampai menulis caption sederhana — semuanya dikerjakan bersama warga.",
      "Harapannya, produk lokal Desa Banglarangan bisa lebih dikenal dan penjualannya ikut meningkat."
    ]
  },
  {
    id: 4,
    judul: "Ngaji & Kajian Rutin",
    kategori: "Keagamaan",
    tanggal: "Desember 2026",
    lokasi: "Desa Kebagusan",
    gambar: "images/galeri-4.svg",
    alt: "Kegiatan ngaji bersama anak-anak dan warga",
    deskripsi: [
      "Kegiatan keagamaan menjadi salah satu rutinitas yang paling hangat selama KKN. Setiap sore, anak-anak berkumpul untuk mengaji bersama.",
      "Selain ngaji, tim juga mengadakan kajian ringan bersama warga dengan tema-tema sederhana yang dekat dengan kehidupan sehari-hari.",
      "Momen ini menjadi cara kami untuk lebih dekat dengan masyarakat sekaligus belajar banyak dari kearifan warga desa."
    ]
  },
  {
    id: 5,
    judul: "Desa Bersih & Hijau",
    kategori: "Lingkungan",
    tanggal: "Januari 2027",
    lokasi: "Desa Banglarangan & Kebagusan",
    gambar: "images/galeri-5.svg",
    alt: "Kerja bakti membersihkan lingkungan desa",
    deskripsi: [
      "Bersama warga, tim KKN mengadakan kerja bakti membersihkan jalan, saluran air, dan area fasilitas umum di kedua desa.",
      "Kegiatan dilanjutkan dengan penanaman bibit dan edukasi sederhana tentang pengelolaan sampah rumah tangga.",
      "Kami percaya lingkungan yang bersih bukan hanya tanggung jawab satu pihak, tapi hasil gotong royong semua warga."
    ]
  },
  {
    id: 6,
    judul: "Dokumentasi & Publikasi",
    kategori: "Media",
    tanggal: "Desember 2026 — Januari 2027",
    lokasi: "Desa Banglarangan & Kebagusan",
    gambar: "images/galeri-6.svg",
    alt: "Tim media saat mendokumentasikan kegiatan",
    deskripsi: [
      "Di balik setiap kegiatan, ada tim yang sibuk merekam momen, mengambil foto, dan menyusun cerita untuk dibagikan lewat Instagram dan TikTok kelompok.",
      "Semua dokumentasi ini diharapkan menjadi kenangan sekaligus bukti perjalanan pengabdian KKN Temu Rasa 2026.",
      "Halaman galeri ini akan terus diperbarui seiring berjalannya kegiatan di desa."
    ]
  }
];

/* ---------- Render halaman detail ---------- */
(function () {
  'use strict';

  if (!document.getElementById('kegiatan-judul')) return;

  var params = new URLSearchParams(window.location.search);
  var id = parseInt(params.get('id'), 10);
  var index = -1;

  for (var i = 0; i < KEGIATAN.length; i++) {
    if (KEGIATAN[i].id === id) { index = i; break; }
  }

  var errorEl = document.getElementById('kegiatan-error');
  var articleEl = document.getElementById('kegiatan-article');
  var navEl = document.getElementById('kegiatan-nav');

  if (index === -1) {
    if (errorEl) errorEl.hidden = false;
    if (articleEl) articleEl.hidden = true;
    if (navEl) navEl.hidden = true;
    return;
  }

  var data = KEGIATAN[index];
  var img = document.getElementById('kegiatan-img');
  img.src = data.gambar;
  img.alt = data.alt || data.judul;

  document.getElementById('kegiatan-kategori').textContent = data.kategori;
  document.getElementById('kegiatan-lokasi').textContent = data.lokasi;
  document.getElementById('kegiatan-judul').textContent = data.judul;
  document.getElementById('kegiatan-meta').textContent = data.tanggal;

  var body = document.getElementById('kegiatan-body');
  data.deskripsi.forEach(function (paragraf) {
    var p = document.createElement('p');
    p.textContent = paragraf;
    body.appendChild(p);
  });

  document.title = data.judul + ' — KKN Temu Rasa 2026';

  var prev = KEGIATAN[(index - 1 + KEGIATAN.length) % KEGIATAN.length];
  var next = KEGIATAN[(index + 1) % KEGIATAN.length];

  var prevLink = document.getElementById('kegiatan-prev');
  var nextLink = document.getElementById('kegiatan-next');
  prevLink.href = 'kegiatan.html?id=' + prev.id;
  nextLink.href = 'kegiatan.html?id=' + next.id;
  document.getElementById('kegiatan-prev-judul').textContent = prev.judul;
  document.getElementById('kegiatan-next-judul').textContent = next.judul;
})();
