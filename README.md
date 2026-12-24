# KKN Temu Rasa 2026 — Website Portofolio

Website resmi kelompok KKN **Temu Rasa 2026** STAIMI Jakarta
di Desa Banglarangan & Kebagusan, Pemalang, Jawa Tengah.

Dibuat statis (HTML + CSS + JS, tanpa build tool) — tinggal push, langsung online.

---

## Struktur

```
.
├── index.html              # Beranda
├── kegiatan.html           # Halaman detail kegiatan (galeri)
├── assets/
│   ├── css/style.css       # Design system + dark mode
│   └── js/
│       ├── main.js         # Interaksi (menu, tema, animasi)
│       └── kegiatan.js     # Data + render halaman detail kegiatan
├── images/
│   ├── logo.jpg            # Logo kelompok
│   ├── tim/*.jpg           # Foto 9 anggota
│   └── galeri/*.svg        # Placeholder foto mingguan (4 minggu × 4 foto)
└── README.md
```

---

## Jalankan lokal

```bash
python3 -m http.server 8000
# buka http://localhost:8000
```

---

## Deploy ke GitHub Pages

Situs sudah live di **https://kkn-temurasa26.github.io/**

- Repo: `kkn-temurasa26/kkn-temurasa26.github.io` (organisasi `kkn-temurasa26`)
- Branch: `main`, folder root
- Repo harus tetap **publik** agar GitHub Pages gratis tetap aktif

Setiap perubahan konten cukup di-commit lalu push — Pages rebuild otomatis ±1–2 menit:

```bash
git add .
git commit -m "Update konten"
git push origin main
```

Cek status build di: **Actions** pada repo GitHub.

---

## Yang perlu diganti

| Lokasi | Ganti dengan |
|--------|--------------|
| `images/tim/*.jpg` | Foto anggota (sudah terisi; kotak 400×400, crop setengah badan) |
| `images/galeri/*.svg` | Foto dokumentasi asli tiap minggu (`.jpg`/`.webp`) |
| `index.html` → kartu galeri | Cover dan judul 4 kartu minggu |
| `assets/js/kegiatan.js` | Judul, tanggal, lokasi, deskripsi, dan daftar foto tiap minggu |
| Link Instagram & TikTok (kartu kontak) | Sudah terisi: Instagram `@kkn.temurasa26_`, TikTok `@kkn.temurasa26_4` |
| `images/logo.jpg` | Logo versi resolusi tinggi (opsional) |

### Mengganti foto & cerita kegiatan mingguan

Galeri beranda berisi 4 kartu minggu (`Minggu 1–4`). Foto dan cerita detail diatur dari dua tempat:

1. **`index.html`** — kartu galeri di beranda (cover + judul):
   ```html
   <a class="gallery-item" href="kegiatan.html?id=1" data-reveal>
     <img src="images/galeri/minggu-1-1.svg" alt="Dokumentasi minggu pertama" loading="lazy" width="800" height="600">
     <span class="gallery-overlay">
       <span class="gallery-week">Minggu 1</span>
       <span class="gallery-title">Penerjunan &amp; Observasi</span>
       <span class="gallery-cta">Lihat cerita minggu ini →</span>
     </span>
   </a>
   ```
2. **`assets/js/kegiatan.js`** — isi halaman detail (judul, tanggal, lokasi, deskripsi, daftar foto + caption):
   ```js
   {
     id: 1,
     minggu: "Minggu ke-1",
     judul: "Minggu 1 — Penerjunan & Observasi",
     tanggal: "Desember 2026",
     lokasi: "Desa Banglarangan & Kebagusan",
     deskripsi: ["Paragraf pertama...", "Paragraf kedua..."],
     foto: [
       { src: "images/galeri/minggu-1-1.svg", alt: "...", caption: "Caption foto." },
       { src: "images/galeri/minggu-1-2.svg", alt: "...", caption: "Caption foto." }
     ]
   }
   ```
   Foto pertama (`foto[0]`) dipakai sebagai cover besar di halaman detail; foto berikutnya tampil di grid "Momen minggu ini" lengkap dengan caption.

Nomor `id` harus sama antara link di beranda dan data di `kegiatan.js`.
Usahakan foto landscape (16:10 untuk cover, 4:3 untuk grid), lebar ±800–1200 px,
sudah dikompres (contoh: [squoosh.app](https://squoosh.app)).

---

## Kustomisasi warna

Semua warna ada di satu tempat, `assets/css/style.css` bagian `:root`:

```css
--navy: #1C3A5E;   /* dari logo */
--steel: #3D7BB5;  /* dari logo */
--bg: #F6F9FC;
```

Ubah nilai itu dan seluruh situs ikut menyesuaikan.

---

## Fitur

- Responsif (mobile → desktop), menu mobile
- Dark / light mode (tersimpan di browser)
- Animasi scroll reveal & marquee
- Galeri mingguan 4 minggu dengan halaman detail (foto + caption, tanggal, lokasi, cerita)
- Tanpa dependency — murni HTML/CSS/JS
