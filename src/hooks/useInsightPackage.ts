import { useEffect, useState, useCallback } from 'react';
import { getInsightPackage } from '@/services/insightService';
import type { InsightPackage, InsightModule } from '@/types';

interface UseInsightPackageOptions {
  asOfDate?: string;
  table?: string;
  /** true = mock endpoint /insights/mock/{module}, false = production endpoint */
  useMock?: boolean;
}

interface UseInsightPackageResult {
  data: InsightPackage | null;
  loading: boolean;
  error: string | null;
  refresh: () => void;
}

/**
 * Custom hook for fetching an InsightPackage from the backend.
 *
 * Development / living-prototype mode (useMock=true):
 *   GET /api/v1/insights/mock/{module}
 *
 * Production mode (useMock=false):
 *   - module === 'overview' → GET /api/v1/dashboard/overview
 *   - other modules         → GET /api/v1/insights/{module}
 *
 * Both endpoints support optional query params:
 *   ?as_of_date=YYYY-MM-DD  (optional snapshot date filter)
 *   ?table=<table_name>     (optional, commercial & finance audit table selector)
 */
export function useInsightPackage(
  module: InsightModule | string,
  options: UseInsightPackageOptions = {}
): UseInsightPackageResult {
  const { asOfDate, table, useMock = true } = options;

  const [data, setData] = useState<InsightPackage | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const pkg = await getInsightPackage(module, asOfDate, useMock, table);
      setData(pkg);
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Gagal mengambil paket wawasan analitis dari backend.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  }, [module, asOfDate, table, useMock]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { data, loading, error, refresh };
}
