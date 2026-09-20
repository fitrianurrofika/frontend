import { AlertCircle, AlertTriangle, Info, CheckCircle2, Sparkles } from 'lucide-react';
import { cn } from '@/utils/cn';
import type { NarrativeInsight, InsightSeverity } from '@/types';

interface InsightCardProps {
  insight: NarrativeInsight;
  className?: string;
}

export default function InsightCard({ insight, className }: InsightCardProps) {
  const { severity, title, narrative, suggested_actions, domain } = insight;

  const severityConfig: Record<
    InsightSeverity,
    {
      icon: typeof AlertCircle;
      badgeText: string;
      badgeClass: string;
      borderClass: string;
      bgClass: string;
      accentClass: string;
    }
  > = {
    critical: {
      icon: AlertCircle,
      badgeText: 'CRITICAL ATTENTION',
      badgeClass: 'bg-rose-100 text-rose-800 border-rose-300',
      borderClass: 'border-rose-200/80',
      bgClass: 'bg-gradient-to-br from-rose-50/40 via-white to-white',
      accentClass: 'text-rose-600',
    },
    warning: {
      icon: AlertTriangle,
      badgeText: 'ACTION REQUIRED',
      badgeClass: 'bg-amber-100 text-amber-800 border-amber-300',
      borderClass: 'border-amber-200/80',
      bgClass: 'bg-gradient-to-br from-amber-50/30 via-white to-white',
      accentClass: 'text-amber-600',
    },
    info: {
      icon: Info,
      badgeText: 'INSIGHT',
      badgeClass: 'bg-blue-100 text-blue-800 border-blue-300',
      borderClass: 'border-slate-200',
      bgClass: 'bg-white',
      accentClass: 'text-blue-600',
    },
  };

  const currentConfig = severityConfig[severity] || severityConfig.info;
  const Icon = currentConfig.icon;

  return (
    <div
      className={cn(
        'rounded-xl border shadow-sm p-5 transition-all hover:shadow-md relative overflow-hidden',
        currentConfig.borderClass,
        currentConfig.bgClass,
        className
      )}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-3">
        <div className="flex items-center gap-2 flex-wrap">
          <span
            className={cn(
              'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wider border',
              currentConfig.badgeClass
            )}
          >
            <Icon className="h-3 w-3 shrink-0" />
            {currentConfig.badgeText}
          </span>
          {domain && (
            <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-md">
              {domain}
            </span>
          )}
        </div>
      </div>

      {/* Title & Narrative */}
      <h4 className="text-base font-bold text-navy-950 tracking-tight leading-snug mb-2">
        {title}
      </h4>
      <p className="text-sm text-slate-600 leading-relaxed font-normal">
        {narrative}
      </p>

      {/* Suggested Actions */}
      {suggested_actions && suggested_actions.length > 0 && (
        <div className="mt-4 pt-3.5 border-t border-slate-100 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-navy-900 uppercase tracking-wider">
            <Sparkles className="h-3.5 w-3.5 text-amber-500" />
            <span>Rekomendasi Tindakan Agen:</span>
          </div>
          <ul className="space-y-1.5">
            {suggested_actions.map((action, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 text-xs text-slate-700 bg-white/80 border border-slate-200/80 rounded-lg p-2.5 shadow-2xs"
              >
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span className="leading-snug">{action}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
