import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LanguageProvider } from '@/context/LanguageContext';
import { AuthProvider } from '@/context/AuthContext';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import MainLayout from '@/components/layout/MainLayout';
import Login from '@/pages/Login';
import Overview from '@/pages/Overview';
import Commercial from '@/pages/Commercial';
import Finance from '@/pages/Finance';
import ProcurementInsight from '@/pages/ProcurementInsight';
import InventoryInsight from '@/pages/InventoryInsight';
import AssetInsight from '@/pages/AssetInsight';
import ServiceInsight from '@/pages/ServiceInsight';
import AuditInsight from '@/pages/AuditInsight';

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route element={<ProtectedRoute />}>
              <Route element={<MainLayout />}>
                <Route index element={<Overview />} />
                <Route path="commercial" element={<Commercial />} />
                <Route path="finance" element={<Finance />} />
                <Route path="procurement" element={<ProcurementInsight />} />
                <Route path="inventory" element={<InventoryInsight />} />
                <Route path="asset" element={<AssetInsight />} />
                <Route path="service" element={<ServiceInsight />} />
                <Route path="audit" element={<AuditInsight />} />
              </Route>
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </LanguageProvider>
  );
}
