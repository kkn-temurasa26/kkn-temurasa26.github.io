# KKN Temu Rasa 2026 — Website Portofolio

Website resmi kelompok KKN **Temu Rasa 2026** STAIMI Jakarta
di Desa Banglarangan & Kebagusan, Pemalang, Jawa Tengah.

Dibuat statis (HTML + CSS + JS, tanpa build tool) — tinggal push, langsung online.

---

## Struktur

```
.
├── index.html              # Seluruh halaman
├── assets/
│   ├── css/style.css       # Design system + dark mode
│   └── js/main.js          # Interaksi (menu, tema, lightbox, animasi)
├── images/
│   ├── logo.jpg            # Logo kelompok
│   └── galeri-*.svg        # Placeholder galeri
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
| `index.html` → seksi **Tim** | Nama & foto anggota asli |
| `images/galeri-*.svg` | Foto dokumentasi asli (`.jpg`/`.webp`) |
| `index.html` → atribut `src` galeri | Sesuaikan nama file foto baru |
| `data-caption` galeri | Keterangan foto |
| Link TikTok (kontak + footer) | Akun TikTok resmi kelompok |
| `images/logo.jpg` | Logo versi resolusi tinggi (opsional) |

### Mengganti foto galeri

Simpan foto di `images/`, lalu ubah di `index.html`:

```html
<button class="gallery-item" type="button" data-lightbox data-caption="Bimbel di Desa Banglarangan">
  <img src="images/kegiatan-1.jpg" alt="Kegiatan bimbel bersama anak-anak" loading="lazy" width="800" height="600">
  ...
```

Usahakan foto landscape 4:3, lebar ±800–1200 px, sudah dikompres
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
- Lightbox galeri (klik foto, navigasi ←/→, Esc untuk tutup)
- Tanpa dependency — murni HTML/CSS/JS
