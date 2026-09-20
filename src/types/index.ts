// ============================================================
// API CONTRACT & SCHEMA TYPES — ERP Intelligence Dashboard
// Ground Truth: docs/api_contract.md & docs/openapi.json
// ============================================================

// ------------------------------------------------------------
// 1. Universal Response Envelope
// ------------------------------------------------------------
export interface ResponseMeta {
  request_id?: string;
  timestamp?: string;
  version?: string;
}

export interface ResponseErrorDetail {
  field?: string;
  issue?: string;
  [key: string]: unknown;
}

export interface ResponseError {
  code?: string;
  message: string;
  details?: ResponseErrorDetail[] | string | Record<string, unknown> | null;
}

export interface ResponseEnvelope<T> {
  success: boolean;
  data: T | null;
  meta?: ResponseMeta;
  error?: ResponseError | null;
}

// ------------------------------------------------------------
// 2. Authentication & User Profile
// ------------------------------------------------------------
export interface UserResponse {
  id: string;
  username: string;
  full_name: string;
  email?: string | null;
  is_active?: boolean;
}

export interface TokenResponse {
  access_token: string;
  token_type?: string;
  expires_in: number;
  user: UserResponse;
}

export interface LoginRequest {
  username: string;
  password: string;
}

// ------------------------------------------------------------
// 3. The Insight Package Contract (Core Dashboard Target)
// ------------------------------------------------------------
export type InsightModule =
  | 'overview'
  | 'commercial'
  | 'finance'
  | 'procurement'
  | 'inventory'
  | 'asset'
  | 'service';

export type MetricTrend = 'up' | 'down' | 'neutral';
export type MetricStatus = 'good' | 'warning' | 'critical';
export type InsightSeverity = 'info' | 'warning' | 'critical';

export interface KeyMetric {
  key: string;
  label: string;
  value: number;
  formatted_value: string;
  unit: string;
  change_percentage?: number | null;
  trend?: MetricTrend | null;
  status?: MetricStatus | null;
}

export interface NarrativeInsight {
  id: string;
  domain: string;
  severity: InsightSeverity;
  title: string;
  narrative: string;
  suggested_actions?: string[];
}

export interface Visualization {
  chart_id: string;
  title: string;
  description: string;
  chart_library?: 'vega-lite' | 'plotly';
  spec: Record<string, unknown>;
  data?: Record<string, unknown>[] | null;
}

export type AuditColumnType =
  | 'text'
  | 'number'
  | 'currency'
  | 'percentage'
  | 'badge'
  | 'date';

export interface AuditColumn {
  key: string;
  label: string;
  type?: AuditColumnType;
}

export interface AuditTable {
  title: string;
  description: string;
  columns: AuditColumn[];
  rows: Record<string, unknown>[];
  total_records: number;
}

export interface ModelMetadata {
  model_name: string;
  version: string;
  prediction_window?: string | null;
  confidence_score?: number | null;
  last_trained_at?: string | null;
}

export interface InsightPackage {
  module: string;
  as_of_date: string;
  executive_summary: string;
  key_metrics: KeyMetric[];
  narrative_insights: NarrativeInsight[];
  visualizations: Visualization[];
  audit_table?: AuditTable | null;
  model_metadata?: ModelMetadata[];
  generated_at: string;
}

// ------------------------------------------------------------
// 4. Machine Learning & Predictive Intelligence Types (Zone 2)
// ------------------------------------------------------------
export interface TopRiskFactor {
  feature: string;
  impact: string;
  severity: 'LOW' | 'MEDIUM' | 'HIGH';
  importance_weight?: number;
  value?: unknown;
  description?: string;
}

export interface HighRiskCustomer {
  customer_id: number | string;
  customer_name: string;
  city: string;
  customer_status: string;
  snapshot_date: string;
  churn_probability: number;
  risk_level: 'HIGH' | 'MEDIUM' | 'LOW';
  risk_tier_rank?: number;
  top_risk_factors?: TopRiskFactor[];
  model_version?: string;
}

export interface CustomerRiskProfile {
  customer_id: number | string;
  customer_name: string;
  churn_probability: number;
  risk_level: string;
  shap_values?: Record<string, number>;
  recommendations?: string[];
}

export interface ModelTrainRequest {
  model_name?: string | null;
  model_version?: string | null;
  preset?: string | null;
  test_size_ratio?: number;
  hyperparameters?: Record<string, unknown> | null;
  set_as_active?: boolean;
}

export interface ModelTrainResponse {
  model_name: string;
  model_version: string;
  status: string;
  trained_at: string;
  total_samples: number;
  metrics?: {
    roc_auc?: number;
    pr_auc?: number;
    f1_score?: number;
    precision?: number;
    recall?: number;
    brier_score?: number;
    confusion_matrix?: number[][];
    [key: string]: unknown;
  };
  top_global_features?: Array<{ feature: string; importance: number }>;
  is_active?: boolean;
}

export interface ModelMetadataResponse {
  model_name: string;
  model_version: string;
  algorithm?: string | null;
  trained_at?: string | null;
  features?: string[];
  metrics?: Record<string, unknown> | null;
  is_active?: boolean;
}

export interface BatchPredictionResponse {
  snapshot_date: string;
  model_version: string;
  total_evaluated: number;
  high_risk_count: number;
  medium_risk_count: number;
  low_risk_count: number;
  average_churn_probability: number;
  rows_saved: number;
}

// ------------------------------------------------------------
// 5. Ingestion Pipeline & Quality Audit Types (Zone 3)
// ------------------------------------------------------------
export interface IngestionSourceMode {
  source_type: string;
  is_mock_data: boolean;
  environment: string;
  scheduler_enabled: boolean;
  warning?: string;
}

export interface BatchLogItem {
  batch_id: string;
  source_table: string;
  watermark_start?: string | null;
  watermark_end?: string | null;
  rows_extracted: number;
  rows_staged: number;
  is_mock_data: boolean;
  status: string;
  duration_seconds: number;
  executed_at: string;
}

export interface DataQualityLogItem {
  check_id: string;
  table_name: string;
  column_name?: string | null;
  rule_type: string;
  status: 'PASS' | 'WARN' | 'FAIL';
  failed_rows_count: number;
  sample_failures?: unknown[] | null;
  checked_at: string;
}

export interface SchedulerJobItem {
  job_id: string;
  name: string;
  trigger: string;
  next_run_time?: string | null;
}

// ------------------------------------------------------------
// 6. Health & System Readiness Types
// ------------------------------------------------------------
export interface HealthResponse {
  status: string;
  timestamp: string;
  version: string;
  environment: string;
  components?: {
    database?: {
      status: string;
      latency_ms?: number;
      pool_size?: number;
      active_connections?: number;
    };
    feature_store?: {
      status: string;
      schemas?: string[];
    };
    [key: string]: unknown;
  };
}
