import { useEffect, useState } from 'react';
import {
  Users,
  Wifi,
  DollarSign,
  FileText,
  Percent,
  AlertTriangle,
  ShieldAlert,
  Activity,
  CheckCircle2,
  Layers,
  ArrowUpRight,
} from 'lucide-react';
import {
  LineChart,
  Line,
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
import { getOverviewInsight } from '@/services/insightService';
import type { OverviewInsightData } from '@/mock-data/insights/overview';
import { formatCurrency, formatNumber } from '@/utils/format';

const COLORS = ['#102a43', '#243b53', '#334e68', '#486581', '#627d98'];

export default function Overview() {
  const { t, lang } = useLanguage();
  const [data, setData] = useState<OverviewInsightData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getOverviewInsight().then((res) => {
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

  const { kpis, revenueVsPayment, customerGrowth, packageMix, cashPressureTrend, revenueAtRiskCustomers, alerts, analysis } = data;

  const riskColumns: Column<OverviewInsightData['revenueAtRiskCustomers'][0]>[] = [
    {
      key: 'customerCode',
      header: 'Kode Pelanggan',
      render: (row) => (
        <div>
          <span className="font-semibold text-navy-900">{row.customerCode}</span>
          <p className="text-xs text-slate-500">{row.customerName}</p>
        </div>
      ),
    },
    {
      key: 'plan',
      header: 'Paket Layanan',
      render: (row) => <span className="text-xs font-medium text-slate-700">{row.plan}</span>,
    },
    {
      key: 'monthlyFee',
      header: 'Tagihan Bulanan',
      render: (row) => <span className="text-xs font-medium">{formatCurrency(row.monthlyFee)}</span>,
    },
    {
      key: 'overdueDays',
      header: 'Keterlambatan',
      render: (row) => (
        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
          {row.overdueDays} Hari
        </span>
      ),
    },
    {
      key: 'unpaidAmount',
      header: 'Total Tunggakan',
      render: (row) => (
        <span className="font-bold text-red-600 text-xs">
          {formatCurrency(row.unpaidAmount)}
        </span>
      ),
    },
    {
      key: 'riskLevel',
      header: 'Tingkat Risiko',
      render: (row) => {
        const badgeClasses: Record<string, string> = {
          HIGH: 'bg-red-100 text-red-700 border-red-200',
          MEDIUM: 'bg-amber-100 text-amber-700 border-amber-200',
          LOW: 'bg-blue-100 text-blue-700 border-blue-200',
        };
        const badgeClass = badgeClasses[row.riskLevel] || 'bg-slate-100 text-slate-700 border-slate-200';
        return (
          <span className={`px-2 py-0.5 rounded text-[11px] font-bold border ${badgeClass}`}>
            {row.riskLevel}
          </span>
        );
      },
    },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <PageHeader
        titleKey="overview"
        subtitle={lang === 'id' ? 'Ringkasan performa bisnis, kesehatan keuangan, dan operasional GARNET ISP' : 'Executive summary of business performance, financial health, & ISP operations'}
      />

      {/* Main KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <KpiCard
          title={t('activeCustomers')}
          value={formatNumber(kpis.activeCustomers)}
          change={kpis.activeCustomersChange}
          changeType="up"
          icon={Users}
        />
        <KpiCard
          title={t('mrr')}
          value={formatCurrency(kpis.mrr)}
          change={kpis.mrrChange}
          changeType="up"
          icon={DollarSign}
        />
        <KpiCard
          title={t('outstandingAR')}
          value={formatCurrency(kpis.unpaidAR)}
          change={kpis.unpaidARChange}
          changeType="up"
          icon={FileText}
        />
        <KpiCard
          title={t('collectionRate')}
          value={`${kpis.collectionRate}%`}
          change={kpis.collectionRateChange}
          changeType="up"
          icon={Percent}
        />
        <KpiCard
          title={t('stockAlerts')}
          value={kpis.stockAlerts}
          description={lang === 'id' ? 'SKU butuh restock' : 'SKUs need restock'}
          changeType="down"
          icon={AlertTriangle}
        />
      </div>

      {/* Additional Key Metrics Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase">{t('cashPressure')}</p>
            <p className="text-xl font-extrabold text-navy-900 mt-1">{kpis.cashPressureRatio}x Cover</p>
            <p className="text-[11px] text-emerald-600 font-medium mt-0.5">
              {lang === 'id' ? 'AR Due menutupi seluruh liabilitas AP' : 'AR Due fully covers AP due'}
            </p>
          </div>
          <div className="h-10 w-10 rounded-lg bg-navy-50 flex items-center justify-center text-navy-700">
            <Activity className="h-5 w-5" />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase">{t('revenueAtRisk')}</p>
            <p className="text-xl font-extrabold text-red-600 mt-1">{formatCurrency(kpis.revenueAtRisk)}</p>
            <p className="text-[11px] text-slate-500 mt-0.5">
              {lang === 'id' ? '5 Akun menunggak > 14 hari' : '5 accounts overdue > 14 days'}
            </p>
          </div>
          <div className="h-10 w-10 rounded-lg bg-red-50 flex items-center justify-center text-red-600">
            <ShieldAlert className="h-5 w-5" />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase">{t('dataQuality')}</p>
            <p className="text-xl font-extrabold text-emerald-600 mt-1">{kpis.dataQualityScore}%</p>
            <p className="text-[11px] text-slate-500 mt-0.5">
              {lang === 'id' ? 'Integritas data & sinkronisasi billing' : 'Data integrity & billing sync'}
            </p>
          </div>
          <div className="h-10 w-10 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600">
            <CheckCircle2 className="h-5 w-5" />
          </div>
        </div>
      </div>

      {/* Main Charts: Revenue vs Payment & Customer Growth */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard
          title={t('revenueVsPayment')}
          subtitle={lang === 'id' ? 'Tren tagihan bulanan vs realisasi penerimaan kas' : 'Monthly billed revenue vs actual cash collection'}
        >
          <ResponsiveContainer width="100%" height={290}>
            <BarChart data={revenueVsPayment} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="month" stroke="#64748b" fontSize={12} tickLine={false} />
              <YAxis
                stroke="#64748b"
                fontSize={11}
                tickFormatter={(v) => `Rp${(v / 1000000).toFixed(0)}M`}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                formatter={(val) => [formatCurrency(Number(val) || 0), '']}
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', color: '#fff' }}
              />
              <Legend />
              <Bar dataKey="revenue" name={lang === 'id' ? 'Tagihan (Revenue)' : 'Billed Revenue'} fill="#102a43" radius={[4, 4, 0, 0]} />
              <Bar dataKey="payment" name={lang === 'id' ? 'Pembayaran Diterima' : 'Payment Received'} fill="#486581" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard
          title={t('customerGrowth')}
          subtitle={lang === 'id' ? 'Pertumbuhan total pelanggan & penambahan bulanan' : 'Total subscribers and monthly new installations'}
        >
          <ResponsiveContainer width="100%" height={290}>
            <LineChart data={customerGrowth} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="month" stroke="#64748b" fontSize={12} tickLine={false} />
              <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip
                formatter={(val) => [formatNumber(Number(val) || 0), '']}
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', color: '#fff' }}
              />
              <Legend />
              <Line type="monotone" dataKey="total" name={lang === 'id' ? 'Total Pelanggan' : 'Total Subscribers'} stroke="#102a43" strokeWidth={3} dot={{ r: 4, fill: '#102a43' }} />
              <Line type="monotone" dataKey="newCustomers" name={lang === 'id' ? 'Pelanggan Baru' : 'New Installs'} stroke="#0284c7" strokeWidth={2} strokeDasharray="4 4" dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Secondary Charts: Package Mix & Cash Pressure Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ChartCard
          title={t('packageMix')}
          subtitle={lang === 'id' ? 'Distribusi port pelanggan berdasarkan paket' : 'Subscriber port distribution by package plan'}
          className="lg:col-span-1"
        >
          <div className="flex flex-col items-center">
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={packageMix}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={3}
                >
                  {packageMix.map((entry, index) => (
                    <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(val, name) => [`${formatNumber(Number(val))} Pelanggan`, name]}
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="w-full space-y-1.5 mt-2">
              {packageMix.map((pkg, idx) => (
                <div key={pkg.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                    <span className="text-slate-600 font-medium">{pkg.name}</span>
                  </div>
                  <span className="font-bold text-navy-900">{pkg.value} ({((pkg.value / 1428) * 100).toFixed(0)}%)</span>
                </div>
              ))}
            </div>
          </div>
        </ChartCard>

        <ChartCard
          title={t('cashPressure')}
          subtitle={lang === 'id' ? 'Proyeksi tagihan piutang (AR) vs kewajiban hutang supplier (AP)' : 'Projected receivables (AR) vs supplier payables (AP)'}
          className="lg:col-span-2"
        >
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={cashPressureTrend} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="period" stroke="#64748b" fontSize={12} tickLine={false} />
              <YAxis
                stroke="#64748b"
                fontSize={11}
                tickFormatter={(v) => `Rp${(v / 1000000).toFixed(0)}M`}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                formatter={(val) => [formatCurrency(Number(val) || 0), '']}
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', color: '#fff' }}
              />
              <Legend />
              <Bar dataKey="arDue" name={lang === 'id' ? 'Piutang Masuk (AR Due)' : 'Receivables In'} fill="#102a43" radius={[4, 4, 0, 0]} />
              <Bar dataKey="apDue" name={lang === 'id' ? 'Hutang Keluar (AP Due)' : 'Payables Out'} fill="#94a3b8" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Analysis Panel */}
      <AnalysisPanel text={analysis[lang]} />

      {/* Risk Alerts */}
      <AlertList items={alerts} />

      {/* Top Revenue At Risk Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-navy-900 flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 text-red-600" />
              {t('topRiskCustomers')}
            </h3>
            <p className="text-xs text-slate-500">
              {lang === 'id' ? 'Daftar akun berisiko tinggi dengan tunggakan lebih dari 14 hari kerja' : 'High-risk customer accounts with outstanding overdue balances > 14 days'}
            </p>
          </div>
        </div>
        <DataTable
          columns={riskColumns}
          data={revenueAtRiskCustomers}
          searchable={false}
          pageSize={5}
          emptyMessage={t('noData')}
        />
      </div>
    </div>
  );
}
