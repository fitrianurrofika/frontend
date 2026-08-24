import type { AlertItem } from '@/components/common/AlertList';

export interface InventoryInsightData {
  kpis: {
    totalItems: number;
    totalItemsChange?: string;
    totalStockQty: number;
    totalStockQtyChange?: string;
    warehousesCount: number;
    lowStockItems: number;
    lowStockChange?: string;
    totalStockValue: number;
    zeroStockItems: number;
    avgTurnoverDays: number;
    inventoryAccuracyRate: number;
  };
  stockByWarehouse: {
    name: string;
    qty: number;
  }[];
  stockInOutMonthly: {
    month: string;
    inQty: number;
    outQty: number;
  }[];
  topMovingItems: {
    name: string;
    category: string;
    outQty: number;
    currentStock: number;
    reorderLevel: number;
  }[];
  categoryMix: {
    category: string;
    value: number;
  }[];
  slowDeadStock: {
    itemCode: string;
    itemName: string;
    warehouse: string;
    qty: number;
    totalValue: number;
    daysSinceLastMove: number;
    status: 'DEAD' | 'SLOW';
  }[];
  zeroStockItemsList: {
    code: string;
    name: string;
    category: string;
  }[];
  warehouseImbalance: {
    item: string;
    surplusWarehouse: string;
    surplusQty: number;
    deficitWarehouse: string;
    deficitQty: number;
    recommendation: string;
  }[];
  alerts: AlertItem[];
  analysis: {
    id: string;
    en: string;
  };
}

