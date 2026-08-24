import type { AlertItem } from '@/components/common/AlertList';

export interface CommercialInsightData {
  kpis: {
    activeCustomers: number;
    activeCustomersChange?: string;
    activeSubs: number;
    activeSubsChange?: string;
    mrr: number;
    mrrChange?: string;
    unpaidCustomers: number;
    unpaidCustomersChange?: string;
    avgTenureMonths: number;
    churnRate: number;
    churnRateChange?: string;
    arpu: number;
    customersWithoutSub: number;
  };
  customerGrowth: {
    month: string;
    total: number;
    newSubs: number;
  }[];
  packageMix: {
    name: string;
    revenue: number;
  }[];
  customersByCity: {
    city: string;
    customers: number;
  }[];
  arAging: {
    bucket: string;
    amount: number;
  }[];
  installationsPerMonth: {
    month: string;
    home: number;
    business: number;
    enterprise: number;
  }[];
  billingDayDistribution: {
    day: string;
    count: number;
  }[];
  topUnpaidCustomers: {
    code: string;
    name: string;
    phone: string;
    city: string;
    package: string;
    unpaidMonths: number;
    amount: number;
    dueDate: string;
  }[];
  topRevenueCustomers: {
    code: string;
    name: string;
    plan: string;
    tenure: string;
    mrr: number;
  }[];
  alerts: AlertItem[];
  analysis: {
    id: string;
    en: string;
  };
}

