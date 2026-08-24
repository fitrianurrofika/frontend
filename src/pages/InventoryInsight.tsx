import { useEffect, useState } from 'react';
import {
  Boxes,
  Layers,
  Building,
  AlertTriangle,
  Flame,
  ArrowLeftRight,
  TrendingDown,
  Sparkles,
  Package,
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
import { getInventoryInsight } from '@/services/insightService';
import type { InventoryInsightData } from '@/mock-data/insights/inventory';
import { formatCurrency, formatNumber } from '@/utils/format';

const COLORS = ['#102a43', '#243b53', '#334e68', '#486581', '#627d98'];

export default function InventoryInsight() {
  const { t, lang } = useLanguage();
  const [data, setData] = useState<InventoryInsightData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getInventoryInsight().then((res) => {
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
    stockByWarehouse,
    stockInOutMonthly,
    topMovingItems,
    categoryMix,
    slowDeadStock,
    zeroStockItemsList,
    warehouseImbalance,
    alerts,
    analysis,
  } = data;

  const deadStockCols: Column<InventoryInsightData['slowDeadStock'][0]>[] = [
    {
      key: 'itemCode',
      header: 'Item Hardware',
      render: (row) => (
        <div>
          <span className="font-semibold text-navy-900 text-xs">{row.itemCode}</span>
          <p className="text-xs text-slate-700 font-medium">{row.itemName}</p>
        </div>
      ),
    },
    {
      key: 'warehouse',
      header: 'Lokasi Gudang',
      render: (row) => <span className="text-xs text-slate-600">{row.warehouse}</span>,
    },
    {
      key: 'qty',
      header: 'Stok Mengendap',
      render: (row) => <span className="text-xs font-bold text-navy-900">{row.qty} Unit</span>,
    },
    {
      key: 'totalValue',
      header: 'Nilai Tertahan',
      render: (row) => <span className="text-xs font-bold text-red-600">{formatCurrency(row.totalValue)}</span>,
    },
    {
      key: 'daysSinceLastMove',
      header: 'Hari Tidak Bergerak',
      render: (row) => (
        <span className="inline-flex px-2 py-0.5 rounded text-xs font-bold bg-slate-100 text-slate-700">
          {row.daysSinceLastMove} Hari
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => (
        <span
          className={`px-2 py-0.5 rounded text-[11px] font-bold border ${
            row.status === 'DEAD'
              ? 'bg-red-100 text-red-700 border-red-200'
              : 'bg-amber-100 text-amber-700 border-amber-200'
          }`}
        >
          {row.status}
        </span>
      ),
    },
  ];

  const imbalanceCols: Column<InventoryInsightData['warehouseImbalance'][0]>[] = [
    {
      key: 'item',
      header: 'Item Material',
      render: (row) => <span className="font-bold text-navy-900 text-xs">{row.item}</span>,
    },
    {
      key: 'surplusWarehouse',
      header: 'Gudang Surplus (Kelebihan)',
      render: (row) => (
        <span className="text-xs text-emerald-700 font-medium">
          {row.surplusWarehouse} (+{row.surplusQty})
        </span>
      ),
    },
    {
      key: 'deficitWarehouse',
      header: 'Gudang Defisit (Kekurangan)',
      render: (row) => (
        <span className="text-xs text-red-700 font-medium">
          {row.deficitWarehouse} (-{row.deficitQty})
        </span>
      ),
    },
    {
      key: 'recommendation',
      header: 'Saran Tindakan Logistik',
      render: (row) => <span className="text-xs text-slate-600">{row.recommendation}</span>,
    },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <PageHeader
        titleKey="inventory"
        subtitle={lang === 'id' ? 'Kontrol stok gudang, mutasi barang, mitigasi stockout, dan utilisasi kapasitas' : 'Multi-warehouse inventory control, item movements, stockout mitigation, and valuation'}
      />

      {/* Main KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          title={t('totalItems')}
          value={kpis.totalItems}
          change={kpis.totalItemsChange}
          changeType="neutral"
          icon={Boxes}
        />
        <KpiCard
          title={t('totalStockQty')}
          value={formatNumber(kpis.totalStockQty)}
          change={kpis.totalStockQtyChange}
          changeType="up"
          icon={Layers}
        />
        <KpiCard
          title={t('warehouses')}
          value={`${kpis.warehousesCount} Hub`}
          description="Jakarta, Sby, Bdg, Smg"
          changeType="neutral"
          icon={Building}
        />
        <KpiCard
          title={t('lowStock')}
          value={kpis.lowStockItems}
          change={kpis.lowStockChange}
          changeType="down"
          icon={AlertTriangle}
        />
      </div>

      {/* Inventory Additional Metric Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase">Nilai Total Stok Fisik</p>
            <p className="text-xl font-extrabold text-navy-900 mt-1">{formatCurrency(kpis.totalStockValue)}</p>
            <p className="text-[11px] text-slate-500 mt-0.5">Valuasi 4 gudang aktif</p>
          </div>
          <div className="h-10 w-10 rounded-lg bg-navy-50 flex items-center justify-center text-navy-700">
            <Package className="h-5 w-5" />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase">{t('zeroStock')}</p>
            <p className="text-xl font-extrabold text-red-600 mt-1">{kpis.zeroStockItems} SKU</p>
            <p className="text-[11px] text-red-600 font-medium mt-0.5">Stok habis di gudang</p>
          </div>
          <div className="h-10 w-10 rounded-lg bg-red-50 flex items-center justify-center text-red-600">
            <AlertTriangle className="h-5 w-5" />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase">Rata-rata Turnover</p>
            <p className="text-xl font-extrabold text-navy-900 mt-1">{kpis.avgTurnoverDays} Hari</p>
            <p className="text-[11px] text-emerald-600 font-medium mt-0.5">Sangat likuid & bergerak</p>
          </div>
          <div className="h-10 w-10 rounded-lg bg-navy-50 flex items-center justify-center text-navy-700">
            <ArrowLeftRight className="h-5 w-5" />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase">Akurasi Stok Opname</p>
            <p className="text-xl font-extrabold text-emerald-600 mt-1">{kpis.inventoryAccuracyRate}%</p>
            <p className="text-[11px] text-slate-500 mt-0.5">Kesesuaian fisik vs sistem</p>
          </div>
          <div className="h-10 w-10 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600">
            <Sparkles className="h-5 w-5" />
          </div>
        </div>
      </div>

      {/* Row 1 Charts: Stock By Warehouse & Stock In vs Out */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard
          title={t('stockByWarehouse')}
          subtitle={lang === 'id' ? 'Kuantitas stok dan persentase utilisasi kapasitas hub' : 'Inventory quantities and hub capacity utilization'}
        >
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={stockByWarehouse} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="name" stroke="#64748b" fontSize={11} tickLine={false} />
              <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip
                formatter={(val) => [`${formatNumber(Number(val))} Unit`, 'Total Qty']}
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', color: '#fff' }}
              />
              <Bar dataKey="qty" name="Qty Fisik" fill="#102a43" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard
          title={t('stockInOut')}
          subtitle={lang === 'id' ? 'Penerimaan barang dari PO vs Pengeluaran untuk instalasi' : 'Stock received vs goods issued for field installation'}
        >
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={stockInOutMonthly} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="month" stroke="#64748b" fontSize={12} tickLine={false} />
              <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip
                formatter={(val) => [`${val} Unit/Roll`, '']}
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', color: '#fff' }}
              />
              <Legend />
              <Bar dataKey="inQty" name={lang === 'id' ? 'Barang Masuk (In)' : 'Goods In'} fill="#102a43" radius={[4, 4, 0, 0]} />
              <Bar dataKey="outQty" name={lang === 'id' ? 'Barang Keluar (Out)' : 'Goods Out'} fill="#486581" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Row 2: Top Moving Items & Category Mix */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ChartCard
          title={t('topMoving')}
          subtitle={lang === 'id' ? 'Item dengan volume pengeluaran tertinggi bulan ini' : 'Fast-moving SKUs with high issuance volume'}
          className="lg:col-span-2"
        >
          <div className="space-y-3">
            {topMovingItems.map((item) => (
              <div key={item.name} className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                <div>
                  <p className="text-xs font-bold text-navy-900">{item.name}</p>
                  <span className="text-[10px] text-slate-500 font-medium">{item.category}</span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-extrabold text-navy-900">{item.outQty} Unit Keluar</span>
                  <p className="text-[10px] text-slate-500">Sisa Stok: {item.currentStock} (Min: {item.reorderLevel})</p>
                </div>
              </div>
            ))}
          </div>
        </ChartCard>

        <ChartCard
          title={t('categoryMix')}
          subtitle={lang === 'id' ? 'Nilai persediaan per kategori' : 'Inventory valuation by category'}
          className="lg:col-span-1"
        >
          <div className="flex flex-col items-center">
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie
                  data={categoryMix}
                  dataKey="value"
                  nameKey="category"
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={75}
                  paddingAngle={3}
                >
                  {categoryMix.map((entry, index) => (
                    <Cell key={entry.category} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(val, name) => [formatCurrency(Number(val)), name]}
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="w-full space-y-1 mt-1">
              {categoryMix.map((c, idx) => (
                <div key={c.category} className="flex items-center justify-between text-[11px]">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                    <span className="text-slate-600 font-medium">{c.category}</span>
                  </div>
                  <span className="font-bold text-navy-900">{formatCurrency(c.value)}</span>
                </div>
              ))}
            </div>
          </div>
        </ChartCard>
      </div>

      {/* Analysis Panel */}
      <AnalysisPanel text={analysis[lang]} />

      {/* Inventory Alerts */}
      <AlertList items={alerts} />

      {/* Warehouse Imbalance Recommendation Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-3">
        <div>
          <h3 className="text-sm font-bold text-navy-900 flex items-center gap-2">
            <ArrowLeftRight className="h-4 w-4 text-blue-600" />
            {t('warehouseImbalance')}
          </h3>
          <p className="text-xs text-slate-500">
            {lang === 'id' ? 'Saran transfer stok antar cabang untuk menyeimbangkan kebutuhan tanpa belanja baru' : 'Inter-warehouse rebalancing suggestions to fulfill regional install requirements'}
          </p>
        </div>
        <DataTable
          columns={imbalanceCols}
          data={warehouseImbalance}
          searchable={false}
          pageSize={5}
          emptyMessage={t('noData')}
        />
      </div>

      {/* Slow & Dead Stock Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-3">
        <div>
          <h3 className="text-sm font-bold text-navy-900 flex items-center gap-2">
            <Flame className="h-4 w-4 text-amber-500" />
            {t('slowDeadStock')}
          </h3>
          <p className="text-xs text-slate-500">
            {lang === 'id' ? 'Barang tidak mengalami pergerakan lebih dari 90 hari di gudang' : 'Items with zero inventory movements for more than 90 days'}
          </p>
        </div>
        <DataTable
          columns={deadStockCols}
          data={slowDeadStock}
          searchable={false}
          pageSize={5}
          emptyMessage={t('noData')}
        />
      </div>
    </div>
  );
}
