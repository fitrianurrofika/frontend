import { useEffect, useState, type FormEvent } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import {
  Eye,
  EyeOff,
  Lock,
  User,
  ShieldCheck,
  BarChart3,
  Boxes,
  Wallet,
  Sparkles,
  ArrowRight,
  Zap,
  CheckCircle2,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';

const REMEMBER_KEY = 'garnet_remember';

// Custom Garnet Brand Logo with Royal Navy & Sapphire/Crystal Aesthetics
export function GarnetBrandLogo({
  variant = 'dark',
  size = 'lg',
}: {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg' | 'xl';
}) {
  const sizeClasses = {
    sm: { icon: 'h-8 w-8 p-1.5', text: 'text-xl', sub: 'text-[9px]' },
    md: { icon: 'h-10 w-10 p-2', text: 'text-2xl', sub: 'text-[10px]' },
    lg: { icon: 'h-12 w-12 p-2.5', text: 'text-3xl sm:text-4xl', sub: 'text-xs' },
    xl: { icon: 'h-14 w-14 p-3', text: 'text-4xl sm:text-5xl', sub: 'text-xs' },
  }[size];

  const isDark = variant === 'dark';

  return (
    <div className="flex items-center gap-3.5 group select-none">
      {/* Gemstone Facet Icon with Royal Navy & Sapphire Glow */}
      <div className="relative">
        <div
          className={`absolute -inset-1 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-500 to-cyan-400 opacity-60 blur-md transition duration-500 group-hover:opacity-90 group-hover:blur-lg`}
        />
        <div
          className={`relative flex items-center justify-center rounded-2xl shadow-xl transition-transform duration-300 group-hover:scale-105 ${isDark
              ? 'bg-gradient-to-br from-navy-950 via-navy-900 to-blue-950 border border-white/20'
              : 'bg-gradient-to-br from-navy-950 via-navy-900 to-indigo-950 border border-navy-800'
            } ${sizeClasses.icon}`}
        >
          {/* Custom Faceted Garnet Sapphire Gem SVG */}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full drop-shadow-[0_2px_8px_rgba(59,130,246,0.5)]"
          >
            <path
              d="M6 3H18L22 9L12 21L2 9L6 3Z"
              fill="url(#garnet-blue-gem-grad)"
              stroke="url(#garnet-blue-gem-stroke)"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M2 9H22M12 21L7.5 9L10 3M12 21L16.5 9L14 3"
              stroke="rgba(255,255,255,0.75)"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <defs>
              <linearGradient id="garnet-blue-gem-grad" x1="2" y1="3" x2="22" y2="21" gradientUnits="userSpaceOnUse">
                <stop stopColor="#38bdf8" />
                <stop offset="0.4" stopColor="#2563eb" />
                <stop offset="0.8" stopColor="#1e3a8a" />
                <stop offset="1" stopColor="#0f172a" />
              </linearGradient>
              <linearGradient id="garnet-blue-gem-stroke" x1="6" y1="3" x2="18" y2="21" gradientUnits="userSpaceOnUse">
                <stop stopColor="#bae6fd" />
                <stop offset="1" stopColor="#60a5fa" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* Brand Typography */}
      <div className="flex flex-col">
        <div className="flex items-center gap-2">
          <span
            className={`font-black tracking-widest leading-none ${sizeClasses.text} ${isDark
                ? 'bg-gradient-to-r from-white via-blue-100 to-slate-200 bg-clip-text text-transparent'
                : 'bg-gradient-to-r from-navy-950 via-navy-900 to-blue-900 bg-clip-text text-transparent'
              }`}
          >
            GARNET
          </span>
          <span
            className={`inline-flex items-center rounded-md px-1.5 py-0.5 text-[10px] font-bold tracking-wider ${isDark
                ? 'bg-blue-500/20 border border-blue-400/30 text-blue-300'
                : 'bg-navy-900 text-white border border-navy-800'
              }`}
          >
            ERP
          </span>
        </div>
        <span
          className={`font-semibold tracking-wider uppercase mt-1 ${sizeClasses.sub} ${isDark ? 'text-blue-200/80' : 'text-slate-500'
            }`}
        >
          Intelligence Dashboard
        </span>
      </div>
    </div>
  );
}

