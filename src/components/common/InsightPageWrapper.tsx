import { useState } from 'react';
import {
  Calendar,
  RefreshCw,
  AlertTriangle,
  Sparkles,
  TrendingUp,
  Table2,
} from 'lucide-react';
import PageHeader from './PageHeader';
import KpiCard from './KpiCard';
import InsightCard from './InsightCard';
import AuditTableRenderer from './AuditTableRenderer';
import ModelMetadataBar from './ModelMetadataBar';
import VegaLiteChart from '@/components/charts/VegaLiteChart';
import { useInsightPackage } from '@/hooks/useInsightPackage';
import type { InsightModule } from '@/types';
import type { TranslationKey } from '@/i18n/translations';
import { cn } from '@/utils/cn';

/** Option for the audit table selector (e.g., for commercial & finance modules) */
export interface TableOption {
  /** Value passed as ?table= query param to the backend */
  value: string;
  /** Human-readable label shown in the UI tab/selector */
  label: string;
}

interface InsightPageWrapperProps {
  module: InsightModule;
  titleKey: TranslationKey;
  subtitle?: string;
  defaultAsOfDate?: string;
  /**
   * If provided, renders a tab-style selector above the audit table.
   * Each option maps to a ?table= query param value (API contract section 6.2).
   * First item is used as the default selection.
   */
  tableOptions?: TableOption[];
  children?: (data: import('@/types').InsightPackage) => React.ReactNode;
}

