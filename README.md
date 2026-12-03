# Kristanto.S — 3D Creator Portfolio

Landing page portofolio 3D dengan React, TypeScript, Tailwind CSS, dan Framer Motion.
Tema gelap (#0C0C0C), font Kanit, dengan karakter 3D Tot yang berganti ekspresi.

## Isi zip

```
kristanto-portfolio/
  dist/          versi SIAP ONLINE (sudah di-build)
  public/media/  semua gambar (karakter Tot, ikon 3D, GIF, gambar proyek)
  src/           source code
  README.md      file ini
```

## Karakter Tot yang berganti ekspresi

| Kejadian | Ekspresi |
|---|---|
| Diam | bangga |
| Kursor mendekat (± 150px) | kaget |
| Kursor di atas karakter | ketawa |
| Sedang scroll di area hero | berganti tiap 140px: mikir, bingung, kaget, muka datar, facepalm |
| Berhenti scroll (0,9 detik) | kembali ke bangga |
| Klik / tap karakter | bergantian: menunjuk kamera, tepuk jidat, marah lucu, ketawa, facepalm, bingung |

Di HP tidak ada kursor, jadi yang aktif scroll dan tap.

- Gambar ekspresi ada di `public/media/tot/` (format .webp, ukuran 381×339).
- Aturannya ada di `src/components/ExpressivePortrait.tsx`. Bagian atas file berisi daftar
  ekspresi dan angka yang bisa diubah (jarak, kecepatan, urutan).
- Mau ganti gambar karakter? Timpa file di `public/media/tot/` dengan nama yang sama.

## Upload ke GitHub

1. Buat repo baru di GitHub, misalnya `kristanto-portfolio`.
2. Ekstrak zip, lalu upload **semua isi** folder `kristanto-portfolio`
   (Add file → Upload files, lalu drag semua folder dan file).
   `node_modules` sengaja tidak ikut, nanti dibuat otomatis.
3. Commit.

## Online-kan (pilih salah satu)

### A. Cloudflare Pages (disarankan, otomatis update)

1. Cloudflare → **Workers & Pages** → Create → Pages → **Connect to Git** → pilih repo ini.
2. Isi pengaturan build:
   - Framework preset: **Vite** (atau None)
   - Build command: `npm run build`
   - Build output directory: `dist`
3. Save and Deploy. Setiap kali ada commit baru di GitHub, web otomatis update.

### B. GitHub Pages (tanpa build)

1. Buat repo terpisah, lalu upload **isi folder `dist/` saja**
   (`index.html`, folder `assets`, folder `media`).
2. Repo → Settings → Pages → Source: *Deploy from a branch* → branch `main`, folder `/ (root)`.
3. Tunggu 1–2 menit, lalu web tampil di `https://USERNAME.github.io/NAMA-REPO/`.

## Menjalankan di komputer sendiri (untuk edit)

Butuh **Node.js 18+**.

```bash
npm install      # sekali saja
npm run dev      # buka http://localhost:5173
npm run build    # hasil baru masuk ke folder dist/
```

Setelah `npm run build`, folder `dist/` diperbarui. Kalau pakai cara B (GitHub Pages),
upload ulang isi `dist/`.

## Struktur source code

```
src/
  App.tsx                  urutan section
  assets.ts                daftar semua gambar (karakter Tot, ikon, GIF, proyek)
  index.css                style global + class .hero-heading (teks gradasi)
  components/
    HeroSection.tsx        navbar, judul "Hi, i'm Kristanto.S", karakter, tombol Contact
    ExpressivePortrait.tsx karakter Tot yang berganti ekspresi
    Magnet.tsx             efek karakter mengikuti kursor
    MarqueeSection.tsx     2 baris GIF yang bergeser saat scroll
    AboutSection.tsx       "About me" + teks muncul per huruf + 4 ikon 3D
    ServicesSection.tsx    5 layanan (latar putih)
    ProjectsSection.tsx    3 kartu proyek yang menumpuk saat scroll
    FadeIn.tsx             animasi muncul saat terlihat
    AnimatedText.tsx       animasi teks per huruf
    ContactButton.tsx      tombol gradasi "Contact Me"
    LiveProjectButton.tsx  tombol outline "Live Project"
```

## Catatan

- Semua gambar disimpan di repo (`public/media/`), jadi web tidak tergantung web orang lain.
  Kalau mau kembali memakai URL online asli, build dengan `VITE_REMOTE_ASSETS=1 npm run build`.
- GIF nomor 21 di prompt asli (`hero-celestia`) sudah mati (404), jadi baris kedua marquee
  menampilkan 9 gambar. Tile yang gagal dimuat otomatis disembunyikan.
- Ikon 3D di About, GIF marquee, dan gambar proyek masih bawaan template. Sebaiknya diganti
  dengan karyamu sendiri sebelum web dipublikasikan sebagai portofolio.
- Teks About, Services, dan nama proyek masih bawaan template. Edit di file section-nya.

## Deployment otomatis repository ini

Repository: https://github.com/kristantosaputra2-jpg/portfolio-ekspresi

Workflow `.github/workflows/deploy.yml` membangun source dengan `npm ci` dan `npm run build`, lalu menerbitkan `dist` ke GitHub Pages setiap push ke `main`. Aktifkan Settings → Pages → Source → GitHub Actions. Pada paket akun saat penyiapan, GitHub Pages memerlukan repository publik. Website belum aktif sampai pengaturan tersebut diselesaikan.

Tombol Contact Me menggunakan kristantosaputra2@gmail.com. Tombol Live Project dan isi proyek masih bawaan template.
