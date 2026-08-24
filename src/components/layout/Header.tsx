import { useLanguage } from '@/context/LanguageContext';
import type { TranslationKey } from '@/i18n/translations';
import UserMenu from './UserMenu';

interface HeaderProps {
  titleKey: TranslationKey;
}

export default function Header({ titleKey }: HeaderProps) {
  const { t, lang, setLang } = useLanguage();

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0">
      <div>
        <h1 className="text-lg font-semibold text-navy-900">{t(titleKey)}</h1>
        <p className="text-xs text-slate-500">{t('appTagline')}</p>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex rounded-lg border border-slate-200 overflow-hidden text-xs font-medium">
          <button
            onClick={() => setLang('id')}
            className={`px-2.5 py-1.5 ${
              lang === 'id'
                ? 'bg-navy-900 text-white'
                : 'bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            ID
          </button>
          <button
            onClick={() => setLang('en')}
            className={`px-2.5 py-1.5 ${
              lang === 'en'
                ? 'bg-navy-900 text-white'
                : 'bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            EN
          </button>
        </div>
        <UserMenu />
      </div>
    </header>
  );
}