export default function InsightPageWrapper({
  module,
  titleKey,
  subtitle,
  defaultAsOfDate,
  tableOptions,
  children,
}: InsightPageWrapperProps) {
  const [asOfDate, setAsOfDate] = useState<string>(defaultAsOfDate || '');
  const [selectedTable, setSelectedTable] = useState<string>(
    tableOptions?.[0]?.value ?? ''
  );

  const { data, loading, error, refresh } = useInsightPackage(module, {
    asOfDate: asOfDate || undefined,
    table: selectedTable || undefined,
    useMock: true, // switch to false + env flag when going production
  });

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* ── Header with Date Filter ── */}
      <PageHeader
        titleKey={titleKey}
        subtitle={subtitle}
        actions={
          <div className="flex items-center gap-2">
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400 pointer-events-none" />
              <input
                type="date"
                value={asOfDate}
                onChange={(e) => setAsOfDate(e.target.value)}
                className="pl-8 pr-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg shadow-2xs font-semibold text-navy-950 focus:outline-none focus:ring-2 focus:ring-navy-600/20"
              />
            </div>
            <button
              onClick={refresh}
              disabled={loading}
              className="p-2 bg-white border border-slate-200 hover:bg-slate-50 text-navy-800 rounded-lg shadow-2xs transition-colors disabled:opacity-50 cursor-pointer"
              title="Refresh Data"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        }
      />

      {/* ── Loading Skeleton ── */}
      {loading && (
        <div className="space-y-6 animate-pulse">
          <div className="h-24 bg-slate-200/80 rounded-2xl" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-32 bg-slate-200/80 rounded-xl" />
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="h-72 bg-slate-200/80 rounded-xl" />
            <div className="h-72 bg-slate-200/80 rounded-xl" />
          </div>
        </div>
      )}

      {/* ── Error State ── */}
      {!loading && error && (
        <div className="bg-rose-50 border border-rose-200 rounded-2xl p-6 text-center space-y-3 shadow-xs">
          <div className="inline-flex p-3 rounded-full bg-rose-100 text-rose-700 mb-1">
            <AlertTriangle className="h-6 w-6" />
          </div>
          <h3 className="text-base font-bold text-rose-950">
            Gagal Memuat Paket Wawasan ({module})
          </h3>
          <p className="text-xs text-rose-700 max-w-lg mx-auto">{error}</p>
          <button
            onClick={refresh}
            className="mt-2 inline-flex items-center gap-2 px-4 py-2 bg-rose-900 hover:bg-rose-800 text-white text-xs font-bold rounded-lg shadow-sm transition-colors"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Coba Muat Ulang</span>
          </button>
        </div>
      )}

      {/* ── Main Content ── */}
      {!loading && !error && data && (
        <div className="space-y-6">
          {/* Executive Summary Banner */}
          {data.executive_summary && (
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-navy-950 via-slate-900 to-indigo-950 text-white p-6 shadow-md border border-slate-800">
              <div className="absolute top-0 right-0 -mt-8 -mr-8 w-48 h-48 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />
              <div className="relative z-10 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-blue-300">
                    Executive Summary · {data.module.toUpperCase()}
                  </span>
                  <span className="text-[10px] text-slate-400 bg-white/10 px-2 py-0.5 rounded border border-white/10">
                    As of: {data.as_of_date}
                  </span>
                </div>
                <p className="text-sm sm:text-base text-slate-100 leading-relaxed font-normal">
                  {data.executive_summary}
                </p>
              </div>
            </div>
          )}

          {/* Key Metrics Grid */}
          {data.key_metrics && data.key_metrics.length > 0 && (
            <div
              className={cn(
                'grid grid-cols-1 gap-4',
                data.key_metrics.length === 1 && 'grid-cols-1',
                data.key_metrics.length === 2 && 'sm:grid-cols-2',
                data.key_metrics.length === 3 && 'sm:grid-cols-3',
                data.key_metrics.length >= 4 && 'sm:grid-cols-2 lg:grid-cols-4'
              )}
            >
              {data.key_metrics.map((metric) => (
                <KpiCard key={metric.key} metric={metric} icon={TrendingUp} />
              ))}
            </div>
          )}

          {/* Visualizations & Narrative Insights Side-by-Side */}
          {((data.visualizations && data.visualizations.length > 0) ||
            (data.narrative_insights && data.narrative_insights.length > 0)) && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
              {/* Visualizations Column */}
              {data.visualizations && data.visualizations.length > 0 && (
                <div
                  className={cn(
                    'space-y-4',
                    (!data.narrative_insights || data.narrative_insights.length === 0) &&
                      'lg:col-span-2'
                  )}
                >
                  {data.visualizations.map((vis) => (
                    <VegaLiteChart
                      key={vis.chart_id}
                      title={vis.title}
                      description={vis.description}
                      spec={vis.spec}
                      data={vis.data}
                      className="h-full"
                    />
                  ))}
                </div>
              )}

              {/* Narrative Insights & Agent Reasoning Column */}
              {data.narrative_insights && data.narrative_insights.length > 0 && (
                <div
                  className={cn(
                    'space-y-3 flex flex-col',
                    (!data.visualizations || data.visualizations.length === 0) &&
                      'lg:col-span-2'
                  )}
                >
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-amber-500" />
                    <h3 className="text-sm font-bold text-navy-950 uppercase tracking-wider">
                      Penalaran Agen &amp; Temuan Kritis
                    </h3>
                  </div>
                  <div className="space-y-4 flex-1">
                    {data.narrative_insights.map((insight) => (
                      <InsightCard key={insight.id} insight={insight} className="h-full" />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Custom page-specific slot if provided */}
          {children && children(data)}

          {/* Audit Table with optional table type selector */}
          {data.audit_table && (
            <div className="space-y-0">
              {/* Table selector tabs (only when module provides multiple table options) */}
              {tableOptions && tableOptions.length > 1 && (
                <div className="flex items-center gap-1 bg-white border border-slate-200 border-b-0 rounded-t-xl px-4 pt-3 overflow-x-auto">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 uppercase tracking-wider mr-3 shrink-0">
                    <Table2 className="h-3.5 w-3.5" />
                    <span>Dataset:</span>
                  </div>
                  {tableOptions.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => setSelectedTable(opt.value)}
                      className={cn(
                        'px-3 py-1.5 text-xs font-semibold rounded-md whitespace-nowrap transition-all',
                        selectedTable === opt.value
                          ? 'bg-navy-900 text-white shadow-xs'
                          : 'text-slate-600 hover:bg-navy-50 hover:text-navy-900'
                      )}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}
              <AuditTableRenderer
                table={data.audit_table}
                className={
                  tableOptions && tableOptions.length > 1
                    ? 'rounded-t-none border-t-0'
                    : undefined
                }
              />
            </div>
          )}

          {/* Model Provenance & Metadata */}
          <ModelMetadataBar
            metadata={data.model_metadata}
            generatedAt={data.generated_at}
          />
        </div>
      )}
    </div>
  );
}

