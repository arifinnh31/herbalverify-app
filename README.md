# 🌿 HerbalVerify

HerbalVerify adalah **Platform Verifikasi Keaslian Produk Herbal & Kosmetik** berbasis Next.js 16, Supabase, dan Prisma ORM. Sistem ini dirancang untuk produsen agar dapat mencetak kode unik dan *QR Code* pelacakan sehingga konsumen dapat memverifikasi keaslian produk secara instan, transparan, dan aman dari pemalsuan.

---

## 🚀 Fitur Unggulan

### 🛡️ Publik & Konsumen
- **Verifikasi Instan & Scanner QR Kamera:** Verifikasi kode manual maupun pemindaian QR Code langsung melalui kamera browser smartphone atau desktop.
- **Hasil Verifikasi Detail:**
  - ✅ **100% Asli (Valid):** Informasi produk, batch, pabrik, sertifikasi/badge (BPOM, Halal, GMP), dan tanggal kadaluarsa.
  - ⚠️ **Peringatan Kode Terpakai (Used Code):** Riwayat waktu scan pertama dan total frekuensi scan untuk mendeteksi pemalsuan/bekas.
  - ❌ **Peringatan Kode Tidak Valid:** Edukasi pencegahan barang tiruan jika kode tidak terdaftar.
- **Salin Kode Sekali Klik:** Fitur *Copy-to-Clipboard* dengan indikator visual.
- **Dynamic Social Preview (OpenGraph):** Tampilan preview card otomatis (foto produk & status keaslian) saat link verifikasi dibagikan ke WhatsApp, Telegram, atau media sosial.
- **Progressive Web App (PWA):** Dapat di-install langsung di layar utama smartphone (Android & iOS) tanpa melalui App Store.

### 🔒 Panel Admin & Manajemen Produksi
- **Autentikasi Aman:** Dilindungi oleh Supabase Auth & Next.js 16 Proxy Middleware (*Session Management, Reset Password, Invite User, & Logout Modal*).
- **CRUD Produk & Auto-Optimization Storage:** Upload foto produk dengan kompresi *client-side* otomatis ke format **WebP** (<500KB) ke Supabase Storage, lengkap dengan mekanisme *auto-delete cleanup* saat foto diubah atau produk dihapus.
- **CRUD Batch Produksi:** Manajemen penomoran batch, tanggal produksi, masa kadaluarsa, dan lokasi pabrik.
- **Generator Kode QR & Seri Massal:** Pembuatan kode unik acak kriptografis hingga ribuan kode dalam hitungan detik.
- **Filter Status & Ekspor Fleksibel:**
  - Tab filter kode: **Semua**, **Tersedia**, dan **Digunakan**.
  - Ekspor data kode ke format **CSV (UTF-8 BOM)** dan kumpulan gambar QR Code ke format **ZIP**.
- **Audit Log Scan & Deteksi Anomali:** Pencatatan real-time setiap kali kode di-scan (Waktu, IP Address, User-Agent), lengkap dengan badge peringatan jika terdeteksi duplikasi scan berlebih dan tombol **Download CSV Audit**.

---

## 🛠️ Tech Stack

