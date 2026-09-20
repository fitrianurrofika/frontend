import { type LucideIcon, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { cn } from '@/utils/cn';
import type { KeyMetric, MetricStatus, MetricTrend } from '@/types';

interface KpiCardProps {
  metric?: KeyMetric;
  title?: string;
  value?: string | number;
  formatted_value?: string;
  unit?: string;
  change?: string | number | null;
  changeType?: MetricTrend;
  trend?: MetricTrend | null;
  status?: MetricStatus | null;
  icon?: LucideIcon;
  description?: string;
  className?: string;
}

export default function KpiCard({
  metric,
  title,
  value,
  formatted_value,
  unit,
  change,
  changeType,
  trend,
  status,
  icon: Icon,
  description,
  className,
}: KpiCardProps) {
  // Derive values from metric object if provided
  const displayTitle = metric?.label ?? title ?? '';
  const displayValue = metric?.formatted_value ?? formatted_value ?? (value != null ? String(value) : '-');
  const displayUnit = metric?.unit ?? unit;
  const rawChange = metric?.change_percentage !== undefined ? metric.change_percentage : change;
  const displayTrend: MetricTrend = (metric?.trend ?? trend ?? changeType ?? 'neutral') as MetricTrend;
  const displayStatus: MetricStatus = (metric?.status ?? status ?? 'good') as MetricStatus;

  const formattedChange = typeof rawChange === 'number'
    ? `${rawChange > 0 ? '+' : ''}${rawChange.toFixed(1)}%`
    : rawChange;

  // Status border & badge styles
  const statusBorderClass = {
    good: 'border-slate-200 hover:border-slate-300',
    warning: 'border-amber-200/80 bg-gradient-to-b from-amber-50/20 to-white hover:border-amber-300',
    critical: 'border-rose-200/80 bg-gradient-to-b from-rose-50/20 to-white hover:border-rose-300',
  }[displayStatus];

  const statusIndicatorClass = {
    good: 'bg-emerald-500',
    warning: 'bg-amber-500',
    critical: 'bg-rose-500',
  }[displayStatus];

  return (
    <div
      className={cn(
        'bg-white rounded-xl border p-5 shadow-sm hover:shadow-md transition-all duration-200 relative overflow-hidden flex flex-col justify-between',
        statusBorderClass,
        className
      )}
    >
      {/* Top micro status bar */}
      <div className={cn('absolute top-0 left-0 right-0 h-1', statusIndicatorClass)} />

      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-slate-500 truncate">{displayTitle}</p>
          <div className="mt-2 flex items-baseline gap-1.5 flex-wrap">
            <span className="text-2xl font-black text-navy-950 tracking-tight">
              {displayValue}
            </span>
            {displayUnit && !displayValue.includes(displayUnit) && (
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                {displayUnit}
              </span>
            )}
          </div>
        </div>

        {Icon && (
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy-800 border border-navy-100/60 shadow-xs">
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>

      <div className="mt-3.5 flex items-center justify-between text-xs pt-2.5 border-t border-slate-100/80">
        {formattedChange != null ? (
          <div
            className={cn(
              'inline-flex items-center gap-1 font-semibold text-[11px] px-2 py-0.5 rounded-md',
              displayTrend === 'up' && 'text-emerald-700 bg-emerald-50 border border-emerald-200/60',
              displayTrend === 'down' && 'text-rose-700 bg-rose-50 border border-rose-200/60',
              displayTrend === 'neutral' && 'text-slate-600 bg-slate-100 border border-slate-200/60'
            )}
          >
            {displayTrend === 'up' && <TrendingUp className="h-3 w-3" />}
            {displayTrend === 'down' && <TrendingDown className="h-3 w-3" />}
            {displayTrend === 'neutral' && <Minus className="h-3 w-3" />}
            <span>{formattedChange}</span>
            <span className="text-[10px] text-slate-400 font-normal">vs prev</span>
          </div>
        ) : (
          <span className="text-[11px] text-slate-400">{description || 'Metrik Snapshot'}</span>
        )}

        {/* Status Pill */}
        <span
          className={cn(
            'text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border',
            displayStatus === 'good' && 'bg-emerald-50 text-emerald-700 border-emerald-200',
            displayStatus === 'warning' && 'bg-amber-50 text-amber-700 border-amber-200',
            displayStatus === 'critical' && 'bg-rose-50 text-rose-700 border-rose-200'
          )}
        >
          {displayStatus}
        </span>
      </div>
    </div>
  );
}
