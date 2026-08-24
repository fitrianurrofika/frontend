import type { AlertItem } from '@/components/common/AlertList';

export interface OverviewInsightData {
  kpis: {
    activeCustomers: number;
    activeCustomersChange?: string;
    mrr: number;
    mrrChange?: string;
    unpaidAR: number;
    unpaidARChange?: string;
    collectionRate: number;
    collectionRateChange?: string;
    stockAlerts: number;
    cashPressureRatio: number;
    revenueAtRisk: number;
    dataQualityScore: number;
  };
  revenueVsPayment: {
    month: string;
    revenue: number;
    payment: number;
  }[];
  customerGrowth: {
    month: string;
    total: number;
    newCustomers: number;
  }[];
  packageMix: {
    name: string;
    value: number;
  }[];
  cashPressureTrend: {
    period: string;
    arDue: number;
    apDue: number;
  }[];
  revenueAtRiskCustomers: {
    customerCode: string;
    customerName: string;
    plan: string;
    monthlyFee: number;
    overdueDays: number;
    unpaidAmount: number;
    riskLevel: 'HIGH' | 'MEDIUM' | 'LOW';
  }[];
  alerts: AlertItem[];
  analysis: {
    id: string;
    en: string;
  };
}

export const overviewInsightMock: OverviewInsightData = {
  kpis: {
    activeCustomers: 1428,
    activeCustomersChange: '+8.4% vs bln lalu',
    mrr: 582450000,
    mrrChange: '+6.2% MoM',
    unpaidAR: 43250000,
    unpaidARChange: '-12.8% tertagih',
    collectionRate: 94.2,
    collectionRateChange: '+2.1% efektivitas',
    stockAlerts: 4,
    cashPressureRatio: 2.4,
    revenueAtRisk: 14850000,
    dataQualityScore: 98.7,
  },
  revenueVsPayment: [
    { month: 'Sep', revenue: 490000000, payment: 465000000 },
    { month: 'Okt', revenue: 512000000, payment: 490000000 },
    { month: 'Nov', revenue: 535000000, payment: 510000000 },
    { month: 'Des', revenue: 550000000, payment: 528000000 },
    { month: 'Jan', revenue: 568000000, payment: 545000000 },
    { month: 'Feb', revenue: 582450000, payment: 558200000 },
  ],
  customerGrowth: [
    { month: 'Sep', total: 1180, newCustomers: 65 },
    { month: 'Okt', total: 1235, newCustomers: 72 },
    { month: 'Nov', total: 1290, newCustomers: 68 },
    { month: 'Des', total: 1340, newCustomers: 60 },
    { month: 'Jan', total: 1385, newCustomers: 55 },
    { month: 'Feb', total: 1428, newCustomers: 58 },
  ],
  packageMix: [
    { name: 'Home 20 Mbps', value: 450 },
    { name: 'Home 50 Mbps', value: 520 },
    { name: 'Biz Pro 100M', value: 280 },
    { name: 'Enterprise Dedicated', value: 120 },
    { name: 'Gamer Ultra 200M', value: 58 },
  ],
  cashPressureTrend: [
    { period: '1-7 Feb', arDue: 185000000, apDue: 75000000 },
    { period: '8-14 Feb', arDue: 142000000, apDue: 62000000 },
    { period: '15-21 Feb', arDue: 128000000, apDue: 54000000 },
    { period: '22-28 Feb', arDue: 127450000, apDue: 58000000 },
  ],
  revenueAtRiskCustomers: [
    {
      customerCode: 'CUST-0892',
      customerName: 'PT Nusantara Global Solusi',
      plan: 'Enterprise Dedicated 1 Gbps',
      monthlyFee: 12500000,
      overdueDays: 24,
      unpaidAmount: 25000000,
      riskLevel: 'HIGH',
    },
    {
      customerCode: 'CUST-0412',
      customerName: 'CV Makmur Sentosa',
      plan: 'Biz Pro 100M',
      monthlyFee: 1850000,
      overdueDays: 19,
      unpaidAmount: 3700000,
      riskLevel: 'HIGH',
    },
    {
      customerCode: 'CUST-1044',
      customerName: 'Hotel Grand Wijaya',
      plan: 'Biz Pro 200M',
      monthlyFee: 3200000,
      overdueDays: 16,
      unpaidAmount: 3200000,
      riskLevel: 'MEDIUM',
    },
    {
      customerCode: 'CUST-0551',
      customerName: 'Bima Satria (Villa Bali)',
      plan: 'Home 50 Mbps',
      monthlyFee: 450000,
      overdueDays: 15,
      unpaidAmount: 900000,
      riskLevel: 'MEDIUM',
    },
    {
      customerCode: 'CUST-0720',
      customerName: 'Klinik Medika Prima',
      plan: 'Biz Pro 50M',
      monthlyFee: 1200000,
      overdueDays: 14,
      unpaidAmount: 1200000,
      riskLevel: 'LOW',
    },
  ],
  alerts: [
    {
      id: 'alt-1',
      title: 'Piutang Jatuh Tempo Menumpuk di 5 Pelanggan Bisnis',
      description: 'Total akumulasi tagihan berisiko mencapai Rp34.000.000 dengan durasi keterlambatan melebihi 14 hari.',
      level: 'critical',
    },
    {
      id: 'alt-2',
      title: 'Stok OLT GPON 16-Port di Gudang Jakarta Mendekati Ambang Minimum',
      description: 'Sisa stok 3 unit dari batas aman 5 unit di tengah antrian instalasi korporat.',
      level: 'warning',
    },
    {
      id: 'alt-3',
      title: 'Collection Rate Bulanan Melampaui Target KPI (94.2%)',
      description: 'Efektivitas penagihan meningkat didukung implementasi kanal Virtual Account dan auto-reminder WhatsApp.',
      level: 'info',
    },
  ],
  analysis: {
    id: 'Kinerja operasional GARNET ISP pada kuartal berjalan berada pada momentum pertumbuhan solid dengan Monthly Recurring Revenue (MRR) mencapai Rp582,45 Juta dan tingkat retensi pelanggan aktif 98,2%. Collection rate 94,2% menunjukkan solvabilitas arus kas sangat sehat dengan rasio penutup piutang/hutang 2.4x. Fokus mitigasi risiko perlu diarahkan pada penagihan 5 akun korporat yang menunggak di atas 14 hari serta restock perangkat GPON OLT untuk memastikan jadwal ekspansi jaringan tepat waktu.',
    en: 'GARNET ISP operations in the current period demonstrate strong commercial momentum with Monthly Recurring Revenue (MRR) reaching Rp582.45M and active subscriber retention of 98.2%. The 94.2% collection rate ensures healthy cash flow solvency with a 2.4x AR/AP cash coverage ratio. Immediate risk mitigation should focus on accelerating receivables recovery from 5 corporate accounts overdue >14 days and restocking GPON OLT units to support upcoming network deployments.',
  },
};
