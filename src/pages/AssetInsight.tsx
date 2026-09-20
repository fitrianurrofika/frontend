import InsightPageWrapper from '@/components/common/InsightPageWrapper';
import { useLanguage } from '@/context/LanguageContext';

export default function AssetInsight() {
  const { lang } = useLanguage();

  return (
    <InsightPageWrapper
      module="asset"
      titleKey="asset"
      subtitle={
        lang === 'id'
          ? 'Prediksi kegagalan perangkat OLT/switch, jadwal servis kalibrasi, dan depresiasi aset ISP'
          : 'Hardware failure probability, predictive maintenance, asset health, and depreciation'
      }
    />
  );
}
