import { apiFetch } from './api';
import { overviewInsightMock, type OverviewInsightData } from '@/mock-data/insights/overview';
import { commercialInsightMock, type CommercialInsightData } from '@/mock-data/insights/commercial';
import { financeInsightMock, type FinanceInsightData } from '@/mock-data/insights/finance';
import { procurementInsightMock, type ProcurementInsightData } from '@/mock-data/insights/procurement';
import { inventoryInsightMock, type InventoryInsightData } from '@/mock-data/insights/inventory';
import { assetInsightMock, type AssetInsightData } from '@/mock-data/insights/asset';
import { auditInsightMock, type AuditInsightData } from '@/mock-data/insights/audit';

export async function getOverviewInsight(): Promise<OverviewInsightData> {
  try {
    return await apiFetch<OverviewInsightData>('/insights/overview');
  } catch {
    return overviewInsightMock;
  }
}

export async function getCommercialInsight(): Promise<CommercialInsightData> {
  try {
    return await apiFetch<CommercialInsightData>('/insights/commercial');
  } catch {
    return commercialInsightMock;
  }
}

export async function getFinanceInsight(): Promise<FinanceInsightData> {
  try {
    return await apiFetch<FinanceInsightData>('/insights/finance');
  } catch {
    return financeInsightMock;
  }
}

export async function getProcurementInsight(): Promise<ProcurementInsightData> {
  try {
    return await apiFetch<ProcurementInsightData>('/insights/procurement');
  } catch {
    return procurementInsightMock;
  }
}

export async function getInventoryInsight(): Promise<InventoryInsightData> {
  try {
    return await apiFetch<InventoryInsightData>('/insights/inventory');
  } catch {
    return inventoryInsightMock;
  }
}

export async function getAssetInsight(): Promise<AssetInsightData> {
  try {
    return await apiFetch<AssetInsightData>('/insights/asset');
  } catch {
    return assetInsightMock;
  }
}

export async function getAuditInsight(): Promise<AuditInsightData> {
  try {
    return await apiFetch<AuditInsightData>('/insights/audit');
  } catch {
    return auditInsightMock;
  }
}
