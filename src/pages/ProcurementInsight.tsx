import { useEffect, useState } from 'react';
import {
  ShoppingCart,
  DollarSign,
  Truck,
  CreditCard,
  Clock,
  Tag,
  Ban,
  PackageCheck,
  AlertTriangle,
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
import { getProcurementInsight } from '@/services/insightService';
import type { ProcurementInsightData } from '@/mock-data/insights/procurement';
import { formatCurrency, formatNumber } from '@/utils/format';

const COLORS = ['#102a43', '#243b53', '#334e68', '#486581', '#627d98'];

export default function ProcurementInsight() {
  const { t, lang } = useLanguage();
  const [data, setData] = useState<ProcurementInsightData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProcurementInsight().then((res) => {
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
    spendTrendMonthly,
    topSuppliers,
    poStatusMix,
    itemsMostPurchased,
    poWithoutInvoice,
    alerts,
    analysis,
  } = data;

  const itemCols: Column<ProcurementInsightData['itemsMostPurchased'][0]>[] = [
    {
      key: 'code',
      header: 'Item Hardware / Material',
      render: (row) => (
        <div>
          <span className="font-semibold text-navy-900 text-xs">{row.code}</span>
          <p className="text-xs text-slate-700 font-medium">{row.name}</p>
          <span className="inline-block px-1.5 py-0.2 rounded bg-slate-100 text-[10px] text-slate-600 font-medium">
            {row.category}
          </span>
        </div>
      ),
    },
    {
      key: 'qtyPurchased',
      header: 'Jumlah Dipesan',
      render: (row) => <span className="text-xs font-bold text-navy-900">{row.qtyPurchased} Unit/Roll</span>,
    },
    {
      key: 'avgUnitPrice',
      header: 'Harga Rata-rata Satuan',
      render: (row) => <span className="text-xs font-medium text-slate-600">{formatCurrency(row.avgUnitPrice)}</span>,
    },
    {
      key: 'totalSpend',
      header: 'Total Belanja',
      render: (row) => <span className="text-xs font-bold text-navy-900">{formatCurrency(row.totalSpend)}</span>,
    },
    {
      key: 'primarySupplier',
      header: 'Supplier Utama',
      render: (row) => <span className="text-xs text-slate-600">{row.primarySupplier}</span>,
    },
  ];

  const pendingInvoiceCols: Column<ProcurementInsightData['poWithoutInvoice'][0]>[] = [
    {
      key: 'poNumber',
      header: 'Nomor PO',
      render: (row) => <span className="font-bold text-navy-900 text-xs">{row.poNumber}</span>,
    },
    {
      key: 'supplier',
      header: 'Nama Supplier',
      render: (row) => <span className="text-xs text-slate-700">{row.supplier}</span>,
    },
    {
      key: 'date',
      header: 'Tanggal PO',
      render: (row) => <span className="text-xs text-slate-500">{row.date}</span>,
    },
    {
      key: 'amount',
      header: 'Nilai PO',
      render: (row) => <span className="font-bold text-navy-900 text-xs">{formatCurrency(row.amount)}</span>,
    },
    {
      key: 'daysPending',
      header: 'Lama Menunggu',
      render: (row) => (
        <span className="inline-flex px-2 py-0.5 rounded text-xs font-bold bg-amber-100 text-amber-800">
          {row.daysPending} Hari
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Keterangan Status',
      render: (row) => <span className="text-xs text-slate-600">{row.status}</span>,
    },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <PageHeader
        titleKey="procurement"
        subtitle={lang === 'id' ? 'Manajemen pengadaan hardware jaringan, evaluasi vendor, dan kontrol anggaran belanja' : 'Procurement operations, supplier evaluation, PO tracking, and vendor payables'}
      />

      {/* Main KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          title={t('totalPO')}
          value={formatNumber(kpis.totalPO)}
          change={kpis.totalPOChange}
          changeType="up"
          icon={ShoppingCart}
        />
        <KpiCard
          title={t('totalSpend')}
          value={formatCurrency(kpis.totalSpend)}
          change={kpis.totalSpendChange}
          changeType="up"
          icon={DollarSign}
        />
        <KpiCard
          title={t('activeSuppliers')}
          value={kpis.activeSuppliers}
          change={kpis.activeSuppliersChange}
          changeType="neutral"
          icon={Truck}
        />
        <KpiCard
          title={t('openAP')}
          value={formatCurrency(kpis.openAP)}
          change={kpis.openAPChange}
          changeType="neutral"
          icon={CreditCard}
        />
      </div>

      {/* Procurement Additional KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase">{t('leadTimePO')}</p>
            <p className="text-xl font-extrabold text-navy-900 mt-1">{kpis.leadTimeDays} Hari</p>
            <p className="text-[11px] text-emerald-600 font-medium mt-0.5">{kpis.leadTimeChange}</p>
          </div>
          <div className="h-10 w-10 rounded-lg bg-navy-50 flex items-center justify-center text-navy-700">
            <Clock className="h-5 w-5" />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase">{t('avgPOValue')}</p>
            <p className="text-xl font-extrabold text-navy-900 mt-1">{formatCurrency(kpis.avgPOValue)}</p>
            <p className="text-[11px] text-slate-500 mt-0.5">Rata-rata nominal per PO</p>
          </div>
          <div className="h-10 w-10 rounded-lg bg-navy-50 flex items-center justify-center text-navy-700">
            <PackageCheck className="h-5 w-5" />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase">Diskon Vendor Tertangkap</p>
            <p className="text-xl font-extrabold text-emerald-600 mt-1">{kpis.discountCaptured}%</p>
            <p className="text-[11px] text-slate-500 mt-0.5">Penghematan harga volume</p>
          </div>
          <div className="h-10 w-10 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600">
            <Tag className="h-5 w-5" />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase">Tingkat Pembatalan PO</p>
            <p className="text-xl font-extrabold text-slate-700 mt-1">{kpis.cancelledPORate}%</p>
            <p className="text-[11px] text-slate-500 mt-0.5">Hanya 1 PO batal periode ini</p>
          </div>
          <div className="h-10 w-10 rounded-lg bg-slate-50 flex items-center justify-center text-slate-600">
            <Ban className="h-5 w-5" />
          </div>
        </div>
      </div>

      {/* Row 1 Charts: Spend Trend & Top Suppliers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard
          title={t('spendTrend')}
          subtitle={lang === 'id' ? 'Tren belanja PO diterbitkan vs Faktur invoice vendor' : 'Monthly purchase order commitments vs actual vendor invoicing'}
        >
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={spendTrendMonthly} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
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
              <Bar dataKey="poValue" name="Nilai PO" fill="#102a43" radius={[4, 4, 0, 0]} />
              <Bar dataKey="invoiceValue" name="Tagihan Vendor" fill="#486581" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard
          title={t('topSuppliers')}
          subtitle={lang === 'id' ? 'Konsentrasi nilai belanja pada 5 supplier terbesar' : 'Spend allocation among top 5 supplier partners'}
        >
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={topSuppliers} layout="vertical" margin={{ top: 10, right: 20, left: 30, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
              <XAxis
                type="number"
                stroke="#64748b"
                fontSize={11}
                tickFormatter={(v) => `Rp${(v / 1000000).toFixed(0)}M`}
                tickLine={false}
                axisLine={false}
              />
              <YAxis type="category" dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} width={130} />
              <Tooltip
                formatter={(val) => [formatCurrency(Number(val) || 0), 'Total Spend']}
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', color: '#fff' }}
              />
              <Bar dataKey="spend" name="Total Belanja" fill="#102a43" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Row 2: PO Status Mix & PO Without Invoice Alert */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ChartCard
          title="Status Pemenuhan PO"
          subtitle={lang === 'id' ? 'Distribusi siklus hidup Purchase Order' : 'PO lifecycle status distribution'}
          className="lg:col-span-1"
        >
          <div className="flex flex-col items-center">
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie
                  data={poStatusMix}
                  dataKey="count"
                  nameKey="status"
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={75}
                  paddingAngle={3}
                >
                  {poStatusMix.map((entry, index) => (
                    <Cell key={entry.status} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(val, name) => [`${val} PO`, name]}
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="w-full space-y-1 mt-1">
              {poStatusMix.map((item, idx) => (
                <div key={item.status} className="flex items-center justify-between text-[11px]">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                    <span className="text-slate-600 font-medium">{item.status}</span>
                  </div>
                  <span className="font-bold text-navy-900">{item.count} PO ({formatCurrency(item.value)})</span>
                </div>
              ))}
            </div>
          </div>
        </ChartCard>

        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-3">
          <div>
            <h3 className="text-sm font-bold text-navy-900 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-500" />
              {t('poWithoutInvoice')}
            </h3>
            <p className="text-xs text-slate-500">
              {lang === 'id' ? 'Barang telah diterima di gudang namun faktur tagihan supplier belum diterbitkan' : 'Goods received at warehouse pending supplier invoice registration'}
            </p>
          </div>
          <DataTable
            columns={pendingInvoiceCols}
            data={poWithoutInvoice}
            searchable={false}
            pageSize={5}
            emptyMessage={t('noData')}
          />
        </div>
      </div>

      {/* Analysis Panel */}
      <AnalysisPanel text={analysis[lang]} />

      {/* Procurement Alerts */}
      <AlertList items={alerts} />

      {/* Top Purchased Items Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-3">
        <div>
          <h3 className="text-sm font-bold text-navy-900">{t('topPurchasedItems')}</h3>
          <p className="text-xs text-slate-500">
            {lang === 'id' ? 'Material fiber optic dan perangkat jaringan dengan volume belanja tertinggi' : 'Hardware & optical infrastructure with the largest procurement volume'}
          </p>
        </div>
        <DataTable
          columns={itemCols}
          data={itemsMostPurchased}
          searchable={false}
          pageSize={5}
          emptyMessage={t('noData')}
        />
      </div>
    </div>
  );
}
