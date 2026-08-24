import { useEffect, useState } from 'react';
import {
  ScrollText,
  Users,
  ShieldAlert,
  Moon,
  ShieldCheck,
  Lock,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import PageHeader from '@/components/common/PageHeader';
import KpiCard from '@/components/common/KpiCard';
import ChartCard from '@/components/common/ChartCard';
import AnalysisPanel from '@/components/common/AnalysisPanel';
import AlertList from '@/components/common/AlertList';
import DataTable, { type Column } from '@/components/common/DataTable';
import { useLanguage } from '@/context/LanguageContext';
import { getAuditInsight } from '@/services/insightService';
import type { AuditInsightData } from '@/mock-data/insights/audit';
import { formatNumber } from '@/utils/format';

const COLORS = ['#102a43', '#243b53', '#334e68', '#486581', '#627d98', '#829ab1'];

export default function AuditInsight() {
  const { t, lang } = useLanguage();
  const [data, setData] = useState<AuditInsightData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAuditInsight().then((res) => {
      setData(res);
      setLoading(false);
    });
  }, []);

  if (loading || !data) {
    return (
      <div className="p-6 flex items-center justify-center min-h-[400px] text-navy-800">
        <div className="flex items-center gap-3">
          <div className="h-5 w-5 border-2 border-navy-900 border-t-transparent rounded-full animate-spin" />
          <span className="text-sm font-medium">{t('loading')}</span>
        </div>
      </div>
    );
  }

  const {
    kpis,
    activityByModule,
    actionMix,
    dailyActivity,
    recentActivity,
    topActiveUsers,
    criticalActionsList,
    alerts,
    analysis,
  } = data;

  const activityCols: Column<AuditInsightData['recentActivity'][0]>[] = [
    {
      key: 'timestamp',
      header: 'Waktu & User',
      render: (row) => (
        <div>
          <span className="font-semibold text-navy-900 text-xs">{row.userName}</span>
          <span className="text-[10px] text-slate-500 block">{row.userRole} · {row.timestamp}</span>
        </div>
      ),
    },
    {
      key: 'action',
      header: 'Jenis Aksi',
      render: (row) => {
        const badgeClasses: Record<string, string> = {
          CREATE: 'bg-emerald-100 text-emerald-800 border-emerald-200',
          UPDATE: 'bg-blue-100 text-blue-800 border-blue-200',
          DELETE: 'bg-red-100 text-red-800 border-red-200',
          VIEW: 'bg-slate-100 text-slate-800 border-slate-200',
          LOGIN: 'bg-purple-100 text-purple-800 border-purple-200',
        };
        const badgeClass = badgeClasses[row.action] || 'bg-slate-100 text-slate-800 border-slate-200';
        return (
          <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${badgeClass}`}>
            {row.action}
          </span>
        );
      },
    },
    {
      key: 'module',
      header: 'Modul',
      render: (row) => <span className="text-xs font-semibold text-navy-900">{row.module}</span>,
    },
    {
      key: 'description',
      header: 'Keterangan Aktivitas',
      render: (row) => (
        <div>
          <p className="text-xs text-slate-800">{row.description}</p>
          <span className="text-[10px] text-slate-400">Target: {row.targetEntity}</span>
        </div>
      ),
    },
    {
      key: 'ipAddress',
      header: 'IP Address',
      render: (row) => <span className="text-xs font-mono text-slate-500">{row.ipAddress}</span>,
    },
  ];

  const criticalCols: Column<AuditInsightData['criticalActionsList'][0]>[] = [
    {
      key: 'timestamp',
      header: 'Waktu Eksekusi',
      render: (row) => <span className="text-xs text-slate-600">{row.timestamp}</span>,
    },
    {
      key: 'userName',
      header: 'Pelaku / User',
      render: (row) => <span className="font-bold text-navy-900 text-xs">{row.userName}</span>,
    },
    {
      key: 'action',
      header: 'Aksi Kritis',
      render: (row) => <span className="font-mono text-xs font-bold text-red-600">{row.action}</span>,
    },
    {
      key: 'impact',
      header: 'Dampak Perubahan',
      render: (row) => <span className="text-xs text-slate-700">{row.impact}</span>,
    },
    {
      key: 'riskScore',
      header: 'Risk Score',
      render: (row) => (
        <span
          className={`px-2 py-0.5 rounded text-[11px] font-bold border ${
            row.riskScore === 'HIGH'
              ? 'bg-red-100 text-red-700 border-red-200'
              : 'bg-amber-100 text-amber-700 border-amber-200'
          }`}
        >
          {row.riskScore}
        </span>
      ),
    },
  ];

  const userRankCols: Column<AuditInsightData['topActiveUsers'][0]>[] = [
    {
      key: 'fullName',
      header: 'Nama Staf / Operator',
      render: (row) => (
        <div>
          <span className="font-bold text-navy-900 text-xs">{row.fullName}</span>
          <p className="text-[10px] text-slate-500">@{row.userName} · {row.role}</p>
        </div>
      ),
    },
    {
      key: 'primaryModule',
      header: 'Fokus Modul Kerja',
      render: (row) => <span className="text-xs text-slate-700">{row.primaryModule}</span>,
    },
    {
      key: 'totalActions',
      header: 'Total Aksi (Events)',
      render: (row) => <span className="font-bold text-navy-900 text-xs">{formatNumber(row.totalActions)} Log</span>,
    },
    {
      key: 'lastActive',
      header: 'Aktivitas Terakhir',
      render: (row) => <span className="text-xs text-slate-500">{row.lastActive}</span>,
    },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <PageHeader
        titleKey="audit"
        subtitle={lang === 'id' ? 'Jejak audit kepatuhan, keamanan sistem, log mutasi data, dan tata kelola hak akses' : 'Security audit trails, role activity monitoring, system logs, and compliance'}
      />

      {/* Main KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          title={t('totalLogs')}
          value={formatNumber(kpis.totalLogs)}
          change={kpis.totalLogsChange}
          changeType="up"
          icon={ScrollText}
        />
        <KpiCard
          title={t('activeUsers')}
          value={kpis.activeUsers}
          change={kpis.activeUsersChange}
          changeType="neutral"
          icon={Users}
        />
        <KpiCard
          title="Aksi Kritis Terverifikasi"
          value={kpis.criticalActionsCount}
          description="Semua sesuai SOP"
          changeType="up"
          icon={ShieldAlert}
        />
        <KpiCard
          title="Skor Kepatuhan Audit"
          value={`${kpis.securityComplianceScore}%`}
          change="Memenuhi standar ISO"
          changeType="up"
          icon={ShieldCheck}
        />
      </div>

      {/* After Hours & Security Metric Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase">{t('afterHoursActivity')}</p>
            <p className="text-xl font-extrabold text-navy-900 mt-1">{kpis.afterHoursCount} Event</p>
            <p className="text-[11px] text-slate-500 mt-0.5">Tervalidasi sesuai jadwal maintenance window NOC</p>
          </div>
          <div className="h-10 w-10 rounded-lg bg-navy-50 flex items-center justify-center text-navy-700">
            <Moon className="h-5 w-5" />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase">Status Keamanan Akses (2FA)</p>
            <p className="text-xl font-extrabold text-emerald-600 mt-1">100% Enforced</p>
            <p className="text-[11px] text-emerald-600 font-medium mt-0.5">Seluruh privilege admin terlindungi</p>
          </div>
          <div className="h-10 w-10 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600">
            <Lock className="h-5 w-5" />
          </div>
        </div>
      </div>

      {/* Row 1 Charts: Activity by Module & Daily Activity Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard
          title={t('activityByModule')}
          subtitle={lang === 'id' ? 'Distribusi volume transaksi berdasarkan modul ERP' : 'Transaction log volume grouped by ERP module'}
        >
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={activityByModule} layout="vertical" margin={{ top: 10, right: 20, left: 40, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
              <XAxis type="number" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis type="category" dataKey="module" stroke="#64748b" fontSize={10} tickLine={false} width={130} />
              <Tooltip
                formatter={(val) => [`${formatNumber(Number(val))} Log`, 'Total Aksi']}
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', color: '#fff' }}
              />
              <Bar dataKey="actionCount" name="Total Aksi" fill="#102a43" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard
          title={t('dailyActivity')}
          subtitle={lang === 'id' ? 'Pola beban aktivitas sistem sepanjang 24 jam' : 'System workload and user transaction density across 24 hours'}
        >
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={dailyActivity} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="time" stroke="#64748b" fontSize={10} tickLine={false} />
              <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', color: '#fff' }}
              />
              <Legend />
              <Bar dataKey="reads" name="Lihat Data (Read)" fill="#102a43" />
              <Bar dataKey="writes" name="Ubah/Buat (Write)" fill="#486581" />
              <Bar dataKey="logins" name="Sesi Login" fill="#94a3b8" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Row 2: Action Mix Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ChartCard
          title={t('actionMix')}
          subtitle={lang === 'id' ? 'Komposisi tipe operasi data' : 'Data mutation operation mix'}
          className="lg:col-span-1"
        >
          <div className="flex flex-col items-center">
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie
                  data={actionMix}
                  dataKey="count"
                  nameKey="action"
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={75}
                  paddingAngle={3}
                >
                  {actionMix.map((entry, index) => (
                    <Cell key={entry.action} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(val, name) => [`${formatNumber(Number(val))} Log`, name]}
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="w-full space-y-1 mt-1">
              {actionMix.map((a, idx) => (
                <div key={a.action} className="flex items-center justify-between text-[11px]">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                    <span className="text-slate-600 font-medium">{a.action}</span>
                  </div>
                  <span className="font-bold text-navy-900">{formatNumber(a.count)}</span>
                </div>
              ))}
            </div>
          </div>
        </ChartCard>

        {/* Top Active Users */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-3">
          <div>
            <h3 className="text-sm font-bold text-navy-900">{t('topActiveUsers')}</h3>
            <p className="text-xs text-slate-500">
              {lang === 'id' ? 'Peringkat pengguna dengan produktivitas transaksi tertinggi di sistem' : 'Most active operators by logged transactional event volume'}
            </p>
          </div>
          <DataTable
            columns={userRankCols}
            data={topActiveUsers}
            searchable={false}
            pageSize={5}
            emptyMessage={t('noData')}
          />
        </div>
      </div>

      {/* Analysis Panel */}
      <AnalysisPanel text={analysis[lang]} />

      {/* Audit Alerts */}
      <AlertList items={alerts} />

      {/* Critical Actions Log */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-3">
        <div>
          <h3 className="text-sm font-bold text-navy-900 flex items-center gap-2">
            <ShieldAlert className="h-4 w-4 text-red-600" />
            {t('criticalActions')}
          </h3>
          <p className="text-xs text-slate-500">
            {lang === 'id' ? 'Log operasi berisiko tinggi yang mengubah konfigurasi master atau hak akses' : 'Security log tracking high-impact administrative actions'}
          </p>
        </div>
        <DataTable
          columns={criticalCols}
          data={criticalActionsList}
          searchable={false}
          pageSize={5}
          emptyMessage={t('noData')}
        />
      </div>

      {/* Recent System Activity Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-3">
        <div>
          <h3 className="text-sm font-bold text-navy-900">{t('recentActivity')}</h3>
          <p className="text-xs text-slate-500">
            {lang === 'id' ? 'Rekaman kronologis audit trail aktivitas pengguna real-time' : 'Real-time chronological user activity and data mutation log'}
          </p>
        </div>
        <DataTable
          columns={activityCols}
          data={recentActivity}
          searchable={false}
          pageSize={6}
          emptyMessage={t('noData')}
        />
      </div>
    </div>
  );
}
