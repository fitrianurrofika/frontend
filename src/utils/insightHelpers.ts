import type { SalesInvoice } from '@/types';

export function safeNum(v: unknown): number {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
}

export function sumBy<T>(arr: T[], fn: (x: T) => number): number {
  return arr.reduce((s, x) => s + safeNum(fn(x)), 0);
}

export function countByStatus(items: { status?: string; payment_status?: string }[], status: string) {
  return items.filter((i) => (i.payment_status || i.status) === status).length;
}

/** Simple AR aging buckets from unpaid invoices */
export function buildArAging(invoices: SalesInvoice[]) {
  const buckets = { '0-30': 0, '31-60': 0, '60+': 0 };
  const today = new Date();
  invoices.forEach((inv) => {
    if (inv.payment_status === 'PAID') return;
    const due = inv.due_date ? new Date(inv.due_date) : null;
    if (!due || Number.isNaN(due.getTime())) {
      buckets['0-30'] += safeNum(inv.total_amount);
      return;
    }
    const days = Math.floor((today.getTime() - due.getTime()) / 86400000);
    const amount = safeNum(inv.total_amount);
    if (days <= 30) buckets['0-30'] += amount;
    else if (days <= 60) buckets['31-60'] += amount;
    else buckets['60+'] += amount;
  });
  return Object.entries(buckets).map(([name, value]) => ({ name, value }));
}

export function groupCount<T>(arr: T[], keyFn: (x: T) => string) {
  const map: Record<string, number> = {};
  arr.forEach((x) => {
    const k = keyFn(x) || 'Unknown';
    map[k] = (map[k] || 0) + 1;
  });
  return Object.entries(map).map(([name, value]) => ({ name, value }));
}

export function groupSum<T>(arr: T[], keyFn: (x: T) => string, valFn: (x: T) => number) {
  const map: Record<string, number> = {};
  arr.forEach((x) => {
    const k = keyFn(x) || 'Unknown';
    map[k] = (map[k] || 0) + safeNum(valFn(x));
  });
  return Object.entries(map)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
}