export const commercialInsightMock: CommercialInsightData = {
  kpis: {
    activeCustomers: 1428,
    activeCustomersChange: '+8.4% vs kuartal lalu',
    activeSubs: 1512,
    activeSubsChange: '+9.1% MoM',
    mrr: 582450000,
    mrrChange: '+6.2% MoM',
    unpaidCustomers: 38,
    unpaidCustomersChange: '-15.5% vs bln lalu',
    avgTenureMonths: 18.4,
    churnRate: 0.8,
    churnRateChange: 'Sangat rendah (< 1%)',
    arpu: 385200,
    customersWithoutSub: 6,
  },
  customerGrowth: [
    { month: 'Sep', total: 1180, newSubs: 70 },
    { month: 'Okt', total: 1235, newSubs: 78 },
    { month: 'Nov', total: 1290, newSubs: 74 },
    { month: 'Des', total: 1340, newSubs: 65 },
    { month: 'Jan', total: 1385, newSubs: 62 },
    { month: 'Feb', total: 1428, newSubs: 68 },
  ],
  packageMix: [
    { name: 'Home 20M', revenue: 112500000 },
    { name: 'Home 50M', revenue: 234000000 },
    { name: 'Biz Pro 100M', revenue: 126000000 },
    { name: 'Enterprise Ded', revenue: 84000000 },
    { name: 'Gamer 200M', revenue: 25950000 },
  ],
  customersByCity: [
    { city: 'Jakarta Selatan', customers: 460 },
    { city: 'Jakarta Barat', customers: 340 },
    { city: 'Tangerang', customers: 285 },
    { city: 'Bekasi', customers: 215 },
    { city: 'Depok', customers: 128 },
  ],
  arAging: [
    { bucket: '1-7 Hari', amount: 18500000 },
    { bucket: '8-14 Hari', amount: 12400000 },
    { bucket: '15-30 Hari', amount: 8200000 },
    { bucket: '> 30 Hari', amount: 4150000 },
  ],
  installationsPerMonth: [
    { month: 'Sep', home: 52, business: 14, enterprise: 4 },
    { month: 'Okt', home: 58, business: 16, enterprise: 4 },
    { month: 'Nov', home: 55, business: 15, enterprise: 4 },
    { month: 'Des', home: 48, business: 13, enterprise: 4 },
    { month: 'Jan', home: 45, business: 14, enterprise: 3 },
    { month: 'Feb', home: 49, business: 15, enterprise: 4 },
  ],
  billingDayDistribution: [
    { day: 'Tgl 1', count: 680 },
    { day: 'Tgl 10', count: 340 },
    { day: 'Tgl 15', count: 250 },
    { day: 'Tgl 25', count: 158 },
  ],
  topUnpaidCustomers: [
    {
      code: 'CUST-0892',
      name: 'PT Nusantara Global Solusi',
      phone: '+62 812-8899-0123',
      city: 'Jakarta Selatan',
      package: 'Enterprise Dedicated 1 Gbps',
      unpaidMonths: 2,
      amount: 25000000,
      dueDate: '10 Feb 2026',
    },
    {
      code: 'CUST-0412',
      name: 'CV Makmur Sentosa',
      phone: '+62 813-4455-8899',
      city: 'Jakarta Barat',
      package: 'Biz Pro 100M',
      unpaidMonths: 2,
      amount: 3700000,
      dueDate: '15 Feb 2026',
    },
    {
      code: 'CUST-1044',
      name: 'Hotel Grand Wijaya',
      phone: '+62 811-2233-7788',
      city: 'Tangerang',
      package: 'Biz Pro 200M',
      unpaidMonths: 1,
      amount: 3200000,
      dueDate: '20 Feb 2026',
    },
    {
      code: 'CUST-0551',
      name: 'Bima Satria (Villa Bali)',
      phone: '+62 856-7788-9900',
      city: 'Jakarta Selatan',
      package: 'Home 50 Mbps',
      unpaidMonths: 2,
      amount: 900000,
      dueDate: '01 Feb 2026',
    },
    {
      code: 'CUST-0720',
      name: 'Klinik Medika Prima',
      phone: '+62 818-9900-1122',
      city: 'Bekasi',
      package: 'Biz Pro 50M',
      unpaidMonths: 1,
      amount: 1200000,
      dueDate: '10 Feb 2026',
    },
  ],
  topRevenueCustomers: [
    {
      code: 'CUST-0012',
      name: 'Bank Mega Syariah Cab. Sudirman',
      plan: 'Dedicated Fiber 2 Gbps SLA 99.9%',
      tenure: '36 Bulan',
      mrr: 24000000,
    },
    {
      code: 'CUST-0045',
      name: 'PT Graha Finansial Asia',
      plan: 'Dedicated Fiber 1 Gbps + Backup Link',
      tenure: '28 Bulan',
      mrr: 18500000,
    },
    {
      code: 'CUST-0108',
      name: 'RS Siloam Regional Center',
      plan: 'Corporate Broadband 500M Dedicated',
      tenure: '24 Bulan',
      mrr: 14000000,
    },
    {
      code: 'CUST-0219',
      name: 'Universitas Bina Bangsa Tech Hub',
      plan: 'Campus Bandwidth 1 Gbps',
      tenure: '18 Bulan',
      mrr: 12500000,
    },
    {
      code: 'CUST-0330',
      name: 'Mall Senayan Square Managed Wifi',
      plan: 'Public Hotspot & Backbone 800M',
      tenure: '14 Bulan',
      mrr: 9800000,
    },
  ],
  alerts: [
    {
      id: 'alt-c1',
      title: 'Pertumbuhan Segmen Bisnis Pro Melampaui Target 15%',
      description: 'Penetrasi Biz Pro 100M dan 200M naik signifikan di koridor perkantoran TB Simatupang & BSD.',
      level: 'info',
    },
    {
      id: 'alt-c2',
      title: 'Tunggakan Pelanggan Korporat Tertua: 2 Bulan (PT Nusantara Global)',
      description: 'Perlu koordinasi langsung tim Account Manager sebelum penerapan auto-throttle bandwidth.',
      level: 'warning',
    },
    {
      id: 'alt-c3',
      title: 'Tingkat Churn Stabil di Angka 0.8% (Indikator Layanan Prima)',
      description: 'Program preventive maintenance optik berhasil menekan angka gangguan teknis pelanggan ritel.',
      level: 'info',
    },
  ],
  analysis: {
    id: 'Penetrasi penjualan GARNET ISP menunjukkan elastisitas permintaan yang tinggi pada segmen Home 50 Mbps (kontribusi 40.2% MRR) dan Biz Pro 100M. Tingkat retensi sangat terjaga dengan churn rate 0.8% dan rerata loyalitas pelanggan 18.4 bulan. Strategi bundling IP statis dan prioritas routing pada akun korporat berhasil meningkatkan ARPU menjadi Rp385.200 (+5.3% YoY). Rekomendasi taktis: implementasikan tiered late-fee policy untuk mempercepat pelunasan AR >15 hari.',
    en: 'GARNET ISP sales performance demonstrates robust demand elasticity in Home 50 Mbps (40.2% MRR contribution) and Biz Pro 100M segments. Customer stickiness remains outstanding with a 0.8% churn rate and 18.4-month average tenure. Static IP bundling and priority BGP peering for enterprise accounts successfully lifted blended ARPU to Rp385,200 (+5.3% YoY). Strategic recommendation: implement automated reminder escalation for receivables aging past 15 days.',
  },
};
