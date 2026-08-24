import { Calendar } from 'lucide-react';

interface FilterBarProps {
  period?: string;
  onPeriodChange?: (value: string) => void;
  year?: string;
  onYearChange?: (value: string) => void;
  month?: string;
  onMonthChange?: (value: string) => void;
  extra?: React.ReactNode;
}

const months = [
  { value: 'all', label: 'Semua Bulan' },
  { value: '01', label: 'Januari' },
  { value: '02', label: 'Februari' },
  { value: '03', label: 'Maret' },
  { value: '04', label: 'April' },
  { value: '05', label: 'Mei' },
  { value: '06', label: 'Juni' },
  { value: '07', label: 'Juli' },
  { value: '08', label: 'Agustus' },
  { value: '09', label: 'September' },
  { value: '10', label: 'Oktober' },
  { value: '11', label: 'November' },
  { value: '12', label: 'Desember' },
];

const years = [
  { value: '2026', label: '2026' },
  { value: '2025', label: '2025' },
  { value: '2024', label: '2024' },
];

const periods = [
  { value: 'month', label: 'Bulanan' },
  { value: 'quarter', label: 'Kuartalan' },
  { value: 'year', label: 'Tahunan' },
];

export default function FilterBar({
  period = 'month',
  onPeriodChange,
  year = '2026',
  onYearChange,
  month = 'all',
  onMonthChange,
  extra,
}: FilterBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-3 mb-6 p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
      <div className="flex items-center gap-2 text-slate-500">
        <Calendar className="h-4 w-4" />
        <span className="text-sm font-medium">Filter:</span>
      </div>

      <select
        value={period}
        onChange={(e) => onPeriodChange?.(e.target.value)}
        className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-navy-500/20 focus:border-navy-400"
      >
        {periods.map((p) => (
          <option key={p.value} value={p.value}>
            {p.label}
          </option>
        ))}
      </select>

      <select
        value={year}
        onChange={(e) => onYearChange?.(e.target.value)}
        className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-navy-500/20 focus:border-navy-400"
      >
        {years.map((y) => (
          <option key={y.value} value={y.value}>
            {y.label}
          </option>
        ))}
      </select>

      <select
        value={month}
        onChange={(e) => onMonthChange?.(e.target.value)}
        className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-navy-500/20 focus:border-navy-400"
      >
        {months.map((m) => (
          <option key={m.value} value={m.value}>
            {m.label}
          </option>
        ))}
      </select>

      {extra}
    </div>
  );
}
