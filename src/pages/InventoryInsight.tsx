import InsightPageWrapper from '@/components/common/InsightPageWrapper';
import { useLanguage } from '@/context/LanguageContext';

export default function InventoryInsight() {
  const { lang } = useLanguage();

  return (
    <InsightPageWrapper
      module="inventory"
      titleKey="inventory"
      subtitle={
        lang === 'id'
          ? 'Monitoring risiko kehabisan stok (stockout), turn over material jaringan, dan utilisasi gudang'
          : 'Stockout risk forecasting, inventory turnover rates, and multi-warehouse supply metrics'
      }
    />
  );
}
