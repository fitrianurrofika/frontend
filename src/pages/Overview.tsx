import InsightPageWrapper from '@/components/common/InsightPageWrapper';
import { useLanguage } from '@/context/LanguageContext';

export default function Overview() {
  const { lang } = useLanguage();

  return (
    <InsightPageWrapper
      module="overview"
      titleKey="overview"
      subtitle={
        lang === 'id'
          ? 'Ringkasan performa bisnis, kesehatan keuangan, dan operasional lintas divisi GARNET ISP'
          : 'Executive macro summary across commercial, financial, and ISP infrastructure operations'
      }
    />
  );
}
