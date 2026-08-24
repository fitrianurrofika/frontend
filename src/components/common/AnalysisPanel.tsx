import { Lightbulb } from 'lucide-react';
import { cn } from '@/utils/cn';
import { useLanguage } from '@/context/LanguageContext';

interface AnalysisPanelProps {
  text: string;
  className?: string;
}

export default function AnalysisPanel({ text, className }: AnalysisPanelProps) {
  const { t } = useLanguage();

  return (
    <div
      className={cn(
        'bg-navy-50 border border-navy-100 rounded-xl p-4 flex gap-3',
        className
      )}
    >
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-white">
        <Lightbulb className="h-4 w-4" />
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-navy-700 mb-1">
          {t('analysis')}
        </p>
        <p className="text-sm text-navy-900 leading-relaxed">{text}</p>
      </div>
    </div>
  );
}
