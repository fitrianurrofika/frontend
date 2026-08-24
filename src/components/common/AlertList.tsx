import { AlertTriangle } from 'lucide-react';
import { cn } from '@/utils/cn';
import { useLanguage } from '@/context/LanguageContext';

export type AlertItem = {
  id: string;
  title: string;
  description?: string;
  level?: 'info' | 'warning' | 'critical';
};

interface AlertListProps {
  items: AlertItem[];
  className?: string;
}

export default function AlertList({ items, className }: AlertListProps) {
  const { t } = useLanguage();

  if (!items.length) return null;

  return (
    <div
      className={cn(
        'bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden',
        className
      )}
    >
      <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
        <AlertTriangle className="h-4 w-4 text-amber-500" />
        <h3 className="text-sm font-semibold text-navy-900">{t('alerts')}</h3>
      </div>
      <ul className="divide-y divide-slate-100">
        {items.map((item) => (
          <li key={item.id} className="px-5 py-3 flex gap-3">
            <span
              className={cn(
                'mt-1 h-2 w-2 rounded-full shrink-0',
                item.level === 'critical' && 'bg-red-500',
                item.level === 'warning' && 'bg-amber-500',
                (!item.level || item.level === 'info') && 'bg-navy-400'
              )}
            />
            <div>
              <p className="text-sm font-medium text-navy-900">{item.title}</p>
              {item.description && (
                <p className="text-xs text-slate-500 mt-0.5">{item.description}</p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
