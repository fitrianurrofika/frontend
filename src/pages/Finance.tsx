import { useEffect, useState } from 'react';
import {
  FileText,
  DollarSign,
  AlertCircle,
  Percent,
  Clock,
  Receipt,
  Scale,
  CreditCard,
  UserCheck,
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
import { getFinanceInsight } from '@/services/insightService';
import type { FinanceInsightData } from '@/mock-data/insights/finance';
import { formatCurrency } from '@/utils/format';

const COLORS = ['#102a43', '#243b53', '#334e68', '#486581', '#627d98'];

export default function Finance() {
  const { t, lang } = useLanguage();
  const [data, setData] = useState<FinanceInsightData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getFinanceInsight().then((res) => {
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
    invoiceVsPaymentMonthly,
    arAging,
    apAging,
    cashInOut,
    paymentMethodMix,
    overdueTrend,
    collectorPerformance,
    alerts,
    analysis,
  } = data;

  const collectorCols: Column<FinanceInsightData['collectorPerformance'][0]>[] = [
    {
      key: 'officerName',
      header: 'Petugas Kolektor / Account Officer',
      render: (row) => (
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-lg bg-navy-50 flex items-center justify-center text-navy-800">
            <UserCheck className="h-4 w-4" />
          </div>
          <span className="font-semibold text-navy-900 text-xs">{row.officerName}</span>
        </div>
      ),
    },
    {
      key: 'assignedTarget',
      header: 'Target Penagihan',
      render: (row) => <span className="text-xs font-medium text-slate-600">{formatCurrency(row.assignedTarget)}</span>,
    },
    {
      key: 'collectedAmount',
      header: 'Realisasi Kas Masuk',
      render: (row) => <span className="text-xs font-bold text-navy-900">{formatCurrency(row.collectedAmount)}</span>,
    },
    {
      key: 'achievementRate',
      header: 'Pencapaian (Achievement)',
      render: (row) => (
        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-bold bg-emerald-100 text-emerald-800">
          {row.achievementRate}%
        </span>
      ),
    },
    {
      key: 'resolvedAccounts',
      header: 'Akun Selesai (Paid)',
      render: (row) => <span className="text-xs text-slate-600">{row.resolvedAccounts} Akun</span>,
    },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <PageHeader
        titleKey="finance"
        subtitle={lang === 'id' ? 'Kesehatan arus kas, rekonsiliasi penerimaan, penuaan piutang/hutang, dan perpajakan' : 'Cash flow metrics, revenue realization, AR/AP aging, and tax compliance'}
      />

      {/* Main KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <KpiCard
          title={t('totalInvoice')}
          value={formatCurrency(kpis.totalInvoice)}
          change={kpis.totalInvoiceChange}
          changeType="up"
          icon={FileText}
        />
        <KpiCard
          title={t('totalPayment')}
          value={formatCurrency(kpis.totalPayment)}
          change={kpis.totalPaymentChange}
          changeType="up"
          icon={DollarSign}
        />
        <KpiCard
          title={t('outstandingAR')}
          value={formatCurrency(kpis.outstandingAR)}
          change={kpis.outstandingARChange}
          changeType="up"
          icon={AlertCircle}
        />
        <KpiCard
          title={t('collectionRate')}
          value={`${kpis.collectionRate}%`}
          change={kpis.collectionRateChange}
          changeType="up"
          icon={Percent}
        />
        <KpiCard
          title={t('dso')}
          value={`${kpis.dso} Hari`}
          change={kpis.dsoChange}
          changeType="up"
          icon={Clock}
        />
      </div>

      {/* Additional Finance Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase">{t('partialPayment')}</p>
            <p className="text-xl font-extrabold text-navy-900 mt-1">{kpis.partialPaymentRate}%</p>
            <p className="text-[11px] text-slate-500 mt-0.5">Rasio cicilan tagihan berjalan</p>
          </div>
          <div className="h-10 w-10 rounded-lg bg-navy-50 flex items-center justify-center text-navy-700">
            <CreditCard className="h-5 w-5" />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase">{t('taxSummary')}</p>
            <p className="text-xl font-extrabold text-navy-900 mt-1">{formatCurrency(kpis.totalTaxCollected)}</p>
            <p className="text-[11px] text-slate-500 mt-0.5">PPN 11% Keluaran siap setor</p>
          </div>
          <div className="h-10 w-10 rounded-lg bg-navy-50 flex items-center justify-center text-navy-700">
            <Receipt className="h-5 w-5" />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase">Jurnal Seimbang (Zero Gap)</p>
            <p className="text-xl font-extrabold text-emerald-600 mt-1">100% Balanced</p>
            <p className="text-[11px] text-emerald-600 font-medium mt-0.5">Buku besar terverifikasi audit</p>
          </div>
          <div className="h-10 w-10 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600">
            <Scale className="h-5 w-5" />
          </div>
        </div>
      </div>

      {/* Row 1 Charts: Invoice vs Payment & Cash In vs Cash Out */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard
          title={t('revenueVsPayment')}
          subtitle={lang === 'id' ? 'Tren pembuatan faktur invoice vs realisasi pembayaran' : 'Monthly invoicing volume vs payment realization'}
        >
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={invoiceVsPaymentMonthly} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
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
              <Bar dataKey="invoice" name={lang === 'id' ? 'Total Invoice' : 'Total Invoices'} fill="#102a43" radius={[4, 4, 0, 0]} />
              <Bar dataKey="payment" name={lang === 'id' ? 'Total Payment' : 'Total Payments'} fill="#486581" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard
          title={t('cashInOut')}
          subtitle={lang === 'id' ? 'Arus kas masuk (Cash In) vs Pengeluaran operasional (Cash Out)' : 'Cash collection vs operational expenditures'}
        >
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={cashInOut} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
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
              <Bar dataKey="cashIn" name="Cash In" fill="#102a43" radius={[4, 4, 0, 0]} />
              <Bar dataKey="cashOut" name="Cash Out" fill="#94a3b8" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Row 2 Charts: AR Aging, AP Aging, & Payment Method Mix */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ChartCard
          title={t('arAging')}
          subtitle={lang === 'id' ? 'Penuaan piutang tagihan pelanggan (AR)' : 'Accounts Receivable aging brackets'}
        >
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={arAging} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="range" stroke="#64748b" fontSize={10} tickLine={false} />
              <YAxis
                stroke="#64748b"
                fontSize={11}
                tickFormatter={(v) => `Rp${(v / 1000000).toFixed(0)}M`}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                formatter={(val) => [formatCurrency(Number(val) || 0), 'Nominal AR']}
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', color: '#fff' }}
              />
              <Bar dataKey="amount" name="AR Amount" fill="#102a43" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard
          title={t('apAging')}
          subtitle={lang === 'id' ? 'Jatuh tempo hutang ke vendor & supplier (AP)' : 'Accounts Payable vendor obligations'}
        >
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={apAging} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="range" stroke="#64748b" fontSize={10} tickLine={false} />
              <YAxis
                stroke="#64748b"
                fontSize={11}
                tickFormatter={(v) => `Rp${(v / 1000000).toFixed(0)}M`}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                formatter={(val) => [formatCurrency(Number(val) || 0), 'Nominal AP']}
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', color: '#fff' }}
              />
              <Bar dataKey="amount" name="AP Amount" fill="#486581" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard
          title={t('paymentMethod')}
          subtitle={lang === 'id' ? 'Porsi kanal pembayaran pelanggan' : 'Breakdown by customer payment gateway'}
        >
          <div className="flex flex-col items-center">
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie
                  data={paymentMethodMix}
                  dataKey="amount"
                  nameKey="method"
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={75}
                  paddingAngle={3}
                >
                  {paymentMethodMix.map((entry, index) => (
                    <Cell key={entry.method} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(val, name) => [formatCurrency(Number(val)), name]}
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="w-full space-y-1 mt-1">
              {paymentMethodMix.map((m, idx) => (
                <div key={m.method} className="flex items-center justify-between text-[11px]">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                    <span className="text-slate-600 font-medium">{m.method}</span>
                  </div>
                  <span className="font-bold text-navy-900">{formatCurrency(m.amount)}</span>
                </div>
              ))}
            </div>
          </div>
        </ChartCard>
      </div>

      {/* Overdue Balance Trend Chart */}
      <ChartCard
        title={t('overdueTrend')}
        subtitle={lang === 'id' ? 'Penurunan kumulatif nilai piutang tertunggak selama 6 bulan terakhir' : '6-month trend of overdue accounts receivable balance'}
      >
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={overdueTrend} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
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
              formatter={(val) => [formatCurrency(Number(val) || 0), 'Overdue Balance']}
              contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', color: '#fff' }}
            />
            <Legend />
            <Line type="monotone" dataKey="amount" name={lang === 'id' ? 'Tunggakan (AR Overdue)' : 'Overdue Amount'} stroke="#dc2626" strokeWidth={3} dot={{ r: 4, fill: '#dc2626' }} />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Analysis Panel */}
      <AnalysisPanel text={analysis[lang]} />

      {/* Finance Alerts */}
      <AlertList items={alerts} />

      {/* Collector Performance Ranking */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-3">
        <div>
          <h3 className="text-sm font-bold text-navy-900">{t('collectorRanking')}</h3>
          <p className="text-xs text-slate-500">
            {lang === 'id' ? 'Evaluasi pencapaian target penagihan kas masuk per petugas penagih' : 'Target collection achievement & recovery rates by account representative'}
          </p>
        </div>
        <DataTable
          columns={collectorCols}
          data={collectorPerformance}
          searchable={false}
          pageSize={5}
          emptyMessage={t('noData')}
        />
      </div>
    </div>
  );
}
