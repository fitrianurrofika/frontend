import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import type { TranslationKey } from '@/i18n/translations';

const titleMap: Record<string, TranslationKey> = {
  '/': 'overview',
  '/commercial': 'commercial',
  '/finance': 'finance',
  '/procurement': 'procurement',
  '/inventory': 'inventory',
  '/asset': 'asset',
  '/service': 'service',
  '/audit': 'audit',
};

export default function MainLayout() {
  const { pathname } = useLocation();
  const titleKey = titleMap[pathname] ?? 'overview';

  return (
    <div className="min-h-screen flex bg-slate-50">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header titleKey={titleKey} />
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
