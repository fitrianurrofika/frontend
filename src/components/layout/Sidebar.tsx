import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Wallet,
  ShoppingCart,
  Boxes,
  HardDrive,
  ScrollText,
} from 'lucide-react';
import { cn } from '@/utils/cn';
import { useLanguage } from '@/context/LanguageContext';

const navItems = [
  { to: '/', key: 'overview' as const, icon: LayoutDashboard, end: true },
  { to: '/commercial', key: 'commercial' as const, icon: Users },
  { to: '/finance', key: 'finance' as const, icon: Wallet },
  { to: '/procurement', key: 'procurement' as const, icon: ShoppingCart },
  { to: '/inventory', key: 'inventory' as const, icon: Boxes },
  { to: '/asset', key: 'asset' as const, icon: HardDrive },
  { to: '/audit', key: 'audit' as const, icon: ScrollText },
];

export default function Sidebar() {
  const { t } = useLanguage();

  return (
    <aside className="w-60 shrink-0 bg-white border-r border-slate-200 flex flex-col min-h-screen">
      <div className="h-16 flex items-center px-4 border-b border-slate-100 gap-2.5">
        <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-navy-950 via-slate-900 to-indigo-950 p-1.5 shadow-md shadow-rose-950/20 border border-slate-800">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
          >
            <path
              d="M6 3H18L22 9L12 21L2 9L6 3Z"
              fill="url(#sidebar-garnet-grad)"
              stroke="url(#sidebar-garnet-stroke)"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M2 9H22M12 21L7.5 9L10 3M12 21L16.5 9L14 3"
              stroke="rgba(255,255,255,0.7)"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <defs>
              <linearGradient id="sidebar-garnet-grad" x1="2" y1="3" x2="22" y2="21" gradientUnits="userSpaceOnUse">
                <stop stopColor="#f43f5e" />
                <stop offset="0.5" stopColor="#881337" />
                <stop offset="1" stopColor="#312e81" />
              </linearGradient>
              <linearGradient id="sidebar-garnet-stroke" x1="6" y1="3" x2="18" y2="21" gradientUnits="userSpaceOnUse">
                <stop stopColor="#fda4af" />
                <stop offset="1" stopColor="#818cf8" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <span className="text-lg font-black tracking-wider bg-gradient-to-r from-navy-950 via-slate-900 to-indigo-950 bg-clip-text text-transparent leading-none">
              GARNET
            </span>
            <span className="rounded bg-rose-100 text-rose-700 text-[9px] font-bold px-1 py-0.2 border border-rose-200">
              ERP
            </span>
          </div>
          <span className="text-[10px] text-slate-400 font-medium">Intelligence v2.4</span>
        </div>
      </div>

      <nav className="flex-1 p-3 space-y-1">
        {navItems.map(({ to, key, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                isActive
                  ? 'bg-navy-900 text-white'
                  : 'text-slate-600 hover:bg-navy-50 hover:text-navy-900'
              )
            }
          >
            <Icon className="h-4 w-4 shrink-0" />
            {t(key)}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <p className="text-[11px] text-slate-400 leading-relaxed">
          {t('appTagline')}
        </p>
      </div>
    </aside>
  );
}
