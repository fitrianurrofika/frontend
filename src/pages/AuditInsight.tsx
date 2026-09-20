import { useEffect, useState, useCallback } from 'react';
import {
  ShieldCheck,
  Database,
  RefreshCw,
  Server,
  Layers,
  AlertTriangle,
  Inbox,
} from 'lucide-react';
import PageHeader from '@/components/common/PageHeader';
import KpiCard from '@/components/common/KpiCard';
import AuditTableRenderer from '@/components/common/AuditTableRenderer';
import {
  getSystemHealth,
  getIngestionSourceMode,
  getIngestionHistory,
  getQualityReports,
} from '@/services/insightService';
import type {
  HealthResponse,
  IngestionSourceMode,
  BatchLogItem,
  DataQualityLogItem,
  AuditTable,
} from '@/types';
import { useLanguage } from '@/context/LanguageContext';

/** Renders an empty state card when the API returns an empty dataset */
function EmptyTableState({ title, description }: { title: string; description: string }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
        <Database className="h-4 w-4 text-navy-700" />
        <h3 className="text-sm font-bold text-navy-950">{title}</h3>
      </div>
      <div className="flex flex-col items-center justify-center py-14 text-center gap-3 text-slate-400">
        <Inbox className="h-10 w-10 text-slate-300" />
        <div>
          <p className="text-sm font-semibold text-slate-500">Tidak Ada Data</p>
          <p className="text-xs mt-0.5 max-w-xs">{description}</p>
        </div>
      </div>
    </div>
  );
}

