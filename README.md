# HRMS 88 Web

HRMS 88 Web adalah aplikasi web Human Resource Management System untuk pengelolaan operasional karyawan, seperti absensi, jadwal, cuti/izin, pengumuman, report harian, dan data gaji. Aplikasi ini dibangun dengan React + Vite dan terintegrasi dengan API backend.

## Tech Stack

- React 18
- Vite
- React Router
- Axios
- PWA (`vite-plugin-pwa`)

## Menjalankan Project

```bash
npm install
npm run dev
```

## Script

- `npm run dev` - jalankan development server
- `npm run build` - build production
- `npm run preview` - preview hasil build
- `npm run lint` - jalankan ESLint

## Environment

Buat file `.env` dan sesuaikan variabel yang dibutuhkan, contoh:

```env
VITE_API_BASE_URL=http://localhost:3000
```