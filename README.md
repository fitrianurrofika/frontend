# GARNET - Internal ISP Business Intelligence Dashboard

Dashboard monitoring dan visualisasi data internal GARNET Surabaya.

## Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- React Router DOM
- Recharts
- Lucide React

## Menjalankan Project

```bash
cd garnet-dashboard
npm install
npm run dev
```

Buka http://localhost:5173

## Struktur Folder

```
src/
├── components/
│   ├── common/          # Komponen reusable (KpiCard, DataTable, StatusBadge, dll)
│   └── layout/          # Sidebar, Header, MainLayout
├── pages/               # Satu file per menu sidebar
│   ├── Dashboard.tsx
│   ├── Pelanggan.tsx
│   ├── ProdukLayanan.tsx
│   ├── BillingSales.tsx
│   ├── Inventory.tsx
│   ├── Procurement.tsx
│   ├── Akuntansi.tsx
│   ├── Organisasi.tsx
│   ├── Asset.tsx
│   └── AuditLog.tsx
├── mock-data/           # Mock data sesuai schema database
├── services/
│   └── dataService.ts   # Abstraction layer (ganti ke API nanti)
├── types/
│   └── index.ts         # TypeScript types berdasarkan schema DB
└── utils/
    ├── cn.ts
    └── format.ts        # Currency, date, number format Indonesia
```

## Catatan

- Frontend **READ-ONLY** — tidak ada CRUD
- Semua data saat ini berasal dari **mock data**
- Struktur mock data mengikuti schema database GARNET
- Untuk integrasi backend: ganti implementasi di `services/dataService.ts`
- Tidak ada backend, database, atau API di tahap ini

## Desain

- Dominan putih + aksen navy/biru tua
- Clean, corporate, enterprise BI dashboard
- Responsive (desktop, tablet, mobile)
