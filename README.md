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

Repo sudah dinamai **KKN-Portofolio**, jadi URL-nya nanti:

```
https://ahhrahmad.github.io/KKN-Portofolio/
```

1. Buat repo baru di GitHub: **`KKN-Portofolio`** (public).
2. Push folder ini:

   ```bash
   git init
   git add .
   git commit -m "Website KKN Temu Rasa 2026"
   git branch -M main
   git remote add origin https://github.com/ahhrahmad/KKN-Portofolio.git
   git push -u origin main
   ```

3. Buka **Settings → Pages**.
4. Bagian *Build and deployment*:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` / `/ (root)`
5. Tunggu 1–2 menit, buka `https://ahhrahmad.github.io/KKN-Portofolio/`.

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