export default function Login() {
  const { login, isAuthenticated, loading } = useAuth();
  const { t, lang, setLang } = useLanguage();
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(REMEMBER_KEY);
      if (raw) {
        const data = JSON.parse(raw) as { username?: string; remember?: boolean };
        if (data.remember && data.username) {
          setUsername(data.username);
          setRememberMe(true);
        }
      }
    } catch {
      /* ignore */
    }
  }, []);

  if (!loading && isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login(username.trim(), password);
      if (rememberMe) {
        localStorage.setItem(
          REMEMBER_KEY,
          JSON.stringify({ username: username.trim(), remember: true })
        );
      } else {
        localStorage.removeItem(REMEMBER_KEY);
      }
      navigate('/', { replace: true });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : t('loginError');
      setError(message || t('loginError'));
    } finally {
      setSubmitting(false);
    }
  };

  const features =
    lang === 'id'
      ? [
        {
          icon: BarChart3,
          title: 'Commercial & Revenue Intel',
          text: 'Insight pelanggan, MRR, dan tren pertumbuhan bisnis ISP secara real-time.',
        },
        {
          icon: Wallet,
          title: 'Finance & Cashflow Watchdog',
          text: 'Monitoring AR/AP aging, rasio penagihan, dan rekonsiliasi arus kas.',
        },
        {
          icon: Boxes,
          title: 'Inventory & Procurement Sync',
          text: 'Manajemen stok gudang multi-cabang, purchase order, dan audit aset.',
        },
      ]
      : [
        {
          icon: BarChart3,
          title: 'Commercial & Revenue Intel',
          text: 'Real-time customer metrics, MRR, and ISP business growth trajectory.',
        },
        {
          icon: Wallet,
          title: 'Finance & Cashflow Watchdog',
          text: 'Live AR/AP aging tracking, collection rate, and cashflow reconciliation.',
        },
        {
          icon: Boxes,
          title: 'Inventory & Procurement Sync',
          text: 'Multi-warehouse stock control, purchase orders, and asset audit.',
        },
      ];

  return (
    <div className="min-h-screen flex bg-white text-slate-900 selection:bg-navy-900 selection:text-white font-sans antialiased">
      {/* Left panel - Deep Dark Navy Executive Side */}
      <div className="hidden lg:flex w-[46%] relative overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-[#0c1e36] text-white flex-col justify-between p-12 lg:p-14">
        {/* Ambient Dark Navy background lights */}
        <div className="absolute inset-0 pointer-events-none opacity-40">
          <div className="absolute -top-28 -left-28 h-80 w-80 rounded-full bg-blue-600 blur-3xl" />
          <div className="absolute bottom-10 -right-20 h-96 w-96 rounded-full bg-indigo-500/30 blur-3xl" />
          <div className="absolute top-1/2 left-1/4 h-64 w-64 rounded-full bg-cyan-600/20 blur-3xl" />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.08) 1px, transparent 0)',
              backgroundSize: '24px 24px',
            }}
          />
        </div>

        {/* Left top brand & intro */}
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-xs font-semibold text-blue-200 mb-8 backdrop-blur-md shadow-sm">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>{lang === 'id' ? 'Sistem Enterprise Aktif' : 'Enterprise Engine Online'}</span>
          </div>

          <div className="mb-6">
            <GarnetBrandLogo variant="dark" size="xl" />
          </div>

          <p className="text-navy-100 text-base leading-relaxed max-w-md">
            {lang === 'id'
              ? 'Platform ERP terintegrasi untuk analitik komprehensif, operasional jaringan, performa keuangan, dan logistik ISP.'
              : 'Integrated ERP platform empowering ISP operational analytics, financial performance, and supply chain control.'}
          </p>
        </div>

        {/* Left Feature cards */}
        <div className="relative z-10 space-y-3.5 my-8">
          {features.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="flex items-start gap-4 rounded-2xl bg-white/[0.07] hover:bg-white/[0.12] border border-white/10 p-4 transition-all duration-300 backdrop-blur-md group"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/30 to-indigo-500/30 border border-white/20 text-blue-200 group-hover:scale-110 transition-transform">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white mb-0.5 flex items-center gap-1.5">
                  {title}
                </h3>
                <p className="text-xs text-navy-100/90 leading-relaxed">{text}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Left footer badges */}
        <div className="relative z-10 pt-6 border-t border-white/10 flex items-center justify-between text-xs text-navy-200">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            <span>256-bit Encrypted Session</span>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-amber-300" />
            <span>Real-time KPI Intelligence</span>
          </div>
        </div>
      </div>

      {/* Right panel - Crisp Pure White & Light Slate Side */}
      <div className="flex-1 flex flex-col justify-between bg-slate-50/80 p-6 sm:p-10 lg:p-12 relative overflow-y-auto">
        {/* Top bar with Mobile Logo & Language Switcher */}
        <div className="flex items-center justify-between mb-6">
          <div className="lg:hidden">
            <GarnetBrandLogo variant="light" size="sm" />
          </div>
          <div className="flex items-center gap-1 rounded-xl bg-white border border-slate-200 p-1 text-xs font-semibold ml-auto shadow-sm">
            <button
              type="button"
              onClick={() => setLang('id')}
              className={`px-3 py-1.5 rounded-lg transition-all ${lang === 'id'
                  ? 'bg-navy-900 text-white shadow-sm'
                  : 'text-slate-600 hover:text-navy-900 hover:bg-slate-100'
                }`}
            >
              🇮🇩 ID
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-3 py-1.5 rounded-lg transition-all ${lang === 'en'
                  ? 'bg-navy-900 text-white shadow-sm'
                  : 'text-slate-600 hover:text-navy-900 hover:bg-slate-100'
                }`}
            >
              🇬🇧 EN
            </button>
          </div>
        </div>

        {/* Center Login Form Card */}
        <div className="w-full max-w-[430px] mx-auto my-auto">
          <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl shadow-navy-950/5 p-7 sm:p-9">
            {/* Header */}
            <div className="mb-7">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-navy-700 uppercase tracking-wider mb-2">
                <Zap className="h-3.5 w-3.5 text-blue-600" />
                {t('welcomeBack')}
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-950 tracking-tight">
                {lang === 'id' ? 'Masuk ke Dashboard' : 'Sign in to Dashboard'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1.5">
                {lang === 'id'
                  ? 'Akses analitik ERP, laporan komersial, & keuangan.'
                  : 'Access ERP analytics, commercial insights, & reports.'}
              </p>
            </div>

            {/* Form */}
            <form onSubmit={onSubmit} className="space-y-4">
              {/* Username */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  {t('username')}
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-10 pr-3 py-3 text-sm text-navy-950 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-navy-600/30 focus:border-navy-600 focus:bg-white transition-all font-medium"
                    placeholder={lang === 'id' ? 'Masukkan username' : 'Enter username'}
                    autoComplete="username"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  {t('password')}
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-10 pr-11 py-3 text-sm text-navy-950 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-navy-600/30 focus:border-navy-600 focus:bg-white transition-all font-medium"
                    placeholder="••••••••"
                    autoComplete="current-password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-slate-400 hover:text-navy-900 hover:bg-slate-100 transition-colors"
                    title={showPassword ? t('hidePassword') : t('showPassword')}
                    aria-label={showPassword ? t('hidePassword') : t('showPassword')}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {/* Remember Me */}
              <div className="flex items-center justify-between pt-1">
                <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 bg-white text-navy-900 focus:ring-navy-600/40 accent-navy-900 cursor-pointer"
                  />
                  <span className="text-xs font-medium text-slate-600">{t('rememberMe')}</span>
                </label>
              </div>

              {/* Error Message */}
              {error && (
                <div className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-red-500 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Submit Button (Dark Navy) */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full relative group overflow-hidden rounded-xl bg-navy-900 hover:bg-navy-800 active:scale-[0.99] text-white py-3.5 text-sm font-bold shadow-lg shadow-navy-900/25 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200"
              >
                <div className="flex items-center justify-center gap-2">
                  {submitting ? (
                    <>
                      <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>{t('loggingIn')}</span>
                    </>
                  ) : (
                    <>
                      <span>{t('login')}</span>
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </div>
              </button>
            </form>

            <div className="mt-5 pt-4 border-t border-slate-100 flex flex-col gap-2">
              <p className="text-[11px] text-slate-500 flex items-center justify-center gap-1.5 font-medium mt-1">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                <span>GARNET Intelligence Enterprise · FastAPI v1</span>
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-xs text-slate-400">
          <p>© {new Date().getFullYear()} GARNET ERP · PT Global Infra Internet</p>
        </div>
      </div>
    </div>
  );
}