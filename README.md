# NOCTURNE - Maison de Parfum

![NOCTURNE](https://img.shields.io/badge/Status-Active-gold?style=for-the-badge)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-black?style=for-the-badge&logo=framer&logoColor=blue)
![Zustand](https://img.shields.io/badge/Zustand-4A2E16?style=for-the-badge&logo=bear)

Sebuah *landing page* *e-commerce* premium untuk merek parfum mewah **NOCTURNE**. Proyek ini mendemonstrasikan perpaduan antara desain antarmuka *high-end* (Editorial Museum) dengan performa teknis modern, menciptakan pengalaman berbelanja digital yang sinematik.

## ✨ Fitur Unggulan
- **Editorial Parallax & Smooth Transitions:** Animasi *scroll* yang mulus dan elegan, terinspirasi dari tata letak majalah mode kelas atas.
- **Video Modal Kustom:** Pratinjau interaktif produk parfum dilengkapi integrasi latar belakang video otomatis (*auto-play*).
- **Laci Keranjang Belanja Premium:** Keranjang yang dikelola dengan *Zustand* menggunakan animasi laci (*Drawer*) yang cantik dari *Framer Motion*, membuat pengalaman berbelanja terasa instan tanpa perpindahan halaman yang mengganggu.
- **Responsive Mobile-First Design:** Tata letak disesuaikan dengan sangat rapi dari perangkat kecil hingga resolusi layar besar.
- **Glassmorphism & Gold Styling:** Elemen desain yang eksklusif dengan palet *dark mode* (Noir 900), efek kaca buram (*glassmorphism*), dan warna aksen *shimmer gold*.

## 📂 Struktur Proyek Terorganisir
Proyek ini mengadopsi standar penyusunan komponen yang rapi untuk mempermudah pemeliharaan (*maintenance*):
```
src/
├── components/
│   ├── layout/       # Komponen kerangka dasar (Navbar, Footer)
│   ├── sections/     # Bagian-bagian utama per halaman (Hero, EditorialCollection, dll)
│   └── ui/           # Komponen kecil/interaktif re-usable (CartDrawer)
├── store/            # Manajemen state global (useCartStore.ts)
├── App.tsx           # Titik masuk utama tampilan
└── index.css         # Gaya dasar dan variabel CSS Tailwind
```

## 🚀 Cara Menjalankan Proyek Secara Lokal

1. **Kloning Repositori:**
   ```bash
   git clone https://github.com/username/nocturne-parfum.git
   ```

2. **Masuk ke Direktori Proyek:**
   ```bash
   cd nocturne-parfum
   ```

3. **Install Dependensi:**
   ```bash
   npm install
   ```

4. **Jalankan Server Pengembangan (Vite):**
   ```bash
   npm run dev
   ```
   Buka `http://localhost:5173` di *browser* Anda untuk melihat aplikasinya.

## 🛠 Teknologi Utama
- **Frontend Framework:** React 18 (Vite)
- **Styling:** Tailwind CSS
- **Animation Engine:** Framer Motion
- **State Management:** Zustand
- **Icons:** Lucide React

---
*Didesain dan dikembangkan dengan filosofi "Bukan Sekadar Aroma, Sebuah Tanda Tangan."*
