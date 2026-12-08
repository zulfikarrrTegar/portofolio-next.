# Portofolio Next.js — P1-W10

Project portofolio pribadi menggunakan Next.js App Router, JavaScript, dan Tailwind CSS.

## Menjalankan project

1. Ekstrak ZIP ini.
2. Buka folder `portofolio-next` melalui VS Code.
3. Buka Terminal di VS Code.
4. Pastikan Node.js dan npm sudah terpasang:
   ```bash
   node -v
   npm -v
   ```
5. Instal dependensi:
   ```bash
   npm install
   ```
6. Jalankan:
   ```bash
   npm run dev
   ```
7. Buka `http://localhost:3000`.

## Menyesuaikan isi portofolio

Edit data nama, tagline, hobi, cita-cita, keahlian, dan jadwal belajar pada `src/app/page.js`.
Ganti foto pada `public/foto-profil.png` dengan foto milik sendiri (nama file tetap sama).

## Struktur utama

- `src/app/page.js`: halaman beranda dan data portofolio.
- `src/app/layout.js`: layout utama.
- `src/app/globals.css`: konfigurasi Tailwind dan warna tema.
- `src/components/Hero.jsx`: komponen profil dengan props.
- `src/components/SkillCard.jsx`: komponen kartu keahlian dengan props.
- `src/components/Kartu.jsx`: komponen kartu umum dengan props `judul` dan `children`.
