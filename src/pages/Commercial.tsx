import { useEffect, useState } from 'react';
import {
  Users,
  Wifi,
  DollarSign,
  UserX,
  Clock,
  UserMinus,
  Crown,
  Building2,
  TrendingUp,
} from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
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
import { getCommercialInsight } from '@/services/insightService';
import type { CommercialInsightData } from '@/mock-data/insights/commercial';
import { formatCurrency, formatNumber } from '@/utils/format';

export default function Commercial() {
  const { t, lang } = useLanguage();
  const [data, setData] = useState<CommercialInsightData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCommercialInsight().then((res) => {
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
    customerGrowth,
    packageMix,
    customersByCity,
    arAging,
    installationsPerMonth,
    topUnpaidCustomers,
    topRevenueCustomers,
    alerts,
    analysis,
  } = data;

  const unpaidCols: Column<CommercialInsightData['topUnpaidCustomers'][0]>[] = [
    {
      key: 'code',
      header: 'Pelanggan',
      render: (row) => (
        <div>
          <span className="font-semibold text-navy-900">{row.code}</span>
          <p className="text-xs text-slate-600 font-medium">{row.name}</p>
          <p className="text-[11px] text-slate-400">{row.phone}</p>
        </div>
      ),
    },
    {
      key: 'city',
      header: 'Kota / Wilayah',
      render: (row) => <span className="text-xs text-slate-600">{row.city}</span>,
    },
    {
      key: 'package',
      header: 'Paket Langganan',
      render: (row) => <span className="text-xs font-medium text-slate-800">{row.package}</span>,
    },
    {
      key: 'unpaidMonths',
      header: 'Periode Tunggakan',
      render: (row) => (
        <span className="inline-flex px-2 py-0.5 rounded text-xs font-bold bg-red-100 text-red-700">
          {row.unpaidMonths} Bulan
        </span>
      ),
    },
    {
      key: 'amount',
      header: 'Total Tertunggak',
      render: (row) => (
        <span className="font-bold text-red-600 text-xs">
          {formatCurrency(row.amount)}
        </span>
      ),
    },
    {
      key: 'dueDate',
      header: 'Jatuh Tempo Terakhir',
      render: (row) => <span className="text-xs text-slate-500">{row.dueDate}</span>,
    },
  ];

  const vipCols: Column<CommercialInsightData['topRevenueCustomers'][0]>[] = [
    {
      key: 'code',
      header: 'Akun VIP',
      render: (row) => (
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-lg bg-navy-50 flex items-center justify-center text-navy-700">
            <Crown className="h-3.5 w-3.5 text-amber-500" />
          </div>
          <div>
            <span className="font-bold text-navy-900 text-xs">{row.code}</span>
            <p className="text-xs text-slate-600">{row.name}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'plan',
      header: 'Dedicated Service',
      render: (row) => <span className="text-xs text-slate-700">{row.plan}</span>,
    },
    {
      key: 'tenure',
      header: 'Masa Kontrak',
      render: (row) => <span className="text-xs text-slate-500">{row.tenure}</span>,
    },
    {
      key: 'mrr',
      header: 'Kontribusi MRR',
      render: (row) => <span className="font-bold text-navy-900 text-xs">{formatCurrency(row.mrr)}</span>,
    },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <PageHeader
        titleKey="commercial"
        subtitle={lang === 'id' ? 'Analitik penjualan, sebaran pelanggan, retensi, dan performa paket internet' : 'Sales performance, subscriber retention, package analytics, and receivables risk'}
      />

      {/* Main KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          title={t('activeCustomers')}
          value={formatNumber(kpis.activeCustomers)}
          change={kpis.activeCustomersChange}
          changeType="up"
          icon={Users}
        />
        <KpiCard
          title={t('activeSubs')}
          value={formatNumber(kpis.activeSubs)}
          change={kpis.activeSubsChange}
          changeType="up"
          icon={Wifi}
        />
        <KpiCard
          title={t('mrr')}
          value={formatCurrency(kpis.mrr)}
          change={kpis.mrrChange}
          changeType="up"
          icon={DollarSign}
        />
        <KpiCard
          title={t('unpaidCustomers')}
          value={formatNumber(kpis.unpaidCustomers)}
          change={kpis.unpaidCustomersChange}
          changeType="up"
          icon={UserX}
        />
      </div>

      {/* Commercial Additional Metric Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase">{t('avgTenure')}</p>
            <p className="text-xl font-extrabold text-navy-900 mt-1">{kpis.avgTenureMonths} Bulan</p>
            <p className="text-[11px] text-slate-500 mt-0.5">Rata-rata masa aktif langganan</p>
          </div>
          <div className="h-10 w-10 rounded-lg bg-navy-50 flex items-center justify-center text-navy-700">
            <Clock className="h-5 w-5" />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase">{t('churnRate')}</p>
            <p className="text-xl font-extrabold text-emerald-600 mt-1">{kpis.churnRate}%</p>
            <p className="text-[11px] text-emerald-600 font-medium mt-0.5">{kpis.churnRateChange}</p>
          </div>
          <div className="h-10 w-10 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600">
            <UserMinus className="h-5 w-5" />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase">ARPU (Per User)</p>
            <p className="text-xl font-extrabold text-navy-900 mt-1">{formatCurrency(kpis.arpu)}</p>
            <p className="text-[11px] text-slate-500 mt-0.5">Rata-rata pendapatan per akun</p>
          </div>
          <div className="h-10 w-10 rounded-lg bg-navy-50 flex items-center justify-center text-navy-700">
            <TrendingUp className="h-5 w-5" />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase">{t('customersWithoutSub')}</p>
            <p className="text-xl font-extrabold text-amber-600 mt-1">{kpis.customersWithoutSub} Akun</p>
            <p className="text-[11px] text-amber-600 font-medium mt-0.5">Menunggu aktivasi port</p>
          </div>
          <div className="h-10 w-10 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600">
            <Building2 className="h-5 w-5" />
          </div>
        </div>
      </div>

      {/* Row 1 Charts: Customer Growth & Package Mix */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard
          title={t('customerGrowth')}
          subtitle={lang === 'id' ? 'Tren total pelanggan aktif vs penambahan langganan baru' : 'Active customer trends vs new subscription acquisitions'}
        >
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={customerGrowth} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="month" stroke="#64748b" fontSize={12} tickLine={false} />
              <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip
                formatter={(val) => [formatNumber(Number(val) || 0), '']}
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', color: '#fff' }}
              />
              <Legend />
              <Line type="monotone" dataKey="total" name={lang === 'id' ? 'Total Pelanggan' : 'Total Customers'} stroke="#102a43" strokeWidth={3} dot={{ r: 4, fill: '#102a43' }} />
              <Line type="monotone" dataKey="newSubs" name={lang === 'id' ? 'Langganan Baru' : 'New Subs'} stroke="#0284c7" strokeWidth={2} strokeDasharray="4 4" dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard
          title={t('packageMix')}
          subtitle={lang === 'id' ? 'Porsi pendapatan berdasarkan paket internet ISP' : 'Revenue contribution by broadband package tier'}
        >
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={packageMix} layout="vertical" margin={{ top: 10, right: 20, left: 40, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
              <XAxis
                type="number"
                stroke="#64748b"
                fontSize={11}
                tickFormatter={(v) => `Rp${(v / 1000000).toFixed(0)}M`}
                tickLine={false}
                axisLine={false}
              />
              <YAxis type="category" dataKey="name" stroke="#64748b" fontSize={11} tickLine={false} width={110} />
              <Tooltip
                formatter={(val) => [formatCurrency(Number(val) || 0), 'Total Revenue']}
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', color: '#fff' }}
              />
              <Bar dataKey="revenue" name="Revenue" fill="#102a43" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Row 2 Charts: Customers by City, AR Aging, & Installation Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ChartCard
          title={t('customersByCity')}
          subtitle={lang === 'id' ? 'Sebaran pelanggan & penetrasi jaringan ISP' : 'Customer distribution across service regions'}
        >
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={customersByCity} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="city" stroke="#64748b" fontSize={10} tickLine={false} />
              <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip
                formatter={(val) => [formatNumber(Number(val) || 0), 'Pelanggan']}
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', color: '#fff' }}
              />
              <Bar dataKey="customers" name={lang === 'id' ? 'Pelanggan' : 'Customers'} fill="#243b53" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard
          title={t('arAging')}
          subtitle={lang === 'id' ? 'Umur piutang tagihan pelanggan' : 'Aging of outstanding customer invoices'}
        >
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={arAging} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="bucket" stroke="#64748b" fontSize={10} tickLine={false} />
              <YAxis
                stroke="#64748b"
                fontSize={11}
                tickFormatter={(v) => `Rp${(v / 1000000).toFixed(0)}M`}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                formatter={(val) => [formatCurrency(Number(val) || 0), 'Nilai AR']}
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', color: '#fff' }}
              />
              <Bar dataKey="amount" name="Nominal AR" fill="#102a43" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard
          title={t('installationsMonthly')}
          subtitle={lang === 'id' ? 'Aktivitas pemasangan baru per segmen' : 'New subscriber provisioning by segment'}
        >
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={installationsPerMonth} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="month" stroke="#64748b" fontSize={11} tickLine={false} />
              <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', color: '#fff' }}
              />
              <Legend />
              <Bar dataKey="home" name="Home" fill="#102a43" stackId="a" />
              <Bar dataKey="business" name="Biz" fill="#334e68" stackId="a" />
              <Bar dataKey="enterprise" name="Dedicated" fill="#627d98" stackId="a" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Analysis Panel */}
      <AnalysisPanel text={analysis[lang]} />

      {/* Commercial Alerts */}
      <AlertList items={alerts} />

      {/* Top Unpaid Customers Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-3">
        <div>
          <h3 className="text-sm font-bold text-navy-900">{t('unpaidCustomers')} (Prioritas Penagihan)</h3>
          <p className="text-xs text-slate-500">
            {lang === 'id' ? 'Daftar pelanggan dengan akumulasi tunggakan lebih dari 1 siklus tagihan' : 'Subscribers with unpaid invoices spanning more than 1 billing period'}
          </p>
        </div>
        <DataTable
          columns={unpaidCols}
          data={topUnpaidCustomers}
          searchable={false}
          pageSize={5}
          emptyMessage={t('noData')}
        />
      </div>

      {/* Top VIP Revenue Customers Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-3">
        <div>
          <h3 className="text-sm font-bold text-navy-900 flex items-center gap-2">
            <Crown className="h-4 w-4 text-amber-500" />
            {t('topRevenueCustomers')}
          </h3>
          <p className="text-xs text-slate-500">
            {lang === 'id' ? 'Klien dedicated enterprise dengan kontribusi ARPU & MRR terbesar' : 'Top enterprise accounts contributing the highest recurring MRR'}
          </p>
        </div>
        <DataTable
          columns={vipCols}
          data={topRevenueCustomers}
          searchable={false}
          pageSize={5}
          emptyMessage={t('noData')}
        />
      </div>
    </div>
  );
}
