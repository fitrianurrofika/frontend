import InsightPageWrapper from '@/components/common/InsightPageWrapper';
import { useLanguage } from '@/context/LanguageContext';

export default function ProcurementInsight() {
  const { lang } = useLanguage();

  return (
    <InsightPageWrapper
      module="procurement"
      titleKey="procurement"
      subtitle={
        lang === 'id'
          ? 'Evaluasi risiko supplier, lead time vendor, performa Purchase Order, dan efisiensi pengadaan'
          : 'Supplier risk evaluation, PO cycle lead times, vendor compliance, and spend intelligence'
      }
    />
  );
}
