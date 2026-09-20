import { useEffect, useRef, useState } from 'react';
import embed, { type Result, type VisualizationSpec } from 'vega-embed';
import { AlertCircle, BarChart3 } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface VegaLiteChartProps {
  spec: Record<string, unknown>;
  data?: Record<string, unknown>[] | null;
  title?: string;
  description?: string;
  className?: string;
  height?: number;
}

export default function VegaLiteChart({
  spec,
  data,
  title,
  description,
  className,
  height = 280,
}: VegaLiteChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let viewResult: Result | null = null;
    let isMounted = true;

    if (!containerRef.current || !spec) return;

    setIsLoading(true);
    setError(null);

    // Merge data into spec if explicit data array is supplied
    const fullSpec: VisualizationSpec = {
      $schema: 'https://vega.github.io/schema/vega-lite/v5.json',
      ...spec,
      width: 'container',
      height: (spec as { height?: number }).height || height,
      autosize: { type: 'fit', contains: 'padding' },
      background: 'transparent',
      config: {
        font: 'Inter, system-ui, -apple-system, sans-serif',
        axis: {
          labelFont: 'Inter, system-ui, sans-serif',
          titleFont: 'Inter, system-ui, sans-serif',
          titleFontSize: 11,
          titleFontWeight: 600,
          labelFontSize: 10,
          labelColor: '#64748b',
          titleColor: '#334155',
          gridColor: '#f1f5f9',
          tickColor: '#e2e8f0',
          domainColor: '#cbd5e1',
        },
        legend: {
          labelFont: 'Inter, system-ui, sans-serif',
          titleFont: 'Inter, system-ui, sans-serif',
          labelFontSize: 11,
          labelColor: '#475569',
          titleFontSize: 11,
          titleFontWeight: 600,
          titleColor: '#1e293b',
        },
        view: { stroke: 'transparent' },
        ...(spec.config as Record<string, unknown> | undefined),
      },
    } as VisualizationSpec;

    if (data && data.length > 0) {
      (fullSpec as { data?: unknown }).data = { values: data };
    }

    embed(containerRef.current, fullSpec, {
      mode: 'vega-lite',
      actions: false,
      renderer: 'svg',
    })
      .then((res) => {
        if (isMounted) {
          viewResult = res;
          setIsLoading(false);
        } else {
          res.finalize();
        }
      })
      .catch((err: Error) => {
        if (isMounted) {
          setError(err.message || 'Gagal merender grafik Vega-Lite.');
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
      if (viewResult) {
        viewResult.finalize();
      }
    };
  }, [spec, data, height]);

  return (
    <div
      className={cn(
        'bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col',
        className
      )}
    >
      {(title || description) && (
        <div className="px-5 py-4 border-b border-slate-100 flex items-start justify-between gap-4">
          <div>
            {title && (
              <h3 className="text-sm font-bold text-navy-900 flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-navy-700 shrink-0" />
                {title}
              </h3>
            )}
            {description && (
              <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                {description}
              </p>
            )}
          </div>
        </div>
      )}

      <div className="p-5 flex-1 relative min-h-[220px]">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/70 backdrop-blur-xs z-10">
            <div className="flex items-center gap-2.5 text-navy-800 text-xs font-medium">
              <div className="h-4 w-4 border-2 border-navy-900 border-t-transparent rounded-full animate-spin" />
              <span>Memuat visualisasi...</span>
            </div>
          </div>
        )}

        {error ? (
          <div className="flex flex-col items-center justify-center h-full min-h-[200px] text-center p-4">
            <AlertCircle className="h-8 w-8 text-amber-500 mb-2" />
            <p className="text-xs font-bold text-slate-800">Visualisasi Tidak Dapat Ditampilkan</p>
            <p className="text-[11px] text-slate-500 mt-1 max-w-sm">{error}</p>
          </div>
        ) : (
          <div ref={containerRef} className="w-full h-full min-h-[200px] [&>div]:w-full" />
        )}
      </div>
    </div>
  );
}
