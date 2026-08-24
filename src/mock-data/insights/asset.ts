import type { AlertItem } from '@/components/common/AlertList';

export interface AssetInsightData {
  kpis: {
    totalAssets: number;
    totalAssetsChange?: string;
    assetValue: number;
    assetValueChange?: string;
    withoutPicCount: number;
    withoutPicChange?: string;
    activeAssetRatio: number;
    avgAssetAgeYears: number;
    capexIntensity: number;
    totalDepreciationYTD: number;
  };
  valueByDepartment: {
    department: string;
    value: number;
  }[];
  categoryMix: {
    category: string;
    value: number;
  }[];
  statusMix: {
    status: string;
    count: number;
  }[];
  ageDistribution: {
    bracket: string;
    totalValue: number;
  }[];
  topValueAssets: {
    code: string;
    name: string;
    category: string;
    department: string;
    pic: string;
    purchaseDate: string;
    value: number;
    status: string;
  }[];
  assetsWithoutPic: {
    code: string;
    name: string;
    location: string;
    value: number;
    status: string;
  }[];
  picAssetLoad: {
    picName: string;
    role: string;
    department: string;
    assetCount: number;
    totalValueManaged: number;
  }[];
  alerts: AlertItem[];
  analysis: {
    id: string;
    en: string;
  };
}

