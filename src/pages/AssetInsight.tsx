import { useEffect, useState } from 'react';
import {
  HardDrive,
  DollarSign,
  UserX,
  Clock,
  ShieldCheck,
  Percent,
  UserCheck,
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
} from 'recharts';
import PageHeader from '@/components/common/PageHeader';
import KpiCard from '@/components/common/KpiCard';
import ChartCard from '@/components/common/ChartCard';
import AnalysisPanel from '@/components/common/AnalysisPanel';
import AlertList from '@/components/common/AlertList';
import DataTable, { type Column } from '@/components/common/DataTable';
import { useLanguage } from '@/context/LanguageContext';
import { getAssetInsight } from '@/services/insightService';
import type { AssetInsightData } from '@/mock-data/insights/asset';
import { formatCurrency } from '@/utils/format';

const COLORS = ['#102a43', '#243b53', '#334e68', '#486581', '#627d98'];

export default function AssetInsight() {
  const { t, lang } = useLanguage();
  const [data, setData] = useState<AssetInsightData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAssetInsight().then((res) => {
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
    valueByDepartment,
    categoryMix,
    ageDistribution,
    topValueAssets,
    assetsWithoutPic,
    picAssetLoad,
    alerts,
    analysis,
  } = data;

  const topAssetCols: Column<AssetInsightData['topValueAssets'][0]>[] = [
    {
      key: 'code',
      header: 'Aset Jaringan / Infrastruktur',
      render: (row) => (
        <div>
          <span className="font-semibold text-navy-900 text-xs">{row.code}</span>
          <p className="text-xs text-slate-700 font-medium">{row.name}</p>
          <span className="text-[10px] text-slate-500">{row.category}</span>
        </div>
      ),
    },
    {
      key: 'department',
      header: 'Departemen',
      render: (row) => <span className="text-xs text-slate-600">{row.department}</span>,
    },
    {
      key: 'pic',
      header: 'Penanggung Jawab (PIC)',
      render: (row) => <span className="text-xs font-semibold text-navy-900">{row.pic}</span>,
    },
    {
      key: 'purchaseDate',
      header: 'Tgl Perolehan',
      render: (row) => <span className="text-xs text-slate-500">{row.purchaseDate}</span>,
    },
    {
      key: 'value',
      header: 'Nilai Kapitalisasi',
      render: (row) => <span className="text-xs font-bold text-navy-900">{formatCurrency(row.value)}</span>,
    },
    {
      key: 'status',
      header: 'Status Operasional',
      render: (row) => (
        <span className="inline-flex px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-100 text-emerald-800">
          {row.status}
        </span>
      ),
    },
  ];

  const unassignedPicCols: Column<AssetInsightData['assetsWithoutPic'][0]>[] = [
    {
      key: 'code',
      header: 'Kode Aset',
      render: (row) => <span className="font-bold text-navy-900 text-xs">{row.code}</span>,
    },
    {
      key: 'name',
      header: 'Nama Perangkat',
      render: (row) => <span className="text-xs text-slate-800 font-medium">{row.name}</span>,
    },
    {
      key: 'location',
      header: 'Lokasi Penempatan',
      render: (row) => <span className="text-xs text-slate-600">{row.location}</span>,
    },
    {
      key: 'value',
      header: 'Nilai Aset',
      render: (row) => <span className="text-xs font-bold text-navy-900">{formatCurrency(row.value)}</span>,
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => (
        <span className="inline-flex px-2 py-0.5 rounded text-[11px] font-bold bg-amber-100 text-amber-800">
          {row.status}
        </span>
      ),
    },
  ];

  const picLoadCols: Column<AssetInsightData['picAssetLoad'][0]>[] = [
    {
      key: 'picName',
      header: 'Nama PIC',
      render: (row) => (
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-lg bg-navy-50 flex items-center justify-center text-navy-800">
            <UserCheck className="h-4 w-4" />
          </div>
          <div>
            <span className="font-bold text-navy-900 text-xs">{row.picName}</span>
            <p className="text-[10px] text-slate-500">{row.role}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'department',
      header: 'Departemen',
      render: (row) => <span className="text-xs text-slate-600">{row.department}</span>,
    },
    {
      key: 'assetCount',
      header: 'Jumlah Aset Dipegang',
      render: (row) => <span className="text-xs font-bold text-navy-900">{row.assetCount} Unit</span>,
    },
    {
      key: 'totalValueManaged',
      header: 'Total Nilai Terkelola',
      render: (row) => <span className="text-xs font-bold text-navy-900">{formatCurrency(row.totalValueManaged)}</span>,
    },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <PageHeader
        titleKey="asset"
        subtitle={lang === 'id' ? 'Pelacakan aset tetap, perangkat OLT/core, kendaraan, dan akuntabilitas pemegang PIC' : 'Fixed asset management, datacenter hardware tracking, and custodian assignments'}
      />

      {/* Main KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          title={t('totalAssets')}
          value={kpis.totalAssets}
          change={kpis.totalAssetsChange}
          changeType="up"
          icon={HardDrive}
        />
        <KpiCard
          title={t('assetValue')}
          value={formatCurrency(kpis.assetValue)}
          change={kpis.assetValueChange}
          changeType="neutral"
          icon={DollarSign}
        />
        <KpiCard
          title={t('noPic')}
          value={kpis.withoutPicCount}
          change={kpis.withoutPicChange}
          changeType="down"
          icon={UserX}
        />
        <KpiCard
          title="Rasio Aset Aktif"
          value={`${kpis.activeAssetRatio}%`}
          description="94.6% operasional normal"
          changeType="up"
          icon={ShieldCheck}
        />
      </div>

      {/* Additional Asset Metric Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase">Rata-rata Usia Aset</p>
            <p className="text-xl font-extrabold text-navy-900 mt-1">{kpis.avgAssetAgeYears} Tahun</p>
            <p className="text-[11px] text-slate-500 mt-0.5">Kondisi peremajaan sangat prima</p>
          </div>
          <div className="h-10 w-10 rounded-lg bg-navy-50 flex items-center justify-center text-navy-700">
            <Clock className="h-5 w-5" />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase">Intensitas CAPEX</p>
            <p className="text-xl font-extrabold text-navy-900 mt-1">{kpis.capexIntensity}%</p>
            <p className="text-[11px] text-slate-500 mt-0.5">Porsi investasi aset thd revenue</p>
          </div>
          <div className="h-10 w-10 rounded-lg bg-navy-50 flex items-center justify-center text-navy-700">
            <Percent className="h-5 w-5" />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase">Akumulasi Depresiasi YTD</p>
            <p className="text-xl font-extrabold text-navy-900 mt-1">{formatCurrency(kpis.totalDepreciationYTD)}</p>
            <p className="text-[11px] text-slate-500 mt-0.5">Penyusutan buku fiskal 2026</p>
          </div>
          <div className="h-10 w-10 rounded-lg bg-navy-50 flex items-center justify-center text-navy-700">
            <DollarSign className="h-5 w-5" />
          </div>
        </div>
      </div>

      {/* Row 1 Charts: Value by Department & Category Mix */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard
          title={t('assetByDept')}
          subtitle={lang === 'id' ? 'Alokasi kapitalisasi aset fisik per divisi kerja' : 'Capitalized asset valuation by operating division'}
        >
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={valueByDepartment} layout="vertical" margin={{ top: 10, right: 20, left: 40, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
              <XAxis
                type="number"
                stroke="#64748b"
                fontSize={11}
                tickFormatter={(v) => `Rp${(v / 1000000).toFixed(0)}M`}
                tickLine={false}
                axisLine={false}
              />
              <YAxis type="category" dataKey="department" stroke="#64748b" fontSize={10} tickLine={false} width={130} />
              <Tooltip
                formatter={(val) => [formatCurrency(Number(val) || 0), 'Nilai Aset']}
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', color: '#fff' }}
              />
              <Bar dataKey="value" name="Valuasi Aset" fill="#102a43" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard
          title={t('assetCategory')}
          subtitle={lang === 'id' ? 'Porsi nilai aset berdasarkan jenis perangkat' : 'Asset value distribution by equipment category'}
        >
          <div className="flex flex-col items-center">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={categoryMix}
                  dataKey="value"
                  nameKey="category"
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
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

      {/* Row 2: Age Distribution Chart */}
      <ChartCard
        title={t('assetAge')}
        subtitle={lang === 'id' ? 'Distribusi kelompok umur perolehan aset tetap' : 'Fixed asset age bracket distribution'}
      >
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={ageDistribution} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
            <XAxis dataKey="bracket" stroke="#64748b" fontSize={11} tickLine={false} />
            <YAxis
              stroke="#64748b"
              fontSize={11}
              tickFormatter={(v) => `Rp${(v / 1000000).toFixed(0)}M`}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              formatter={(val) => [formatCurrency(Number(val) || 0), 'Total Nilai']}
              contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', color: '#fff' }}
            />
            <Bar dataKey="totalValue" name="Nilai Kapitalisasi" fill="#102a43" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Analysis Panel */}
      <AnalysisPanel text={analysis[lang]} />

      {/* Asset Alerts */}
      <AlertList items={alerts} />

      {/* Assets Without PIC Alert Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-3">
        <div>
          <h3 className="text-sm font-bold text-navy-900 flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-500" />
            {t('assetsWithoutPic')}
          </h3>
          <p className="text-xs text-slate-500">
            {lang === 'id' ? 'Daftar perangkat bernilai tinggi yang belum memiliki SK penetapan penanggung jawab' : 'High-value physical assets lacking designated staff custodians'}
          </p>
        </div>
        <DataTable
          columns={unassignedPicCols}
          data={assetsWithoutPic}
          searchable={false}
          pageSize={5}
          emptyMessage={t('noData')}
        />
      </div>

      {/* Top Value Assets Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-3">
        <div>
          <h3 className="text-sm font-bold text-navy-900">Top 5 Aset Nilai Kapitalisasi Terbesar</h3>
          <p className="text-xs text-slate-500">
            {lang === 'id' ? 'Infrastruktur core network dan fasilitas utama pendukung layanan internet' : 'Major core network and infrastructure investments supporting ISP backbone'}
          </p>
        </div>
        <DataTable
          columns={topAssetCols}
          data={topValueAssets}
          searchable={false}
          pageSize={5}
          emptyMessage={t('noData')}
        />
      </div>

      {/* PIC Asset Load Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-3">
        <div>
          <h3 className="text-sm font-bold text-navy-900">{t('picAssetLoad')}</h3>
          <p className="text-xs text-slate-500">
            {lang === 'id' ? 'Distribusi nilai aset yang dipertanggungjawabkan kepada personel teknis' : 'Custodianship value distribution across key operational staff'}
          </p>
        </div>
        <DataTable
          columns={picLoadCols}
          data={picAssetLoad}
          searchable={false}
          pageSize={5}
          emptyMessage={t('noData')}
        />
      </div>
    </div>
  );
}
