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
│   └── galeri/             # Cover mingguan + minggu-1/ (26 JPG + cover kolase)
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
| `images/galeri/minggu-1/` | Foto asli Minggu 1 (26 JPG per hari) + cover kolase `cover.jpg` |
| `images/galeri/*.svg` | Placeholder cover & foto Minggu 2–4 |
| `index.html` → kartu galeri | Cover 4 kartu minggu |
| `assets/js/kegiatan.js` | Judul, tanggal, lokasi, deskripsi, dan daftar foto tiap minggu |
| Link Instagram & TikTok (kartu kontak) | Sudah terisi: Instagram `@kkn.temurasa26_`, TikTok `@kkn.temurasa26_4` |
| `images/logo.jpg` | Logo versi resolusi tinggi (opsional) |

### Mengganti foto & cerita kegiatan mingguan

Galeri beranda berisi 4 kartu minggu (`Minggu 1–4`). Cover kartu diatur di
**`index.html`**, sedangkan isi halaman detail diatur di **`assets/js/kegiatan.js`**.

- **Beranda (`index.html`)** — ganti `src` dan `alt` pada kartu galeri minggu terkait:
  ```html
  <a class="gallery-item" href="kegiatan.html?id=1" data-reveal>
    <img src="images/galeri/minggu-1/cover.jpg" alt="..." loading="lazy" width="1600" height="1000">
    ...
  </a>
  ```
- **Detail (`assets/js/kegiatan.js`)** — semua minggu cukup memakai judul
  `"Minggu 1"`–`"Minggu 4"`; chip lokasi tampil di halaman detail. Tersedia dua
  format data:

  **Format per hari (dipakai Minggu 1)** — foto dulu, cerita singkat di bawahnya:
  ```js
  {
    id: 1,
    judul: "Minggu 1",
    tanggal: "Desember 2026",
    lokasi: "Desa Banglarangan & Kebagusan",
    hari: [
      {
        nama: "Hari 1",
        potongan: [
          {
            foto: [
              { src: "images/galeri/minggu-1/hari-1/IMG_8176.jpg", alt: "...", width: 1600, height: 1200 }
            ],
            cerita: "Cerita singkat di bawah foto."
          }
        ]
      }
    ]
  }
  ```
  Halaman detail Minggu 1 tidak menampilkan cover besar (cover hanya di kartu
  beranda). `width`/`height` harus sesuai foto. Semua foto tampil seragam dalam
  kotak 4:3 (`object-fit: cover`); potongan 2 foto tampil 2 kolom di desktop /
  1 kolom di mobile, sedangkan 1 foto selebar kolom. Klik/tap foto untuk membuka
  popup versi utuh (tanpa crop 4:3); tutup lewat tombol ×, area luar foto, atau
  `Esc`.

  **Format biasa (dipakai Minggu 2–4)** — cover besar + paragraf + grid caption:
  ```js
  {
    id: 2,
    judul: "Minggu 2",
    tanggal: "Desember 2026",
    lokasi: "Desa Banglarangan & Kebagusan",
    deskripsi: ["Paragraf pertama...", "Paragraf kedua..."],
    foto: [
      { src: "images/galeri/minggu-2-1.svg", alt: "...", caption: "Caption foto." }
    ]
  }
  ```
  `foto[0]` dipakai sebagai cover besar di halaman detail; foto berikutnya tampil
  di grid "Momen minggu ini" lengkap dengan caption.

Nomor `id` harus sama antara link di beranda dan data di `kegiatan.js`.
Sumber foto mentah Minggu 1 (`potongan-cerita/`, HEIC) tidak ikut di-commit
(sudah masuk `.gitignore`); foto web disimpan sebagai JPG max 1600 px di
`images/galeri/minggu-1/hari-*/`. Usahakan foto sudah dikompres
(contoh: [squoosh.app](https://squoosh.app)).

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
- Galeri mingguan 4 minggu dengan halaman detail (foto dulu lalu cerita singkat, tanggal, lokasi; klik foto Minggu 1 untuk popup versi utuh; Minggu 2–4 masih format cover + caption)
- Tanpa dependency — murni HTML/CSS/JS
