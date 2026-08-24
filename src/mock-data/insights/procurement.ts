import type { AlertItem } from '@/components/common/AlertList';

export interface ProcurementInsightData {
  kpis: {
    totalPO: number;
    totalPOChange?: string;
    totalSpend: number;
    totalSpendChange?: string;
    activeSuppliers: number;
    activeSuppliersChange?: string;
    openAP: number;
    openAPChange?: string;
    leadTimeDays: number;
    leadTimeChange?: string;
    avgPOValue: number;
    discountCaptured: number;
    cancelledPORate: number;
  };
  spendTrendMonthly: {
    month: string;
    poValue: number;
    invoiceValue: number;
  }[];
  topSuppliers: {
    name: string;
    spend: number;
  }[];
  poStatusMix: {
    status: string;
    count: number;
    value: number;
  }[];
  itemsMostPurchased: {
    code: string;
    name: string;
    category: string;
    qtyPurchased: number;
    avgUnitPrice: number;
    totalSpend: number;
    primarySupplier: string;
  }[];
  poWithoutInvoice: {
    poNumber: string;
    supplier: string;
    date: string;
    amount: number;
    daysPending: number;
    status: string;
  }[];
  alerts: AlertItem[];
  analysis: {
    id: string;
    en: string;
  };
}

export const procurementInsightMock: ProcurementInsightData = {
  kpis: {
    totalPO: 42,
    totalPOChange: '+12% vs bln lalu',
    totalSpend: 310500000,
    totalSpendChange: '+8.5% investasi rollout',
    activeSuppliers: 16,
    activeSuppliersChange: 'Mitra tersertifikasi',
    openAP: 59200000,
    openAPChange: 'Jatuh tempo teratur',
    leadTimeDays: 4.2,
    leadTimeChange: 'Lebih cepat dari target 7 hari',
    avgPOValue: 7392850,
    discountCaptured: 7.8,
    cancelledPORate: 2.3,
  },
  spendTrendMonthly: [
    { month: 'Sep', poValue: 245000000, invoiceValue: 230000000 },
    { month: 'Okt', poValue: 260000000, invoiceValue: 255000000 },
    { month: 'Nov', poValue: 280000000, invoiceValue: 270000000 },
    { month: 'Des', poValue: 320000000, invoiceValue: 310000000 },
    { month: 'Jan', poValue: 295000000, invoiceValue: 290000000 },
    { month: 'Feb', poValue: 310500000, invoiceValue: 302000000 },
  ],
  topSuppliers: [
    { name: 'PT Fiber Optik Nusantara', spend: 98500000 },
    { name: 'CV Sinergi Mitra Jaringan', spend: 72000000 },
    { name: 'PT Huawei Tech Investment', spend: 58000000 },
    { name: 'PT Mikrotik Indonesia Distribusi', spend: 45000000 },
    { name: 'CV Sumber Listrik Mandiri', spend: 24500000 },
  ],
  poStatusMix: [
    { status: 'RECEIVED', count: 28, value: 215000000 },
    { status: 'APPROVED', count: 8, value: 58500000 },
    { status: 'SUBMITTED', count: 4, value: 28000000 },
    { status: 'DRAFT', count: 2, value: 9000000 },
  ],
  itemsMostPurchased: [
    {
      code: 'FO-DROP-1C',
      name: 'Kabel Drop Core Optik 1C (1000m/Drum)',
      category: 'Kabel Optik',
      qtyPurchased: 120,
      avgUnitPrice: 650000,
      totalSpend: 78000000,
      primarySupplier: 'PT Fiber Optik Nusantara',
    },
    {
      code: 'ONT-GPON-WIFI',
      name: 'Modem ONT GPON Dual Band AC1200',
      category: 'CPE / Modem',
      qtyPurchased: 350,
      avgUnitPrice: 210000,
      totalSpend: 73500000,
      primarySupplier: 'PT Huawei Tech Investment',
    },
    {
      code: 'ODP-16P-SPL',
      name: 'Optical Distribution Point (ODP) 16 Port',
      category: 'Pasif Optik',
      qtyPurchased: 85,
      avgUnitPrice: 380000,
      totalSpend: 32300000,
      primarySupplier: 'CV Sinergi Mitra Jaringan',
    },
    {
      code: 'ROUTER-RB4011',
      name: 'MikroTik RB4011iGS+RM Core Router',
      category: 'Active Device',
      qtyPurchased: 8,
      avgUnitPrice: 3450000,
      totalSpend: 27600000,
      primarySupplier: 'PT Mikrotik Indonesia Distribusi',
    },
    {
      code: 'SFP-10G-LR',
      name: 'SFP+ 10G Transceiver Single Mode 10km',
      category: 'Transceiver',
      qtyPurchased: 40,
      avgUnitPrice: 420000,
      totalSpend: 16800000,
      primarySupplier: 'CV Sinergi Mitra Jaringan',
    },
  ],
  poWithoutInvoice: [
    {
      poNumber: 'PO-2026-0042',
      supplier: 'PT Fiber Optik Nusantara',
      date: '16 Feb 2026',
      amount: 18500000,
      daysPending: 6,
      status: 'Barang Tiba di Gudang Utama, Menunggu Faktur Pajak',
    },
    {
      poNumber: 'PO-2026-0039',
      supplier: 'PT Mikrotik Indonesia',
      date: '14 Feb 2026',
      amount: 12400000,
      daysPending: 8,
      status: 'QoS & Serial Number Lolos Uji, Menanti e-Faktur Vendor',
    },
    {
      poNumber: 'PO-2026-0035',
      supplier: 'CV Sumber Listrik Mandiri',
      date: '10 Feb 2026',
      amount: 6800000,
      daysPending: 12,
      status: 'Baterai VRLA Genset Tiba di Gudang Sby, Berkas Invoice Belum Lengkap',
    },
  ],
  alerts: [
    {
      id: 'alt-p1',
      title: 'Lead Time Pemenuhan PO Membaik Signifikan Menjadi 4.2 Hari',
      description: 'Perjanjian SLA vendor pengadaan material cepat memangkas masa tunggu tim teknis lapangan.',
      level: 'info',
    },
    {
      id: 'alt-p2',
      title: 'Ada 3 PO Fisik Tiba Tanpa Faktur Tagihan Vendor (Pending AP Rp37.7M)',
      description: 'Tim Purchasing perlu mem-follow-up invoice & e-Faktur ke vendor agar tidak menghambat rekonsiliasi.',
      level: 'warning',
    },
    {
      id: 'alt-p3',
      title: 'Diskon Volume Berhasil Dihemat Sebesar Rp24.2 Juta (7.8%)',
      description: 'Konsolidasi belanja kabel drop optik dan ONT kuartalan berhasil menekan harga satuan unit.',
      level: 'info',
    },
  ],
  analysis: {
    id: 'Pengadaan logistik dan perangkat ISP GARNET berjalan terencana dengan total belanja Rp310,5 Juta untuk mendukung penambahan port FTTH di 4 cluster baru. Efisiensi procurement tercapai melalui diskon volume sebesar 7.8% pada pembelian kabel optik dan ONT. Lead time PO rata-rata 4.2 hari memastikan tidak ada proyek penarikan kabel yang tertunda akibat kekosongan material.',
    en: 'GARNET ISP hardware procurement operations remain on track with a monthly spend of Rp310.5M supporting FTTH capacity expansion across 4 new metropolitan clusters. Procurement efficiency achieved a 7.8% volume discount on bulk drop-cable and ONT shipments. Average PO fulfillment lead time of 4.2 days guarantees zero deployment downtime.',
  },
};
