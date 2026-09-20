import { Cpu, CheckCircle2, Clock } from 'lucide-react';
import type { ModelMetadata } from '@/types';

interface ModelMetadataBarProps {
  metadata?: ModelMetadata[];
  generatedAt?: string;
  className?: string;
}

export default function ModelMetadataBar({
  metadata,
  generatedAt,
}: ModelMetadataBarProps) {
  if ((!metadata || metadata.length === 0) && !generatedAt) return null;

  return (
    <div className="bg-slate-900 text-slate-300 rounded-xl p-4 border border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
      <div className="flex items-center gap-2 flex-wrap">
        <div className="flex items-center gap-1.5 text-blue-400 font-bold uppercase tracking-wider text-[11px]">
          <Cpu className="h-4 w-4" />
          <span>AI Intelligence Engine</span>
        </div>

        {metadata && metadata.map((m, idx) => (
          <div
            key={idx}
            className="inline-flex items-center gap-2 bg-slate-800/90 border border-slate-700/80 rounded-lg px-2.5 py-1 text-[11px]"
          >
            <span className="font-semibold text-white">{m.model_name}</span>
            <span className="text-slate-400">v{m.version}</span>
            {m.confidence_score != null && (
              <span className="text-emerald-400 font-medium">
                ROC-AUC: {(m.confidence_score * 100).toFixed(1)}%
              </span>
            )}
            {m.prediction_window && (
              <span className="text-blue-300 text-[10px] bg-blue-950/60 px-1.5 py-0.2 rounded border border-blue-800/40">
                {m.prediction_window}
              </span>
            )}
          </div>
        ))}
      </div>

      <div className="flex items-center gap-3 text-[11px] text-slate-400">
        {generatedAt && (
          <div className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-slate-500" />
            <span>Kompilasi: {new Date(generatedAt).toLocaleString('id-ID')}</span>
          </div>
        )}
        <div className="flex items-center gap-1 text-emerald-400 font-medium">
          <CheckCircle2 className="h-3.5 w-3.5" />
          <span>Verified Contract v1</span>
        </div>
      </div>
    </div>
  );
}
