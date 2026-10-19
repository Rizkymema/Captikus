# 🌴 Cap Tikus — Spirit of Minahasa (Pengalaman Budaya Digital)

[![Next.js](https://img.shields.io/badge/Next.js-14.2.15-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.14-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11.11-0055FF?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![Lisensi](https://img.shields.io/badge/Lisensi-Private-amber?style=for-the-badge)]()

Portal merek digital mewah dan interaktif yang didedikasikan untuk merayakan asal-usul, kerajinan tradisional penyulingan, dan budaya ramah tamah modern **Cap Tikus** — spirit nira aren khas Minahasa, Sulawesi Utara (*Arenga pinnata*).

---

## 🌟 Fitur Utama & Pengalaman Interaktif

- 🍷 **Kanvas Scrollytelling 500vh Interaktif**: Pengunggah urutan gambar (*image sequence*) berkinerja tinggi yang menampilkan proses panen fajar nira aren, penyulingan kayu bakar, hingga kemasan botol modern.
- 🛡️ **Gerbang Verifikasi Usia Bertanggung Jawab (21+)**: Modul verifikasi usia resmi sebelum pengunjung dapat mengakses seluruh portal produk.
- ✨ **Teks Animasi Berbasis Scroll**: Penyingkapan teks karakter-demi-karakter yang halus menggunakan pemicu scroll Framer Motion.
- 🍱 **Arsitektur Bento Grid Solid Obsidian**: Kartu informasi berdensitas tinggi yang memuat kisah nira *Saguer*, uji nyala api biru, penyulingan tembaga lambat, dan sertifikasi BPOM.
- 🍸 **Koleksi Produk & Catatan Cita Rasa Interaktif**: Jendela modal interaktif untuk menjelajahi profil rasa (Aroma, Karakter Rasa, Akhiran), kadar ABV (45%), serta pendamping kuliner khas Sulawesi Utara.
- 🏛️ **Matriks Asal-Usul & Transparansi Legalitas**: Struktur verifikasi faktual yang membedakan tradisi kebersamaan *Mapalus* luhur dengan lisensi resmi pemerintah dan pita cukai.
- ⚡ **Animasi Halus Berkinerja Tinggi**: Terintegrasi dengan **Lenis Smooth Scroll** dan akselerasi GPU 60fps yang stabil.

---

## 🛠️ Stack Teknologi

| Lapisan | Teknologi |
| :--- | :--- |
| **Framework** | [Next.js 14](https://nextjs.org/) (App Router & React Server Components) |
| **Bahasa** | [TypeScript 5](https://www.typescriptlang.org/) |
| **Gaya / Styling** | [Tailwind CSS](https://tailwindcss.com/) + Sistem Desain Obsidian Custom |
| **Animasi & Gerak** | [Framer Motion 11](https://www.framer.com/motion/) |
| **Smooth Scrolling** | [@studio-freight/lenis](https://lenis.darkroom.engineering/) |
| **Ikon** | [Lucide React](https://lucide.dev/) |

---

## 🎨 Prinsip Sistem Desain (*Standar Impeccable & Pro Max*)

Arsitektur visual dirancang dengan prinsip kemewahan operasional yang solid:
- **Warna Latar Utama**: Solid Obsidian Gelap (`#0a0e1c` / `#050814`)
- **Aksen Utama**: Tembaga / Amber Tembikar (`#d97825` / `#f59e0b`)
- **Wadah Kartu**: Permukaan obsidian solid dengan garis batas tipis presisi (`border-white/10`)
- **Tipografi**: Judul berkelas Serif dipadukan dengan badge berhuruf Monospace yang rapi.

---

## 📁 Struktur Direktori Proyek

```text
cap/
├── public/
│   ├── sequence/               # Urutan foto animasi scrollytelling
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Tata letak utama & definisi font
│   │   ├── page.tsx            # Komposisi halaman utama
│   │   └── globals.css         # Token desain & utility class Tailwind
│   ├── components/
│   │   ├── age-gate/           # Modal verifikasi usia 21+
│   │   ├── layout/             # Header, Footer, SmoothScroll, Preloader
│   │   ├── scrollytelling/     # Render kanvas animasi & overlay teks
│   │   └── sections/           # About, Bento, Stats, Collection, Culture, Trust, CTA
│   ├── config/                 # Data produk, item transparansi, metadata situs
│   ├── hooks/                  # Custom React hooks (kemajuan scroll & loader urutan)
│   └── types/                  # Antarmuka TypeScript & definisi tipe
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

---

## 🚀 Panduan Memulai

### Prasyarat

Pastikan perangkat Anda telah terinstal:
- **Node.js**: `v18.17.0` atau versi lebih baru
- **npm** atau **pnpm** atau **yarn**

### Langkah Instalasi

1. Masuk ke direktori proyek:
   ```bash
   cd cap
   ```

2. Instal seluruh dependensi:
   ```bash
   npm install
   ```

3. Jalankan server pengembangan lokal:
   ```bash
   npm run dev
   ```

4. Buka tautan [http://localhost:3000](http://localhost:3000) pada browser Anda untuk melihat aplikasi.

---

## 📦 Kompilasi & Pengujian Production

Untuk menghasilkan *build* produksi yang teroptimasi:

```bash
npm run build
```

Untuk menjalankan hasil kompilasi produksi secara lokal:

```bash
npm run start
```

---

## ⚖️ Penafian Hukum & Konsumsi Bertanggung Jawab

Situs web ini merupakan portal bercerita budaya digital yang diperuntukkan khusus bagi individu yang telah memenuhi batas usia legal konsumsi alkohol (**21+ di Indonesia** atau sesuai hukum yang berlaku di negara Anda).

- **Lisensi Komersial**: Produksi komersial, nomor izin BPOM, lisensi distributor legal, dan pemenuhan pita cukai dimiliki secara eksklusif oleh entitas merek resmi berizin di Sulawesi Utara, Indonesia.
- **Nikmati Secara Bijak**: Jangan mengemudi di bawah pengaruh alkohol.

---

<p align="center">
  <sub>Dibuat dengan rasa bangga untuk warisan budaya Minahasa • © 2026 Cap Tikus Story</sub>
</p>
