# Frontend Fix Asset Management

Frontend aplikasi manajemen asset menggunakan Next.js 14 dengan TypeScript.

## Teknologi
- Next.js 14
- React 18
- TypeScript
- CSS Modules

## Fitur
✅ Login/Logout dengan session-based authentication
✅ Dashboard dengan tabel asset
✅ CRUD lengkap (Create, Read, Update, Delete)
✅ Modal form untuk tambah/edit asset
✅ Format currency Indonesia
✅ Status badge dengan warna
✅ Responsive design

## Setup & Installation

### 1. Install Dependencies
```bash
cd frontend-asset
npm install
```

### 2. Environment Configuration
File `.env.local` sudah dikonfigurasi dengan:
```
NEXT_PUBLIC_API_URL=http://localhost:8080
```

### 3. Jalankan Development Server
```bash
npm run dev
```

Aplikasi akan berjalan di `http://localhost:3000`

## Struktur Project
```
frontend-asset/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── globals.css         # Global styles
│   ├── page.tsx            # Login page
│   └── dashboard/
│       └── page.tsx        # Dashboard page
├── lib/
│   └── api.ts              # API client functions
├── .env.local              # Environment variables
└── package.json
```

## Cara Menggunakan

### 1. Login
- Buka `http://localhost:3000`
- Login dengan kredensial:
  - Username: `admin` / Password: `admin123`
  - Username: `user` / Password: `user123`

### 2. Dashboard
- Lihat semua asset dalam tabel
- Klik "Tambah Asset" untuk membuat asset baru
- Klik "Edit" untuk mengubah asset
- Klik "Hapus" untuk menghapus asset

### 3. Form Asset
Field yang tersedia:
- Nama Asset
- Kategori
- Deskripsi
- Status (ACTIVE, MAINTENANCE, RETIRED)
- Harga Pembelian
- Lokasi

## API Integration
Frontend terintegrasi dengan backend Spring Boot melalui:
- Session-based authentication dengan cookies
- RESTful API endpoints
- CORS enabled untuk localhost:3000

## Build untuk Production
```bash
npm run build
npm start
```

## Catatan
- Pastikan backend Spring Boot sudah berjalan di `http://localhost:8080`
- Browser harus support cookies untuk authentication
- CORS sudah dikonfigurasi di backend untuk localhost:3000
