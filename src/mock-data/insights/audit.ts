import type { AlertItem } from '@/components/common/AlertList';

export interface AuditInsightData {
  kpis: {
    totalLogs: number;
    totalLogsChange?: string;
    activeUsers: number;
    activeUsersChange?: string;
    criticalActionsCount: number;
    securityComplianceScore: number;
    afterHoursCount: number;
  };
  activityByModule: {
    module: string;
    actionCount: number;
  }[];
  actionMix: {
    action: string;
    count: number;
  }[];
  dailyActivity: {
    time: string;
    reads: number;
    writes: number;
    logins: number;
  }[];
  recentActivity: {
    id: number | string;
    userName: string;
    userRole: string;
    timestamp: string;
    action: 'CREATE' | 'UPDATE' | 'DELETE' | 'VIEW' | 'LOGIN';
    module: string;
    description: string;
    targetEntity: string;
    ipAddress: string;
  }[];
  topActiveUsers: {
    userName: string;
    fullName: string;
    role: string;
    primaryModule: string;
    totalActions: number;
    lastActive: string;
  }[];
  criticalActionsList: {
    timestamp: string;
    userName: string;
    action: string;
    impact: string;
    riskScore: 'HIGH' | 'MEDIUM' | 'LOW';
  }[];
  afterHoursEvents: {
    id: number | string;
    timestamp: string;
    userName: string;
    description: string;
  }[];
  alerts: AlertItem[];
  analysis: {
    id: string;
    en: string;
  };
}

