# 🍹 Juicery's — Aplikasi Web Full-Stack UMKM Minuman Jus

Aplikasi web full-stack menggunakan **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, dan **PostgreSQL** (`pg`) yang siap di-deploy ke **Vercel (Hobby Plan)** dengan database **Neon / Supabase** dari Vercel Marketplace.

## ✨ Fitur Utama
- **Navbar Sticky & Responsif**: Navigasi cepat ke *Home, Produk, Tambah Produk, Review, Kontak*.
- **Hero Section Interaktif (6 Tema Buah)**: Ubah warna latar gradien secara dinamis untuk *Strawberry, Avocado, Orange, Apple, Mango,* dan *Guava*.
- **Katalog Produk Real-Time (PostgreSQL)**: Menampilkan seluruh  produk jus dalam format Rupiah beserta total jumlah produk.
- **Auto-Init & Auto-Seed Database**: Otomatis membuat tabel `products` dan mengisi 6 varian jus awal (`Rp10.000`) saat pertama kali diakses.
- **Formulir Tambah Produk**: Menambahkan varian produk baru langsung ke PostgreSQL tanpa login/pembayaran dan memperbarui katalog otomatis.
- **Health Check Endpoint (`/health`)**: Memverifikasi koneksi database menggunakan `SELECT 1`.
- **Review Pelanggan & Footer Marun-Krem**: Dilengkapi 3 kartu testimoni bintang 5 serta informasi kontak dan identitas pembuat tugas.

---

## 🚀 Cara Menjalankan Secara Lokal

1. **Masuk ke direktori proyek & instal dependensi**
   ```bash
   cd juicerys
   npm install
   ```

2. **Siapkan file `.env.local`**
   Salin `.env.example` menjadi `.env.local`, lalu isi `DATABASE_URL` dengan connection string PostgreSQL (lokal, Neon, atau Supabase):
   ```bash
   cp .env.example .env.local
   ```
   Contoh isi `.env.local`:
   ```env
   DATABASE_URL="postgresql://username:password@ep-contoh.ap-southeast-1.aws.neon.tech/neondb?sslmode=require"
   ```

3. **Jalankan server pengembangan**
   ```bash
   npm run dev
   ```
   - Buka aplikasi: `http://localhost:3000`
   - Cek status database: `http://localhost:3000/health`

---

## ☁️ Cara Deploy ke Vercel + Neon/Supabase (Vercel Marketplace)

1. Push proyek ini ke repositori **GitHub** (pastikan `.env.local` tidak ikut ter-upload karena sudah ada di `.gitignore`).
2. Login ke [Vercel](https://vercel.com) → klik **Add New... → Project** → pilih repositori `juicerys`.
3. Sebelum atau sesudah deploy pertama, buka tab **Storage** di dashboard project Vercel → klik **Create Database** → pilih **Neon (Serverless Postgres)** atau **Supabase** dari Vercel Marketplace.
4. Klik **Connect to Project** (pastikan environment `Production`, `Preview`, dan `Development` tercentang). Vercel akan otomatis menambahkan variabel `DATABASE_URL` / `POSTGRES_URL`.
5. Lakukan **Redeploy** (jika database dihubungkan setelah deploy pertama), lalu buka:
   - Halaman utama: `https://nama-proyek-anda.vercel.app`
   - Endpoint health check: `https://nama-proyek-anda.vercel.app/health`
