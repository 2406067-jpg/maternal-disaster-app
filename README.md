Markdown

<div align="center">

---

## Tentang Proyek

**MATERNAL DISASTER** adalah platform web katalog e-commerce streetwear modern yang mengusung estetika **Dark Underground / Industrial Monochrome**. Proyek ini dikembangkan menggunakan **Next.js** dan **Tailwind CSS** sebagai bagian dari **Tugas Terstruktur Modul 9**, dengan fokus pada pengalaman eksplorasi katalog yang cepat, responsif, dan imersif.

### Fitur Unggulan

- **24 Rilisan Eksklusif (`Season 04 Drop`)** — Katalog lengkap dengan spesifikasi material *heavyweight* (240gsm–420gsm), label status (`Best Seller`, `Baru`, `Limited`), dan galeri produk.
- **Filter Kategori Real-Time** — Penyaringan instan untuk 8 tab kategori: `All`, `Hoodie`, `T-Shirt`, `Outerwear`, `Pants`, `Bags`, `Shoes`, dan `Case`.
- **Interactive Product Order Modal** — Pemilihan ukuran dinamis sesuai kategori (`S–XL` untuk apparel, `39–44` untuk footwear, `One Size` untuk bags, dan tipe seri `iPhone` untuk case).
- **Slide-Over Cart Drawer & Checkout** — Keranjang belanja interaktif dengan manajemen kuantitas item, kalkulasi subtotal IDR otomatis, dan simulasi transaksi checkout.
- **Sistem Autentikasi Modal** — Alur *Login* dan *Register* terintegrasi berbasis API Route Next.js.
- **Monochrome Spotlight UI** — Antarmuka kontras tinggi hitam-putih dengan efek pencahayaan *spotlight* dan animasi kartu modern.

---

## Katalog Rilisan

| Kategori            | Jumlah Item | Spesifikasi Material Utama                                                | Rentang Harga (IDR)      |
| :------------------ | :---------: | :------------------------------------------------------------------------ | :----------------------- |
| **Outerwear** |      6      | Taslan Nylon 320gsm, Heavyweight Canvas 340–360gsm, French Terry 420gsm  | Rp 479.000 – Rp 599.000 |
| **Hoodie**    |      3      | Heavyweight Cotton Fleece 380–400gsm, French Terry 420gsm                | Rp 449.000 – Rp 469.000 |
| **T-Shirt**   |      3      | Heavyweight Combed Cotton 24s (240gsm), Boxy Fit                          | Rp 199.000               |
| **Pants**     |      3      | Ripstop Cotton Twill 380gsm, Crinkle Nylon Taslan 280gsm                  | Rp 429.000 – Rp 459.000 |
| **Bags**      |      3      | Cordura Nylon 1000D, Ballistic Nylon 1680D, Canvas 16oz                   | Rp 229.000 – Rp 449.000 |
| **Shoes**     |      3      | Heavyweight 12oz Canvas, Suede Upper, Vulcanized Gum Outsole              | Rp 489.000 – Rp 519.000 |
| **Case**      |      3      | Shockproof Matte Polycarbonate & TPU Bumper (`iPhone 13 / 14 / 15 Pro`) | Rp 129.000 – Rp 149.000 |

---

## Tech Stack

| Layer                      | Teknologi                                                                      |
| :------------------------- | :----------------------------------------------------------------------------- |
| **Framework**        | Next.js (App Router & API Routes)                                              |
| **Language**         | TypeScript                                                                     |
| **Styling**          | Tailwind CSS                                                                   |
| **UI & Motion**      | Custom UI Primitives & Aceternity UI Effects (`Spotlight`, `AnimatedCard`) |
| **State Management** | React Context API (`AuthProvider` & `CartProvider`)                        |

---

## Panduan Instalasi Lokal

Ikuti langkah berikut untuk menjalankan proyek ini di lingkungan lokal:

1. **Clone repositori**
   ```bash
   git clone [https://github.com/2406067-jpg/maternal-disaster-catalog.git](https://github.com/2406067-jpg/maternal-disaster-catalog.git)
   cd maternal-disaster-catalog
   ```

Install seluruh dependencies
Bash
npm install
Jalankan server pengembangan
Bash
npm run dev
Akses aplikasi
Buka browser dan kunjungi http://localhost:3000.
Struktur Direktori
Plaintext
maternal-disaster-catalog/
├── public/
│   ├── maternal_bg.webp          # Aset visual watermark brand
│   └── produk/                   # Koleksi gambar 24 item katalog produk
└── src/
    ├── app/
    │   ├── api/                  # Endpoint REST API (auth & orders)
    │   ├── produk/               # Halaman eksplorasi produk
    │   ├── globals.css           # Konfigurasi gaya global & tema gelap
    │   ├── layout.tsx            # Root layout & metadata aplikasi
    │   └── page.tsx              # Halaman utama (Landing & Catalog)
    ├── components/
    │   ├── aceternity/           # Efek visual Spotlight & AnimatedCard
    │   ├── ui/                   # Komponen dasar (Badge, Button, Card)
    │   ├── AuthModal.tsx         # Modal autentikasi pengguna
    │   ├── Benefits.tsx          # Seksi keunggulan brand
    │   ├── CartDrawer.tsx        # Panel samping keranjang belanja
    │   ├── Catalog.tsx           # Grid katalog & filter kategori
    │   ├── CheckoutModal.tsx     # Modal ringkasan & proses checkout
    │   ├── Footer.tsx            # Informasi brand, navigasi, & kontak
    │   ├── Hero.tsx              # Hero section bertema underground
    │   ├── Navbar.tsx            # Navigasi utama & indikator cart
    │   ├── ProductCard.tsx       # Kartu item produk
    │   └── ProductOrderModal.tsx # Modal detail produk & pemilih ukuran
    ├── lib/
    │   ├── checkout.ts           # Logika pemrosesan pesanan
    │   ├── products.ts           # Database statis 24 produk & kategori
    │   ├── store.ts              # Helper penyimpanan sesi/data
    │   └── utils.ts              # Utilitas className Tailwind
    └── providers/
        ├── AuthProvider.tsx      # Context state autentikasi
        ├── CartProvider.tsx      # Context state keranjang belanja
        └── Providers.tsx         # Pembungkus global provider


© 2026 MATERNAL DISASTER — Tugas Terstruktur Modul 9 · Pengembangan Aplikasi Web Modern
