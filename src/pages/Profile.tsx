import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import PageHeader from '@/components/common/PageHeader';

export default function Profile() {
  const { user } = useAuth();
  const { t } = useLanguage();

  if (!user) return null;

  const rows = [
    { label: t('fullName'), value: user.full_name || '-' },
    { label: t('username'), value: user.username },
    { label: t('role'), value: user.role },
    { label: t('email'), value: user.email || '-' },
  ];

  return (
    <div>
      <PageHeader title={t('profile')} subtitle={t('appTagline')} />

      <div className="max-w-xl bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-100 flex items-center gap-4">
          <div className="h-14 w-14 rounded-full bg-navy-900 text-white flex items-center justify-center text-xl font-bold">
            {(user.full_name || user.username).charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="text-lg font-semibold text-navy-900">
              {user.full_name || user.username}
            </p>
            <p className="text-sm text-slate-500">{user.role}</p>
          </div>
        </div>
        <dl className="divide-y divide-slate-100">
          {rows.map((row) => (
            <div key={row.label} className="px-6 py-3 flex justify-between gap-4">
              <dt className="text-sm text-slate-500">{row.label}</dt>
              <dd className="text-sm font-medium text-navy-900 text-right">{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