export const inventoryInsightMock: InventoryInsightData = {
  kpis: {
    totalItems: 84,
    totalItemsChange: 'Katalog SKU aktif',
    totalStockQty: 3420,
    totalStockQtyChange: '+5.4% perputaran',
    warehousesCount: 4,
    lowStockItems: 3,
    lowStockChange: 'Perlu restock segera',
    totalStockValue: 485000000,
    zeroStockItems: 1,
    avgTurnoverDays: 16.8,
    inventoryAccuracyRate: 99.4,
  },
  stockByWarehouse: [
    { name: 'Gudang Jakarta Pusat (Hub)', qty: 1650 },
    { name: 'Gudang Surabaya Timur', qty: 820 },
    { name: 'Gudang Bandung Dago', qty: 540 },
    { name: 'Gudang Semarang Kota', qty: 410 },
  ],
  stockInOutMonthly: [
    { month: 'Sep', inQty: 620, outQty: 580 },
    { month: 'Okt', inQty: 740, outQty: 690 },
    { month: 'Nov', inQty: 810, outQty: 750 },
    { month: 'Des', inQty: 890, outQty: 820 },
    { month: 'Jan', inQty: 780, outQty: 710 },
    { month: 'Feb', inQty: 850, outQty: 790 },
  ],
  topMovingItems: [
    {
      name: 'Modem ONT GPON WiFi Dual Band',
      category: 'CPE / ONT',
      outQty: 180,
      currentStock: 95,
      reorderLevel: 50,
    },
    {
      name: 'Kabel Drop Fiber Optik 1-Core 1000m',
      category: 'Kabel Drop',
      outQty: 65,
      currentStock: 28,
      reorderLevel: 20,
    },
    {
      name: 'Fast Connector SC/UPC Fiber Optik',
      category: 'Aksesoris Pasif',
      outQty: 420,
      currentStock: 650,
      reorderLevel: 200,
    },
    {
      name: 'Pigtail SC/UPC Simplex 1.5m',
      category: 'Aksesoris Pasif',
      outQty: 210,
      currentStock: 340,
      reorderLevel: 100,
    },
    {
      name: 'Patchcord Fiber SC-LC Duplex 3m',
      category: 'Kabel Patch',
      outQty: 95,
      currentStock: 120,
      reorderLevel: 40,
    },
  ],
  categoryMix: [
    { category: 'CPE & Modem ONT', value: 165000000 },
    { category: 'Kabel Optik & Drop Core', value: 142000000 },
    { category: 'Active Network Router/OLT', value: 98000000 },
    { category: 'Pasif ODP/OTB/Splitter', value: 52000000 },
    { category: 'Aksesoris & Tooling Kit', value: 28000000 },
  ],
  slowDeadStock: [
    {
      itemCode: 'MEDIA-CONV-100M',
      itemName: 'Fast Ethernet Media Converter 10/100M',
      warehouse: 'Gudang Bandung Dago',
      qty: 24,
      totalValue: 3600000,
      daysSinceLastMove: 120,
      status: 'DEAD',
    },
    {
      itemCode: 'SFP-1G-SX',
      itemName: 'SFP Transceiver Multi Mode 1G 550m',
      warehouse: 'Gudang Surabaya Timur',
      qty: 18,
      totalValue: 2700000,
      daysSinceLastMove: 95,
      status: 'SLOW',
    },
    {
      itemCode: 'VDSL-MODEM-ANNEX',
      itemName: 'Legacy VDSL2 Router Annex A',
      warehouse: 'Gudang Jakarta Pusat (Hub)',
      qty: 12,
      totalValue: 2400000,
      daysSinceLastMove: 180,
      status: 'DEAD',
    },
  ],
  zeroStockItemsList: [
    {
      code: 'FUSION-SPLICE-ELEC',
      name: 'Elektroda Cadangan Mesin Splicer Furukawa',
      category: 'Tooling & Maintenance',
    },
  ],
  warehouseImbalance: [
    {
      item: 'Kabel Drop Core Optik 1C (Drum)',
      surplusWarehouse: 'Gudang Jakarta Pusat',
      surplusQty: 18,
      deficitWarehouse: 'Gudang Semarang Kota',
      deficitQty: 10,
      recommendation: 'Transfer 10 drum via ekspedisi darat untuk antisipasi instalasi perumahan baru di Tembalang',
    },
    {
      item: 'Modem ONT GPON WiFi Dual Band',
      surplusWarehouse: 'Gudang Jakarta Pusat',
      surplusQty: 45,
      deficitWarehouse: 'Gudang Surabaya Timur',
      deficitQty: 25,
      recommendation: 'Kirim 25 unit ONT ke Hub Surabaya untuk memenuhi SPK pasang baru cluster Rungkut',
    },
  ],
  alerts: [
    {
      id: 'alt-i1',
      title: 'Elektroda Splicer Habis (Zero Stock) di Seluruh Gudang',
      description: 'Dibutuhkan segera untuk kalibrasi alat sambung fiber teknisi lapangan, PO pengganti telah dibuat.',
      level: 'critical',
    },
    {
      id: 'alt-i2',
      title: 'Akurasi Stok Opname Fisik vs Sistem Mencapai 99.4%',
      description: 'Audit cycle counting berkala di 4 gudang menunjukkan deviasi stok barang sangat minim.',
      level: 'info',
    },
    {
      id: 'alt-i3',
      title: 'Rekomendasi Rebalancing Stok Antar Cabang (Jakarta -> Surabaya/Semarang)',
      description: 'Transfer internal dapat memenuhi kebutuhan aktivasi tanpa perlu mengeluarkan dana belanja baru.',
      level: 'info',
    },
  ],
  analysis: {
    id: 'Manajemen persediaan logistik GARNET ISP berjalan sangat efektif dengan valuasi aset inventaris fisik Rp485 Juta dan perputaran stok rata-rata 16.8 hari. Tingkat akurasi stock opname 99.4% membuktikan pencatatan mutasi barang keluar-masuk (Stock Ledger) sangat tertib. Poin perbaikan: lakukan relokasi/transfer stok ONT dan Kabel Drop dari Jakarta ke Semarang dan Surabaya guna menyeimbangkan buffer stock tanpa meningkatkan CAPEX.',
    en: 'GARNET ISP inventory control operates at high efficiency with a total physical inventory valuation of Rp485M and a fast-moving turnover cycle of 16.8 days. Stock count audit accuracy of 99.4% validates rigorous stock ledger discipline across all 4 regional hubs. Key optimization: execute inter-warehouse transfers of ONTs and drop cables from Jakarta to regional branches to eliminate local stockouts without incurring procurement costs.',
  },
};