export const assetInsightMock: AssetInsightData = {
  kpis: {
    totalAssets: 148,
    totalAssetsChange: '+6 aset baru Q1',
    assetValue: 1845000000,
    assetValueChange: 'Valuasi buku prima',
    withoutPicCount: 4,
    withoutPicChange: '-2 aset tuntas PIC',
    activeAssetRatio: 94.6,
    avgAssetAgeYears: 2.1,
    capexIntensity: 24.8,
    totalDepreciationYTD: 142500000,
  },
  valueByDepartment: [
    { department: 'Network & NOC', value: 920000000 },
    { department: 'Engineering / FTTH', value: 450000000 },
    { department: 'Data Center & IT Ops', value: 285000000 },
    { department: 'Commercial & Sales', value: 110000000 },
    { department: 'Finance & General Affairs', value: 80000000 },
  ],
  categoryMix: [
    { category: 'Core Network & OLT GPON', value: 780000000 },
    { category: 'Optical Test & Splicing Tool', value: 340000000 },
    { category: 'Server, Storage & Datacenter', value: 320000000 },
    { category: 'Kendaraan Operasional Teknisi', value: 245000000 },
    { category: 'Power Backup & Genset UPS', value: 160000000 },
  ],
  statusMix: [
    { status: 'ACTIVE', count: 140 },
    { status: 'MAINTENANCE', count: 5 },
    { status: 'INACTIVE', count: 3 },
  ],
  ageDistribution: [
    { bracket: '< 1 Tahun (Baru)', totalValue: 540000000 },
    { bracket: '1-2 Tahun (Prima)', totalValue: 680000000 },
    { bracket: '2-3 Tahun (Optimal)', totalValue: 420000000 },
    { bracket: '> 3 Tahun (Depresiasi Lanjut)', totalValue: 205000000 },
  ],
  topValueAssets: [
    {
      code: 'AST-NOC-001',
      name: 'Huawei SmartAX MA5800-X7 OLT GPON (16-Port Cards)',
      category: 'Core Network',
      department: 'Network & NOC',
      pic: 'Budi Santoso (Lead NOC)',
      purchaseDate: '12 Jan 2025',
      value: 185000000,
      status: 'ACTIVE',
    },
    {
      code: 'AST-NOC-002',
      name: 'Cisco ASR 9001 Aggregation Services Core Router',
      category: 'Core Network',
      department: 'Network & NOC',
      pic: 'Budi Santoso (Lead NOC)',
      purchaseDate: '05 Mar 2024',
      value: 145000000,
      status: 'ACTIVE',
    },
    {
      code: 'AST-DC-004',
      name: 'Dell PowerEdge R750 Server Virtualization Node (2TB RAM)',
      category: 'Datacenter Server',
      department: 'Data Center & IT Ops',
      pic: 'Rian Pratama (SysAdmin)',
      purchaseDate: '18 Agu 2024',
      value: 115000000,
      status: 'ACTIVE',
    },
    {
      code: 'AST-FTTH-012',
      name: 'Fujikura 90S+ Core Alignment Fusion Splicer Kit',
      category: 'Optical Test Equipment',
      department: 'Engineering / FTTH',
      pic: 'Agus Setiawan (Supervisor FTTH)',
      purchaseDate: '10 Nov 2024',
      value: 85000000,
      status: 'ACTIVE',
    },
    {
      code: 'AST-VH-003',
      name: 'Daihatsu Gran Max Blindvan Operasional Rollout Jaringan',
      category: 'Kendaraan Lapangan',
      department: 'Engineering / FTTH',
      pic: 'Hendra Gunawan (Fleet Lead)',
      purchaseDate: '22 Feb 2025',
      value: 78000000,
      status: 'ACTIVE',
    },
  ],
  assetsWithoutPic: [
    {
      code: 'AST-OTDR-007',
      name: 'EXFO FTB-1v2 OTDR Mini Optical Tester',
      location: 'Lab Fiber Hub Surabaya',
      value: 48000000,
      status: 'ACTIVE',
    },
    {
      code: 'AST-UPS-014',
      name: 'APC Smart-UPS On-Line 10kVA Rackmount',
      location: 'POP Gandaria Jakarta',
      value: 34000000,
      status: 'ACTIVE',
    },
    {
      code: 'AST-GEN-002',
      name: 'Genset Silent Perkins 25kVA Backup POP',
      location: 'POP Dago Bandung',
      value: 62000000,
      status: 'ACTIVE',
    },
    {
      code: 'AST-SW-088',
      name: 'Juniper EX4300 48-Port Gigabit Switch',
      location: 'Gudang Cadangan Jakarta',
      value: 28000000,
      status: 'ACTIVE',
    },
  ],
  picAssetLoad: [
    {
      picName: 'Budi Santoso',
      role: 'Head of Network Operations (NOC)',
      department: 'Network & NOC',
      assetCount: 32,
      totalValueManaged: 620000000,
    },
    {
      picName: 'Agus Setiawan',
      role: 'Field Engineering Supervisor',
      department: 'Engineering / FTTH',
      assetCount: 28,
      totalValueManaged: 345000000,
    },
    {
      picName: 'Rian Pratama',
      role: 'Principal System Administrator',
      department: 'Data Center & IT Ops',
      assetCount: 22,
      totalValueManaged: 310000000,
    },
    {
      picName: 'Hendra Gunawan',
      role: 'Fleet & Logistik Coordinator',
      department: 'General Affairs',
      assetCount: 12,
      totalValueManaged: 195000000,
    },
  ],
  alerts: [
    {
      id: 'alt-a1',
      title: 'Terdapat 4 Aset Bernilai Rp172 Juta Belum Memiliki Penanggung Jawab (PIC)',
      description: 'Termasuk perangkat genset, UPS 10kVA, dan OTDR. Segera tetapkan PIC demi akuntabilitas audit fisik.',
      level: 'warning',
    },
    {
      id: 'alt-a2',
      title: '94.6% Aset Tetap Berstatus Aktif & Beroperasi Normal',
      description: 'Seluruh perangkat core router dan OLT GPON backbone beroperasi dengan uptime 99.98%.',
      level: 'info',
    },
    {
      id: 'alt-a3',
      title: 'Jadwal Kalibrasi Fusion Splicer & OTDR Mendatang (Maret 2026)',
      description: 'Perangkat uji lab optik dijadwalkan masuk masa re-sertifikasi pabrikan resmi.',
      level: 'info',
    },
  ],
  analysis: {
    id: 'Valuasi aset tetap GARNET ISP tercatat sebesar Rp1,845 Miliar dengan porsi terbesar terkonsentrasi pada Core Network OLT GPON (42.2%) dan Perangkat Uji Serat Optik (18.4%). Rasio kesehatan operasional aset mencapai 94.6% aktif normal. Rata-rata usia aset 2.1 tahun mengindikasikan infrastruktur telekomunikasi perusahaan berada pada fase keandalan tertinggi (prima). Rekomendasi mendesak: segera terbitkan SK penunjukan PIC untuk 4 aset high-value yang saat ini belum terdaftar penanggung jawab fisiknya.',
    en: 'Fixed asset capitalized valuation stands at Rp1.845 Billion, primarily allocated into Core GPON OLT infrastructure (42.2%) and Precision Optical Test Kits (18.4%). Operational asset health index reaches 94.6% active status. Average asset age of 2.1 years indicates the company backbone is operating within its peak lifecycle performance window. Urgent action: designate formal custodian assignments for 4 unassigned high-value hardware units.',
  },
};
