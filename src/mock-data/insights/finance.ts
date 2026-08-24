import type { AlertItem } from '@/components/common/AlertList';

export interface FinanceInsightData {
  kpis: {
    totalInvoice: number;
    totalInvoiceChange?: string;
    totalPayment: number;
    totalPaymentChange?: string;
    outstandingAR: number;
    outstandingARChange?: string;
    collectionRate: number;
    collectionRateChange?: string;
    dso: number;
    dsoChange?: string;
    partialPaymentRate: number;
    totalTaxCollected: number;
  };
  invoiceVsPaymentMonthly: {
    month: string;
    invoice: number;
    payment: number;
  }[];
  arAging: {
    range: string;
    amount: number;
  }[];
  apAging: {
    range: string;
    amount: number;
  }[];
  cashInOut: {
    month: string;
    cashIn: number;
    cashOut: number;
  }[];
  paymentMethodMix: {
    method: string;
    amount: number;
  }[];
  overdueTrend: {
    month: string;
    amount: number;
  }[];
  taxSummary: {
    month: string;
    ppnOut: number;
    ppnIn: number;
    netPpn: number;
  }[];
  collectorPerformance: {
    officerName: string;
    assignedTarget: number;
    collectedAmount: number;
    achievementRate: number;
    resolvedAccounts: number;
  }[];
  alerts: AlertItem[];
  analysis: {
    id: string;
    en: string;
  };
}

