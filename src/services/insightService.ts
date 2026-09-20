import { apiFetch } from './api';
import type {
  InsightPackage,
  InsightModule,
  HealthResponse,
  IngestionSourceMode,
  BatchLogItem,
  DataQualityLogItem,
  SchedulerJobItem,
  HighRiskCustomer,
  CustomerRiskProfile,
  ModelTrainRequest,
  ModelTrainResponse,
  ModelMetadataResponse,
  BatchPredictionResponse,
} from '@/types';

/**
 * ============================================================
 * Zone 1: Insight Packages (Core Dashboard Target)
 * ============================================================
 * Default uses development mock endpoint `/insights/mock/{module}` as specified in API contract.
 *
 * Production routing (useMock=false):
 *   - module === 'overview' → GET /api/v1/dashboard/overview  (section 6.1)
 *   - other modules         → GET /api/v1/insights/{module}   (section 6.2)
 *
 * Both endpoints support optional query params:
 *   ?as_of_date=YYYY-MM-DD  — snapshot date filter
 *   ?table=<name>           — audit table dataset selector (commercial & finance)
 */
export async function getInsightPackage(
  module: InsightModule | string,
  asOfDate?: string,
  useMock = true,
  table?: string,
): Promise<InsightPackage> {
  let basePath: string;

  if (useMock) {
    // Development / living-prototype mode — no DB or LLM pipeline required
    basePath = `/insights/mock/${module}`;
  } else if (module === 'overview') {
    // Overview has its own production endpoint (section 6.1 of API contract)
    basePath = '/dashboard/overview';
  } else {
    // Standard module production endpoint (section 6.2)
    basePath = `/insights/${module}`;
  }

  const params = new URLSearchParams();
  if (asOfDate) params.append('as_of_date', encodeURIComponent(asOfDate));
  if (table) params.append('table', table);
  const query = params.toString() ? `?${params.toString()}` : '';

  return apiFetch<InsightPackage>(`${basePath}${query}`);
}


export async function getOverviewInsight(asOfDate?: string, useMock = true): Promise<InsightPackage> {
  return getInsightPackage('overview', asOfDate, useMock);
}

export async function getCommercialInsight(asOfDate?: string, useMock = true): Promise<InsightPackage> {
  return getInsightPackage('commercial', asOfDate, useMock);
}

export async function getFinanceInsight(asOfDate?: string, useMock = true): Promise<InsightPackage> {
  return getInsightPackage('finance', asOfDate, useMock);
}

export async function getProcurementInsight(asOfDate?: string, useMock = true): Promise<InsightPackage> {
  return getInsightPackage('procurement', asOfDate, useMock);
}

export async function getInventoryInsight(asOfDate?: string, useMock = true): Promise<InsightPackage> {
  return getInsightPackage('inventory', asOfDate, useMock);
}

export async function getAssetInsight(asOfDate?: string, useMock = true): Promise<InsightPackage> {
  return getInsightPackage('asset', asOfDate, useMock);
}

export async function getServiceInsight(asOfDate?: string, useMock = true): Promise<InsightPackage> {
  return getInsightPackage('service', asOfDate, useMock);
}

/**
 * ============================================================
 * Zone 2: Machine Learning & Predictive Intelligence (ML)
 * ============================================================
 */
export async function trainChurnModel(payload: ModelTrainRequest): Promise<ModelTrainResponse> {
  return apiFetch<ModelTrainResponse>('/ml/models/churn/train', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function getActiveChurnModelMetadata(): Promise<ModelMetadataResponse> {
  return apiFetch<ModelMetadataResponse>('/ml/models/churn/metadata');
}

export async function runChurnBatchPrediction(snapshotDate?: string, forceRefresh = true): Promise<BatchPredictionResponse> {
  return apiFetch<BatchPredictionResponse>('/ml/predictions/churn/batch', {
    method: 'POST',
    body: JSON.stringify({ snapshot_date: snapshotDate, force_refresh: forceRefresh }),
  });
}

export async function getHighRiskCustomers(params?: {
  limit?: number;
  min_probability?: number;
  snapshot_date?: string;
}): Promise<HighRiskCustomer[]> {
  const q = new URLSearchParams();
  if (params?.limit) q.append('limit', String(params.limit));
  if (params?.min_probability) q.append('min_probability', String(params.min_probability));
  if (params?.snapshot_date) q.append('snapshot_date', params.snapshot_date);
  const queryStr = q.toString() ? `?${q.toString()}` : '';
  return apiFetch<HighRiskCustomer[]>(`/ml/predictions/churn/high-risk${queryStr}`);
}

export async function getCustomerRiskProfile(customerId: number | string): Promise<CustomerRiskProfile> {
  return apiFetch<CustomerRiskProfile>(`/ml/predictions/churn/customer/${customerId}`);
}

/**
 * ============================================================
 * Zone 3: Ingestion Pipeline & Quality Audit
 * ============================================================
 */
export async function getSystemHealth(): Promise<HealthResponse> {
  return apiFetch<HealthResponse>('/health');
}

export async function getIngestionSourceMode(): Promise<IngestionSourceMode> {
  return apiFetch<IngestionSourceMode>('/ingestion/source-mode');
}

export async function getIngestionHistory(limit = 20): Promise<BatchLogItem[]> {
  return apiFetch<BatchLogItem[]>(`/ingestion/history?limit=${limit}`);
}

export async function getQualityReports(params?: {
  status?: 'PASS' | 'WARN' | 'FAIL';
  table_name?: string;
  limit?: number;
}): Promise<DataQualityLogItem[]> {
  const q = new URLSearchParams();
  if (params?.status) q.append('status', params.status);
  if (params?.table_name) q.append('table_name', params.table_name);
  if (params?.limit) q.append('limit', String(params.limit));
  const queryStr = q.toString() ? `?${q.toString()}` : '';
  return apiFetch<DataQualityLogItem[]>(`/ingestion/quality-reports${queryStr}`);
}

export async function getSchedulerJobs(): Promise<SchedulerJobItem[]> {
  return apiFetch<SchedulerJobItem[]>('/ingestion/schedules');
}

export async function triggerIngestionJob(
  jobName: 'subscription_sync' | 'billing_sync' | string,
  limit = 100,
  forceFullRefresh = false
): Promise<{ status: string; message: string; rows_synced?: number }> {
  return apiFetch(`/ingestion/trigger/${jobName}`, {
    method: 'POST',
    body: JSON.stringify({ limit, force_full_refresh: forceFullRefresh }),
  });
}