- **Framework:** [Next.js 16 (App Router)](https://nextjs.org/)
- **Bahasa:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) & [shadcn/ui](https://ui.shadcn.com/)
- **Database:** [PostgreSQL](https://www.postgresql.org/) via [Supabase](https://supabase.com/)
- **ORM:** [Prisma ORM v7](https://www.prisma.io/)
- **Autentikasi & Storage:** [Supabase Auth](https://supabase.com/auth) & [Supabase Storage](https://supabase.com/storage)
- **Library Pendukung:** `lucide-react`, `html5-qrcode`, `qrcode`, `jszip`, `browser-image-compression`, `date-fns`

---

## 🗂️ Struktur Direktori

```plaintext
herbalverify-app/
├── prisma/               # Skema Prisma, Migrasi & Database Seeder
├── public/               # Aset statis & logo
└── src/
    ├── actions/          # Next.js Server Actions (Auth, Product, Batch, Code, ScanLog, Upload)
    ├── app/              # Routing Aplikasi (App Router)
    │   ├── admin/        # Panel Administrator (Dashboard, Products, Batches, Codes, Logs, Auth)
    │   ├── auth/         # Auth Callback Handler (Token Verification & Set Password)
    │   ├── v/            # Halaman Publik Hasil Verifikasi (/v/[code])
    │   ├── icon.svg      # Dynamic App Favicon
    │   ├── manifest.ts   # PWA Web App Manifest
    │   └── ...
    ├── components/       # Komponen React (Client & Server Components)
    │   ├── admin/        # Komponen Panel Admin & Modal
    │   ├── public/       # Komponen Landing Page, Navbar, Footer, Verify Card
    │   └── ui/           # Komponen UI Dasar (Button, Table, Dialog, CopyButton, dll)
    ├── config/           # Konfigurasi Navigasi Terpusat
    ├── lib/              # Supabase Client, Prisma Singleton, & Middleware Helpers
    ├── proxy.ts          # Next.js 16 Route Protection Proxy (Middleware)
    └── types/            # TypeScript Type Definitions
```

---

## ⚙️ Persyaratan Sistem

- [Node.js](https://nodejs.org/) v18.18+ atau v20+
- Akun [Supabase](https://supabase.com/) (Free Tier atau Pro)
- Git

---

## 💻 Panduan Instalasi Lokal (*Development*)

### 1. Kloning Repositori & Install Dependensi

```bash
git clone https://github.com/arifinnh31/herbalverify-app.git
cd herbalverify-app
npm install
```

### 2. Konfigurasi Environment Variables

Salin template file konfigurasi `.env.example` ke `.env`:

```bash
cp .env.example .env
```

Isi variabel di dalam `.env` sesuai kredensial project Supabase Anda:
- `DATABASE_URL`: Connection string Transaction Pooler (Port 6543)
- `DIRECT_URL`: Connection string Session Pooler / Direct (Port 5432)
- `NEXT_PUBLIC_SUPABASE_URL`: URL Project Supabase
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Anon Key Supabase
- `NEXT_PUBLIC_SITE_URL`: `http://localhost:3000`

### 3. Sinkronisasi Database & Seeding

Jalankan perintah berikut untuk menyinkronkan skema Prisma ke Supabase dan mengisi data awal:

```bash
npx prisma db push --force-reset && npx prisma db seed
```

*(Opsional: Jalankan `npx prisma studio` untuk melihat data secara visual di browser).*

### 4. Konfigurasi Supabase Storage

1. Buka dashboard Supabase > **Storage**.
2. Buat bucket baru bernama `products`.
3. Aktifkan opsi **Public Bucket**.

### 5. Jalankan Server Development

```bash
npm run dev
```

Buka `http://localhost:3000` pada browser Anda.

---

## 🚀 Panduan Deployment ke Vercel

1. **Push ke GitHub**: Pastikan repository Anda sudah di-*push* ke GitHub.
2. **Import ke Vercel**:
   - Masuk ke Vercel Dashboard, klik **"Add New" > "Project"**, lalu pilih repository `herbalverify-app`.
   - Di bagian **Environment Variables**, tambahkan seluruh variabel yang ada di `.env` lokal Anda:
     - `DATABASE_URL`
     - `DIRECT_URL`
     - `NEXT_PUBLIC_SUPABASE_URL`
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
     - `NEXT_PUBLIC_SITE_URL` (Isi dengan domain Vercel Anda, contoh: `https://herbalverify.vercel.app`)
   - Klik **Deploy**.
3. **Konfigurasi URL Supabase**:
   - Buka Supabase Dashboard > **Authentication** > **URL Configuration**.
   - Masukkan URL domain Vercel Anda pada bagian **Site URL** dan **Redirect URLs** (tambahkan `https://domain-anda.vercel.app/**`).

---

## 📄 Lisensi & Hak Cipta

Dikembangkan dengan dedikasi untuk menjaga integritas dan keaslian produk herbal & kesehatan resmi.