export default function AuditInsight() {
  const { lang } = useLanguage();
  const [loading, setLoading] = useState(true);
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [sourceMode, setSourceMode] = useState<IngestionSourceMode | null>(null);
  const [batchLogs, setBatchLogs] = useState<BatchLogItem[]>([]);
  const [qualityLogs, setQualityLogs] = useState<DataQualityLogItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  const fetchAuditData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [hRes, sRes, bRes, qRes] = await Promise.allSettled([
        getSystemHealth(),
        getIngestionSourceMode(),
        getIngestionHistory(20),
        getQualityReports({ limit: 20 }),
      ]);

      if (hRes.status === 'fulfilled') setHealth(hRes.value);
      else console.warn('[AuditInsight] getSystemHealth failed:', hRes.reason);

      if (sRes.status === 'fulfilled') setSourceMode(sRes.value);
      else console.warn('[AuditInsight] getIngestionSourceMode failed:', sRes.reason);

      if (bRes.status === 'fulfilled') setBatchLogs(Array.isArray(bRes.value) ? bRes.value : []);
      else console.warn('[AuditInsight] getIngestionHistory failed:', bRes.reason);

      if (qRes.status === 'fulfilled') setQualityLogs(Array.isArray(qRes.value) ? qRes.value : []);
      else console.warn('[AuditInsight] getQualityReports failed:', qRes.reason);

      // Surface a top-level error only if ALL 4 calls failed simultaneously
      const allFailed = [hRes, sRes, bRes, qRes].every((r) => r.status === 'rejected');
      if (allFailed) {
        const firstErr = hRes as PromiseRejectedResult;
        const msg =
          firstErr.reason instanceof Error
            ? firstErr.reason.message
            : 'Semua endpoint audit tidak dapat dijangkau.';
        setError(msg);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal mengambil data audit sistem.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAuditData();
  }, [fetchAuditData]);

  // ── Build AuditTable objects from live API data only ──────────────────────

  const batchAuditTable: AuditTable | null =
    batchLogs.length > 0
      ? {
          title: 'Riwayat Eksekusi Pipeline ETL & Ingestion Batch',
          description: 'Log sinkronisasi data dari ERP ke PostgreSQL Feature Store',
          columns: [
            { key: 'batch_id', label: 'ID Batch', type: 'text' },
            { key: 'source_table', label: 'Tabel Sumber', type: 'text' },
            { key: 'rows_extracted', label: 'Diekstrak', type: 'number' },
            { key: 'rows_staged', label: 'Di-Stage', type: 'number' },
            { key: 'status', label: 'Status Eksekusi', type: 'badge' },
            { key: 'duration_seconds', label: 'Durasi (detik)', type: 'number' },
            { key: 'executed_at', label: 'Waktu Eksekusi', type: 'date' },
          ],
          rows: batchLogs as unknown as Record<string, unknown>[],
          total_records: batchLogs.length,
        }
      : null;

  const qualityAuditTable: AuditTable | null =
    qualityLogs.length > 0
      ? {
          title: 'Laporan Audit Kualitas Data (Feature Store Rule Checks)',
          description: 'Pemeriksaan null values, boundary logic, dan integritas referensial',
          columns: [
            { key: 'check_id', label: 'ID Pemeriksaan', type: 'text' },
            { key: 'table_name', label: 'Tabel', type: 'text' },
            { key: 'column_name', label: 'Kolom', type: 'text' },
            { key: 'rule_type', label: 'Jenis Aturan', type: 'text' },
            { key: 'failed_rows_count', label: 'Baris Anomali', type: 'number' },
            { key: 'status', label: 'Hasil Audit', type: 'badge' },
            { key: 'checked_at', label: 'Waktu Audit', type: 'date' },
          ],
          rows: qualityLogs as unknown as Record<string, unknown>[],
          total_records: qualityLogs.length,
        }
      : null;

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* ── Page Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <PageHeader
          titleKey="audit"
          subtitle={
            lang === 'id'
              ? 'Monitoring kesehatan sistem, pipeline ETL ingestion data, dan integritas database Feature Store'
              : 'System health monitoring, ETL batch execution logs, and Feature Store data quality audits'
          }
        />
        <button
          onClick={fetchAuditData}
          disabled={loading}
          className="inline-flex items-center gap-2 px-3.5 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-navy-900 rounded-lg text-xs font-semibold shadow-2xs transition-colors self-start sm:self-center disabled:opacity-50"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Segarkan Status</span>
        </button>
      </div>

      {/* ── Error Banner (only shown if ALL 4 API calls fail simultaneously) ── */}
      {error && (
        <div className="bg-rose-50 border border-rose-200 rounded-xl p-4 flex items-start gap-3">
          <AlertTriangle className="h-4 w-4 text-rose-600 mt-0.5 shrink-0" />
          <div className="flex-1 text-xs text-rose-800">
            <span className="font-bold">Koneksi Backend Gagal: </span>
            {error}
          </div>
          <button
            onClick={fetchAuditData}
            className="text-rose-900 text-xs font-bold underline hover:no-underline shrink-0"
          >
            Coba Lagi
          </button>
        </div>
      )}

      {/* ── Loading Skeleton ── */}
      {loading && (
        <div className="space-y-4 animate-pulse">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-32 bg-slate-200/80 rounded-xl" />
            ))}
          </div>
          <div className="h-64 bg-slate-200/80 rounded-xl" />
          <div className="h-64 bg-slate-200/80 rounded-xl" />
        </div>
      )}

      {/* ── Main Content ── */}
      {!loading && (
        <>
          {/* System Health Status Strip — driven entirely by live API response */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <KpiCard
              title="Status Backend API"
              formatted_value={health?.status === 'healthy' ? 'HEALTHY' : health ? 'ONLINE' : 'UNREACHABLE'}
              unit="v1.0"
              status={health?.status === 'healthy' ? 'good' : health ? 'warning' : 'critical'}
              icon={Server}
              description="FastAPI REST Engine"
            />
            <KpiCard
              title="Database Feature Store"
              formatted_value={
                health?.components?.database?.status
                  ? String(health.components.database.status).toUpperCase()
                  : 'UNKNOWN'
              }
              unit={
                health?.components?.database?.latency_ms != null
                  ? `${health.components.database.latency_ms}ms`
                  : undefined
              }
              status={health?.components?.database?.status === 'connected' ? 'good' : 'warning'}
              icon={Database}
              description="PostgreSQL Storage Engine"
            />
            <KpiCard
              title="Sumber Data ERP"
              formatted_value={sourceMode?.source_type ?? 'UNKNOWN'}
              unit={sourceMode ? 'Active' : undefined}
              status={sourceMode ? 'good' : 'warning'}
              icon={Layers}
              description={sourceMode?.is_mock_data ? 'Synthetic Mock Generator' : 'Live ERP Database'}
            />
            <KpiCard
              title="Integritas Data Quality"
              formatted_value={
                qualityLogs.length > 0
                  ? `${qualityLogs.filter((q) => q.status === 'PASS').length}/${qualityLogs.length}`
                  : 'N/A'
              }
              unit={qualityLogs.length > 0 ? 'Checks Passed' : undefined}
              status={
                qualityLogs.length === 0
                  ? 'warning'
                  : qualityLogs.every((q) => q.status === 'PASS')
                  ? 'good'
                  : qualityLogs.some((q) => q.status === 'FAIL')
                  ? 'critical'
                  : 'warning'
              }
              icon={ShieldCheck}
              description="Feature Store Rule Checks"
            />
          </div>

          {/* Audit Tables — API data only, no hardcoded fallback */}
          <div className="space-y-6">
            {batchAuditTable ? (
              <AuditTableRenderer table={batchAuditTable} />
            ) : (
              <EmptyTableState
                title="Riwayat Eksekusi Pipeline ETL & Ingestion Batch"
                description="Belum ada log ingestion. Jalankan batch sync via POST /api/v1/ingestion/trigger/{job_name}."
              />
            )}

            {qualityAuditTable ? (
              <AuditTableRenderer table={qualityAuditTable} />
            ) : (
              <EmptyTableState
                title="Laporan Audit Kualitas Data (Feature Store Rule Checks)"
                description="Belum ada laporan data quality. Pastikan pipeline ingestion telah dijalankan dan Quality Check tercatat di Feature Store."
              />
            )}
          </div>
        </>
      )}
    </div>
  );
}
