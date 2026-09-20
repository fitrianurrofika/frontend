import InsightPageWrapper from '@/components/common/InsightPageWrapper';
import { useLanguage } from '@/context/LanguageContext';
import type { TableOption } from '@/components/common/InsightPageWrapper';

/**
 * Audit table options for the Finance module (API contract section 6.2)
 * Mapped to the ?table= query parameter on GET /api/v1/insights/finance
 */
const FINANCE_TABLE_OPTIONS: TableOption[] = [
  { value: 'overdue_invoices', label: 'Faktur Jatuh Tempo' },
  { value: 'discrepancies', label: 'Rekonsiliasi Parsial' },
];

export default function Finance() {
  const { lang } = useLanguage();

  return (
    <InsightPageWrapper
      module="finance"
      titleKey="finance"
      subtitle={
        lang === 'id'
          ? 'Analisis arus kas (cash flow), penagihan AR/AP aging, rasio solvabilitas, dan rekonsiliasi'
          : 'Cash flow analytics, AR/AP aging metrics, liquidity coverage, and billing reconciliation'
      }
      tableOptions={FINANCE_TABLE_OPTIONS}
    />
  );
}
