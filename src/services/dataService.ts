/**
 * Data Service — sekarang terhubung ke Backend Hono + Database
 * Semua data diambil live dari MariaDB/MySQL via API.
 * Jika database kosong, tabel & grafik akan menampilkan data kosong.
 */

import { apiFetch } from './api';
import type {
  Customer,
  InternetPackage,
  CustomerSubscription,
  SalesInvoice,
  SalesPayment,
  Item,
  Warehouse,
  Stock,
  StockLedger,
  Supplier,
  PurchaseOrder,
  PurchaseOrderItem,
  PurchaseInvoice,
  PurchasePayment,
  Account,
  JournalEntry,
  JournalEntryLine,
  Department,
  Employee,
  Asset,
  AuditLog,
  UserAccount,
} from '@/types';

// ============================================================
// Customer & Subscription
// ============================================================
export const getCustomers = async (): Promise<Customer[]> =>
  apiFetch('/customers');

export const getCustomerById = async (id: number): Promise<Customer | undefined> => {
  try {
    return await apiFetch(`/customers/${id}`);
  } catch {
    return undefined;
  }
};

export const getPackages = async (): Promise<InternetPackage[]> =>
  apiFetch('/packages');

export const getSubscriptions = async (): Promise<CustomerSubscription[]> =>
  apiFetch('/subscriptions');

export const getSubscriptionsByCustomer = async (
  customerId: number
): Promise<CustomerSubscription[]> => apiFetch(`/customers/${customerId}/subscriptions`);

// ============================================================
// Billing & Sales
// ============================================================
export const getSalesInvoices = async (): Promise<SalesInvoice[]> =>
  apiFetch('/billing/invoices');

export const getSalesPayments = async (): Promise<SalesPayment[]> =>
  apiFetch('/billing/payments');

export const getMonthlySalesData = async (): Promise<
  { month: string; invoice: number; payment: number }[]
> => apiFetch('/billing/monthly-sales');

// ============================================================
// Inventory
// ============================================================
export const getItems = async (): Promise<Item[]> => apiFetch('/inventory/items');

export const getWarehouses = async (): Promise<Warehouse[]> =>
  apiFetch('/inventory/warehouses');

export const getStocks = async (): Promise<Stock[]> => apiFetch('/inventory/stocks');

export const getStockLedgers = async (): Promise<StockLedger[]> =>
  apiFetch('/inventory/stock-ledgers');

export const getStockByWarehouse = async (): Promise<{ name: string; value: number }[]> =>
  apiFetch('/inventory/stock-by-warehouse');

export const getStockInOutMonthly = async (): Promise<
  { month: string; in: number; out: number }[]
> => apiFetch('/inventory/stock-in-out-monthly');

// ============================================================
// Procurement
// ============================================================
export const getSuppliers = async (): Promise<Supplier[]> =>
  apiFetch('/procurement/suppliers');

export const getPurchaseOrders = async (): Promise<PurchaseOrder[]> =>
  apiFetch('/procurement/orders');

export const getPurchaseOrderItems = async (): Promise<PurchaseOrderItem[]> =>
  apiFetch('/procurement/order-items');

export const getPurchaseInvoices = async (): Promise<PurchaseInvoice[]> =>
  apiFetch('/procurement/invoices');

export const getPurchasePayments = async (): Promise<PurchasePayment[]> =>
  apiFetch('/procurement/payments');

export const getMonthlyProcurementData = async (): Promise<
  { month: string; po: number; invoice: number; payment: number }[]
> => apiFetch('/procurement/monthly');

// ============================================================
// Accounting
// ============================================================
export const getAccounts = async (): Promise<Account[]> =>
  apiFetch('/accounting/accounts');

export const getJournalEntries = async (): Promise<JournalEntry[]> =>
  apiFetch('/accounting/journal-entries');

export const getJournalEntryLines = async (): Promise<JournalEntryLine[]> =>
  apiFetch('/accounting/journal-lines');

export const getDebitCreditMonthly = async (): Promise<
  { month: string; debit: number; credit: number }[]
> => apiFetch('/accounting/debit-credit-monthly');

// ============================================================
// Organization
// ============================================================
export const getDepartments = async (): Promise<Department[]> =>
  apiFetch('/organization/departments');

export const getEmployees = async (): Promise<Employee[]> =>
  apiFetch('/organization/employees');

export const getAssets = async (): Promise<Asset[]> => apiFetch('/organization/assets');

export const getAuditLogs = async (): Promise<AuditLog[]> =>
  apiFetch('/organization/audit-logs');

export const getCurrentUser = async (): Promise<UserAccount> =>
  apiFetch('/auth/me');

export const getCustomerGrowth = async (): Promise<{ month: string; total: number }[]> =>
  apiFetch('/dashboard/customer-growth');

// ============================================================
// Dashboard KPI Aggregations
// ============================================================
export const getDashboardKpis = async () =>
  apiFetch<{
    totalCustomers: number;
    activeCustomers: number;
    totalSubscriptions: number;
    activeSubscriptions: number;
    totalPackages: number;
    totalSuppliers: number;
    totalItems: number;
    totalWarehouses: number;
    totalSalesInvoices: number;
    totalSalesPayments: number;
    totalPurchaseOrders: number;
    totalAssets: number;
    totalInvoiceValue: number;
    totalPaymentValue: number;
    totalStockQty: number;
    totalAssetValue: number;
  }>('/dashboard/kpis');
