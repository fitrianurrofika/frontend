import { useMemo, useState } from 'react';
import { Search, ChevronLeft, ChevronRight, Table2 } from 'lucide-react';
import { cn } from '@/utils/cn';
import type { AuditTable, AuditColumn } from '@/types';
import { formatCurrency, formatNumber } from '@/utils/format';

interface AuditTableRendererProps {
  table: AuditTable;
  className?: string;
  pageSize?: number;
}

export default function AuditTableRenderer({
  table,
  className,
  pageSize = 10,
}: AuditTableRendererProps) {
  const { title, description, columns, rows, total_records } = table;
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

  const filtered = useMemo(() => {
    let list = [...rows];

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((row) =>
        Object.values(row).some((val) =>
          val != null && String(val).toLowerCase().includes(q)
        )
      );
    }

    if (sortKey) {
      list.sort((a, b) => {
        const aVal = a[sortKey];
        const bVal = b[sortKey];
        if (aVal == null) return 1;
        if (bVal == null) return -1;
        if (typeof aVal === 'number' && typeof bVal === 'number') {
          return sortDir === 'asc' ? aVal - bVal : bVal - aVal;
        }
        return sortDir === 'asc'
          ? String(aVal).localeCompare(String(bVal))
          : String(bVal).localeCompare(String(aVal));
      });
    }

    return list;
  }, [rows, search, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const pagedRows = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const renderCellContent = (col: AuditColumn, value: unknown) => {
    if (value == null) return <span className="text-slate-300">-</span>;

    const rawStr = String(value);

    switch (col.type) {
      case 'currency':
        return (
          <span className="font-semibold text-navy-950">
            {typeof value === 'number' ? formatCurrency(value) : rawStr}
          </span>
        );
      case 'percentage':
        return (
          <span className="font-semibold text-slate-800">
            {typeof value === 'number' ? `${(value * 100).toFixed(1)}%` : rawStr}
          </span>
        );
      case 'number':
        return (
          <span className="font-medium text-slate-700">
            {typeof value === 'number' ? formatNumber(value) : rawStr}
          </span>
        );
      case 'badge': {
        const isHigh = rawStr.toUpperCase().includes('HIGH') || rawStr.toUpperCase().includes('CRITICAL');
        const isMed = rawStr.toUpperCase().includes('MED') || rawStr.toUpperCase().includes('WARN');
        const isLow = rawStr.toUpperCase().includes('LOW') || rawStr.toUpperCase().includes('GOOD');

        return (
          <span
            className={cn(
              'inline-flex px-2 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-wider border',
              isHigh && 'bg-rose-100 text-rose-800 border-rose-200',
              isMed && 'bg-amber-100 text-amber-800 border-amber-200',
              isLow && 'bg-emerald-100 text-emerald-800 border-emerald-200',
              !isHigh && !isMed && !isLow && 'bg-slate-100 text-slate-700 border-slate-200'
            )}
          >
            {rawStr}
          </span>
        );
      }
      case 'date':
        return <span className="text-xs text-slate-600">{rawStr}</span>;
      default:
        return <span className="text-xs font-medium text-navy-900">{rawStr}</span>;
    }
  };

  return (
    <div
      className={cn(
        'bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col',
        className
      )}
    >
      {/* Table Header & Search */}
      <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Table2 className="h-4 w-4 text-navy-700" />
            <h3 className="text-sm font-bold text-navy-950">{title}</h3>
            <span className="rounded-full bg-slate-100 text-slate-600 text-[10px] font-bold px-2 py-0.5 border border-slate-200">
              {total_records} Data
            </span>
          </div>
          {description && (
            <p className="text-xs text-slate-500 mt-1">{description}</p>
          )}
        </div>

        {/* Search */}
        <div className="relative max-w-xs w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Cari dalam tabel audit..."
            className="w-full pl-8 pr-3 py-1.5 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-navy-600/20 focus:border-navy-600 bg-slate-50 font-medium"
          />
        </div>
      </div>

      {/* Table View */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-slate-50/80 border-b border-slate-200/80">
              {columns.map((col) => (
                <th
                  key={col.key}
                  onClick={() => handleSort(col.key)}
                  className="px-4 py-3 text-[11px] font-bold text-slate-600 uppercase tracking-wider cursor-pointer hover:bg-slate-100/80 select-none transition-colors"
                >
                  <div className="flex items-center gap-1.5">
                    <span>{col.label}</span>
                    {sortKey === col.key && (
                      <span className="text-navy-900 font-extrabold">
                        {sortDir === 'asc' ? '↑' : '↓'}
                      </span>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {pagedRows.length > 0 ? (
              pagedRows.map((row, rowIdx) => (
                <tr
                  key={rowIdx}
                  className="hover:bg-navy-50/40 transition-colors"
                >
                  {columns.map((col) => (
                    <td key={col.key} className="px-4 py-3">
                      {renderCellContent(col, row[col.key])}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-4 py-8 text-center text-xs text-slate-400"
                >
                  Tidak ada data yang sesuai.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      {totalPages > 1 && (
        <div className="px-4 py-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 bg-slate-50/40">
          <span>
            Halaman {currentPage} dari {totalPages} ({filtered.length} baris)
          </span>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-1 rounded-md border border-slate-200 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-1 rounded-md border border-slate-200 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