export const financeInsightMock: FinanceInsightData = {
  kpis: {
    totalInvoice: 582450000,
    totalInvoiceChange: '+6.2% vs bln lalu',
    totalPayment: 558200000,
    totalPaymentChange: '+7.8% realisasi',
    outstandingAR: 43250000,
    outstandingARChange: '-12.8% penagihan cepat',
    collectionRate: 94.2,
    collectionRateChange: '+2.1% efektivitas',
    dso: 14.5,
    dsoChange: 'Membaik dari 17.2 hari',
    partialPaymentRate: 3.4,
    totalTaxCollected: 57690000,
  },
  invoiceVsPaymentMonthly: [
    { month: 'Sep', invoice: 490000000, payment: 465000000 },
    { month: 'Okt', invoice: 512000000, payment: 490000000 },
    { month: 'Nov', invoice: 535000000, payment: 510000000 },
    { month: 'Des', invoice: 550000000, payment: 528000000 },
    { month: 'Jan', invoice: 568000000, payment: 545000000 },
    { month: 'Feb', invoice: 582450000, payment: 558200000 },
  ],
  arAging: [
    { range: '0-30 Hari (Lancar)', amount: 28500000 },
    { range: '31-60 Hari (Perhatian)', amount: 8400000 },
    { range: '61-90 Hari (Kurang Lancar)', amount: 4200000 },
    { range: '> 90 Hari (Macet)', amount: 2150000 },
  ],
  apAging: [
    { range: '0-30 Hari (Jatuh Tempo Normal)', amount: 35000000 },
    { range: '31-60 Hari (Vendor FO)', amount: 18000000 },
    { range: '61-90 Hari (Perangkat)', amount: 6200000 },
    { range: '> 90 Hari', amount: 0 },
  ],
  cashInOut: [
    { month: 'Sep', cashIn: 465000000, cashOut: 320000000 },
    { month: 'Okt', cashIn: 490000000, cashOut: 345000000 },
    { month: 'Nov', cashIn: 510000000, cashOut: 360000000 },
    { month: 'Des', cashIn: 528000000, cashOut: 380000000 },
    { month: 'Jan', cashIn: 545000000, cashOut: 375000000 },
    { month: 'Feb', cashIn: 558200000, cashOut: 390000000 },
  ],
  paymentMethodMix: [
    { method: 'BCA Virtual Account', amount: 245000000 },
    { method: 'Mandiri Bill / VA', amount: 155000000 },
    { method: 'BRI / BNI Transfer', amount: 88200000 },
    { method: 'QRIS & E-Wallet', amount: 48000000 },
    { method: 'Corporate Cheque / Giro', amount: 22000000 },
  ],
  overdueTrend: [
    { month: 'Sep', amount: 62000000 },
    { month: 'Okt', amount: 55000000 },
    { month: 'Nov', amount: 49000000 },
    { month: 'Des', amount: 46000000 },
    { month: 'Jan', amount: 44500000 },
    { month: 'Feb', amount: 43250000 },
  ],
  taxSummary: [
    { month: 'Sep', ppnOut: 48500000, ppnIn: 28000000, netPpn: 20500000 },
    { month: 'Okt', ppnOut: 50700000, ppnIn: 30200000, netPpn: 20500000 },
    { month: 'Nov', ppnOut: 53000000, ppnIn: 31500000, netPpn: 21500000 },
    { month: 'Des', ppnOut: 54500000, ppnIn: 33200000, netPpn: 21300000 },
    { month: 'Jan', ppnOut: 56200000, ppnIn: 32900000, netPpn: 23300000 },
    { month: 'Feb', ppnOut: 57690000, ppnIn: 34100000, netPpn: 23590000 },
  ],
  collectorPerformance: [
    {
      officerName: 'Ferry Ardiansyah (Lead AR Corporate)',
      assignedTarget: 180000000,
      collectedAmount: 174500000,
      achievementRate: 96.9,
      resolvedAccounts: 42,
    },
    {
      officerName: 'Siti Rahmawati (AR SME & Retail)',
      assignedTarget: 140000000,
      collectedAmount: 135800000,
      achievementRate: 97.0,
      resolvedAccounts: 128,
    },
    {
      officerName: 'Dimas Prasetyo (AR Retail & Kolektif)',
      assignedTarget: 120000000,
      collectedAmount: 112400000,
      achievementRate: 93.7,
      resolvedAccounts: 95,
    },
    {
      officerName: 'Wahyu Nugroho (Retention & Recovery)',
      assignedTarget: 80000000,
      collectedAmount: 74200000,
      achievementRate: 92.8,
      resolvedAccounts: 24,
    },
  ],
  alerts: [
    {
      id: 'alt-f1',
      title: 'Days Sales Outstanding (DSO) Turun Menjadi 14.5 Hari',
      description: 'Kecepatan perputaran kas meningkat signifikan, berada di atas benchmark industri ISP nasional (22 hari).',
      level: 'info',
    },
    {
      id: 'alt-f2',
      title: 'Setoran SPT Masa PPN 11% Siap Rekonsiliasi (Net Rp23.590.000)',
      description: 'Faktur Pajak Keluaran e-Faktur terbit lengkap dan siap pelaporan sebelum akhir bulan.',
      level: 'info',
    },
    {
      id: 'alt-f3',
      title: 'Piutang Macet (>90 Hari) Terisolasi di Bawah 5% dari Total AR',
      description: 'Total piutang macet Rp2.150.000 sedang dalam tahap final reminder & penarikan perangkat ODU/ONT.',
      level: 'warning',
    },
  ],
  analysis: {
    id: 'Likuiditas GARNET ISP berada pada level prima dengan operating cash flow bulanan surplus Rp168,2 Juta. Efektivitas penagihan kas masuk via Virtual Account otomatis (43.9% share) berhasil menekan Days Sales Outstanding (DSO) menjadi 14.5 hari. Rasio piutang lancar mencapai 65.9% dari total outstanding AR. Seluruh buku besar dan entri jurnal akuntansi seimbang (zero gap). Rekomendasi: manfaatkan early-payment discount dari supplier fiber optic untuk mengoptimalkan yield kas operasional.',
    en: 'GARNET ISP liquidity posture is exceptionally robust with a monthly net operating cash surplus of Rp168.2M. Automated Virtual Account payment channels (43.9% share) successfully shortened Days Sales Outstanding (DSO) to 14.5 days. Current receivables account for 65.9% of total outstanding AR. All general ledger balance sheets and journal lines are fully balanced with zero audit discrepancy. Recommendation: leverage supplier early-payment discount terms to optimize cash yields.',
  },
};
