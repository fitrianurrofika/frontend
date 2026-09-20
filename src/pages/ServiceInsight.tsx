import InsightPageWrapper from '@/components/common/InsightPageWrapper';
import { useLanguage } from '@/context/LanguageContext';

export default function ServiceInsight() {
  const { lang } = useLanguage();

  return (
    <InsightPageWrapper
      module="service"
      titleKey="service"
      subtitle={
        lang === 'id'
          ? 'Analisis SLA breach, durasi tiket NOC, MTTR, dan penanganan Work Order ISP'
          : 'ISP NOC ticket resolution, SLA breach monitoring, MTTR, & Work Order analytics'
      }
    />
  );
}