export const auditInsightMock: AuditInsightData = {
  kpis: {
    totalLogs: 12840,
    totalLogsChange: '+14.2% audit coverage',
    activeUsers: 24,
    activeUsersChange: 'Semua role terlindungi 2FA',
    criticalActionsCount: 18,
    securityComplianceScore: 99.2,
    afterHoursCount: 12,
  },
  activityByModule: [
    { module: 'Billing & Invoice', actionCount: 4320 },
    { module: 'Customer & Subs', actionCount: 3450 },
    { module: 'Inventory & Stock', actionCount: 2280 },
    { module: 'Procurement / PO', actionCount: 1420 },
    { module: 'Accounting & Ledger', actionCount: 980 },
    { module: 'Asset Management', actionCount: 390 },
  ],
  actionMix: [
    { action: 'VIEW', count: 6850 },
    { action: 'UPDATE', count: 3120 },
    { action: 'CREATE', count: 2180 },
    { action: 'LOGIN', count: 640 },
    { action: 'DELETE', count: 50 },
  ],
  dailyActivity: [
    { time: '00:00 - 04:00', reads: 120, writes: 15, logins: 4 },
    { time: '04:00 - 08:00', reads: 450, writes: 80, logins: 22 },
    { time: '08:00 - 12:00', reads: 2850, writes: 1120, logins: 280 },
    { time: '12:00 - 16:00', reads: 2420, writes: 980, logins: 195 },
    { time: '16:00 - 20:00', reads: 1850, writes: 640, logins: 110 },
    { time: '20:00 - 24:00', reads: 480, writes: 110, logins: 29 },
  ],
  recentActivity: [
    {
      id: 101,
      userName: 'admin',
      userRole: 'Super Admin',
      timestamp: '23 Feb 2026 23:14:02',
      action: 'UPDATE',
      module: 'Billing',
      description: 'Rekonsiliasi status invoice INV-2026-0892 menjadi PAID via VA BCA',
      targetEntity: 'Invoice #INV-2026-0892',
      ipAddress: '192.168.10.15',
    },
    {
      id: 102,
      userName: 'siti.rahma',
      userRole: 'Finance Officer',
      timestamp: '23 Feb 2026 22:45:18',
      action: 'CREATE',
      module: 'Accounting',
      description: 'Posting entri jurnal penutupan kas harian cabang Surabaya',
      targetEntity: 'Journal #JE-2026-0044',
      ipAddress: '192.168.20.104',
    },
    {
      id: 103,
      userName: 'agus.noc',
      userRole: 'Network Engineer',
      timestamp: '23 Feb 2026 21:30:11',
      action: 'UPDATE',
      module: 'Customer',
      description: 'Upgrade bandwidth paket pelanggan CUST-0108 ke 500 Mbps',
      targetEntity: 'Subscription #SUB-00108',
      ipAddress: '10.200.1.5',
    },
    {
      id: 104,
      userName: 'budi.ops',
      userRole: 'Logistics Lead',
      timestamp: '23 Feb 2026 20:15:40',
      action: 'CREATE',
      module: 'Inventory',
      description: 'Catat mutasi penerimaan barang PO-2026-0042 (Kabel Drop 120 Roll)',
      targetEntity: 'StockLedger #SL-8842',
      ipAddress: '192.168.10.88',
    },
    {
      id: 105,
      userName: 'ferry.sales',
      userRole: 'Account Manager',
      timestamp: '23 Feb 2026 19:40:22',
      action: 'VIEW',
      module: 'Commercial',
      description: 'Melihat riwayat penagihan pelanggan VIP Bank Mega Syariah',
      targetEntity: 'Customer #CUST-0012',
      ipAddress: '192.168.10.32',
    },
    {
      id: 106,
      userName: 'admin',
      userRole: 'Super Admin',
      timestamp: '23 Feb 2026 18:05:00',
      action: 'LOGIN',
      module: 'Auth',
      description: 'Login berhasil dengan verifikasi 2FA Hardware Key',
      targetEntity: 'User #1 (admin)',
      ipAddress: '192.168.10.15',
    },
  ],
  topActiveUsers: [
    {
      userName: 'siti.rahma',
      fullName: 'Siti Rahmawati, S.Ak',
      role: 'Head of Billing & AR',
      primaryModule: 'Billing & Invoicing',
      totalActions: 3240,
      lastActive: '12 menit lalu',
    },
    {
      userName: 'agus.noc',
      fullName: 'Agus Setiawan',
      role: 'Senior NOC Operator',
      primaryModule: 'Customer Provisioning',
      totalActions: 2850,
      lastActive: '45 menit lalu',
    },
    {
      userName: 'budi.ops',
      fullName: 'Budi Santoso',
      role: 'Logistics & Warehouse Supervisor',
      primaryModule: 'Inventory Control',
      totalActions: 2120,
      lastActive: '1 jam lalu',
    },
    {
      userName: 'admin',
      fullName: 'Super Administrator',
      role: 'System Administrator',
      primaryModule: 'Security & Access Control',
      totalActions: 1890,
      lastActive: '5 menit lalu',
    },
    {
      userName: 'dimas.ar',
      fullName: 'Dimas Prasetyo',
      role: 'Finance Collector',
      primaryModule: 'Sales Payment Entry',
      totalActions: 1480,
      lastActive: '2 jam lalu',
    },
  ],
  criticalActionsList: [
    {
      timestamp: '23 Feb 2026 14:20',
      userName: 'admin',
      action: 'FORCE_PASSWORD_RESET',
      impact: 'Reset kredensial akses staf resign cabang Bandung',
      riskScore: 'HIGH',
    },
    {
      timestamp: '22 Feb 2026 11:15',
      userName: 'siti.rahma',
      action: 'VOID_INVOICE_BATCH',
      impact: 'Pembatalan 2 invoice salah tarif sebelum dikirim ke pelanggan',
      riskScore: 'HIGH',
    },
    {
      timestamp: '21 Feb 2026 16:40',
      userName: 'admin',
      action: 'BACKUP_SNAPSHOT_TRIGGER',
      impact: 'Trigger manual snapshot database MariaDB sebelum upgrade kernel',
      riskScore: 'MEDIUM',
    },
    {
      timestamp: '20 Feb 2026 09:10',
      userName: 'agus.noc',
      action: 'IP_POOL_REALLOCATION',
      impact: 'Penambahan alokasi subnet /24 pada router BGP core TB Simatupang',
      riskScore: 'MEDIUM',
    },
  ],
  afterHoursEvents: [
    {
      id: 'ah-1',
      timestamp: '23 Feb 2026 02:15:00',
      userName: 'agus.noc',
      description: 'Scheduled maintenance switch aggregation POP Gandaria',
    },
    {
      id: 'ah-2',
      timestamp: '22 Feb 2026 01:40:12',
      userName: 'admin',
      description: 'Siklus otomatis database vacuum & index optimization',
    },
  ],
  alerts: [
    {
      id: 'alt-au1',
      title: 'Skor Kepatuhan Audit Kemanan 99.2% (ISO 27001 Ready)',
      description: 'Seluruh akses tingkat administrator terisolasi, terenkripsi, dan mencatat IP serta mutasi detail.',
      level: 'info',
    },
    {
      id: 'alt-au2',
      title: 'Aktivitas Luar Jam Kerja (After-Hours) Tervalidasi Sesuai SOP',
      description: '12 event after-hours terkonfirmasi berkaitan dengan jadwal maintenance window resmi NOC.',
      level: 'info',
    },
    {
      id: 'alt-au3',
      title: 'Tidak Ada Upaya Brute-Force / Login Ilegal Terdeteksi',
      description: 'Firewall WAF dan rate limiting pada endpoint otentikasi berfungsi 100% efektif.',
      level: 'info',
    },
  ],
  analysis: {
    id: 'Tata kelola log dan keamanan audit GARNET ISP beroperasi pada standar kepatuhan tinggi (99.2% Security Compliance). Modul Billing dan Customer menghasilkan densitas aktivitas terbesar sesuai volume operasional harian. Seluruh 18 aksi berisiko kritis tercatat lengkap dengan jejak pelaku, stempel waktu, target objek, serta alamat IP terverifikasi. Tidak ditemukan anomali login atau eskalasi privilege ilegal.',
    en: 'GARNET ISP audit trail and access control frameworks operate at rigorous governance standards (99.2% Security Compliance). Billing and Customer modules represent the highest operational logging throughput. All 18 critical administrative operations are fully documented with immutable timestamps, target entity references, and verified source IPs. Zero anomalous logins or unauthorized privilege escalations were recorded.',
  },
};
