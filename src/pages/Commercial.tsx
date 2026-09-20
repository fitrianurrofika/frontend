import InsightPageWrapper from '@/components/common/InsightPageWrapper';
import { useLanguage } from '@/context/LanguageContext';
import type { TableOption } from '@/components/common/InsightPageWrapper';

/**
 * Audit table options for the Commercial module (API contract section 6.2)
 * Mapped to the ?table= query parameter on GET /api/v1/insights/commercial
 */
const COMMERCIAL_TABLE_OPTIONS: TableOption[] = [
  { value: 'top_unpaid', label: 'Top Tunggakan' },
  { value: 'revenue_at_risk', label: 'Revenue at Risk' },
  { value: 'customers_without_sub', label: 'Tanpa Langganan' },
  { value: 'top_revenue', label: 'Top Kontributor' },
];

export default function Commercial() {
  const { lang } = useLanguage();

  return (
    <InsightPageWrapper
      module="commercial"
      titleKey="commercial"
      subtitle={
        lang === 'id'
          ? 'Analisis churn pelanggan, retensi, TreeSHAP drivers risiko, dan pertumbuhan langganan ISP'
          : 'Customer churn analytics, subscription growth, retention drivers, and risk profiling'
      }
      tableOptions={COMMERCIAL_TABLE_OPTIONS}
    />
  );
}
