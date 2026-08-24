// ============================================================
// GARNET Database Schema Types (for future API integration)
// ============================================================

export type Status = 'ACTIVE' | 'INACTIVE' | 'SUSPENDED' | 'PENDING' | 'CANCELLED';
export type PaymentStatus = 'PAID' | 'UNPAID' | 'PARTIAL' | 'OVERDUE' | 'PENDING';
export type OrderStatus = 'DRAFT' | 'SUBMITTED' | 'APPROVED' | 'RECEIVED' | 'CANCELLED' | 'CLOSED';

// Customer
export interface Customer {
  id: number;
  customer_code: string;
  customer_name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  installation_date: string;
  status: Status;
  created_at?: string;
  updated_at?: string;
}

// Internet Package
export interface InternetPackage {
  id: number;
  package_code: string;
  package_name: string;
  speed_mbps: number;
  monthly_price: number;
  description: string;
  status: Status;
}

// Customer Subscription
export interface CustomerSubscription {
  id: number;
  customer_id: number;
  package_id: number;
  subscription_no: string;
  start_date: string;
  end_date?: string | null;
  monthly_fee: number;
  billing_day: number;
  status: Status;
  // Joined fields for UI
  customer_name?: string;
  package_name?: string;
}

// Sales Invoice
export interface SalesInvoice {
  id: number;
  invoice_number: string;
  customer_id: number;
  subscription_id?: number;
  invoice_period: string;
  invoice_date: string;
  due_date: string;
  subtotal: number;
  tax: number;
  total_amount: number;
  payment_status: PaymentStatus;
  // Joined
  customer_name?: string;
}

// Sales Payment
export interface SalesPayment {
  id: number;
  payment_number: string;
  invoice_id: number;
  payment_method: string;
  payment_date: string;
  amount: number;
  payment_status: PaymentStatus;
  employee_id?: number;
  // Joined
  invoice_number?: string;
  employee_name?: string;
}

// Item
export interface Item {
  id: number;
  item_code: string;
  item_name: string;
  category: string;
  unit: string;
  description: string;
  status: Status;
}

// Warehouse
export interface Warehouse {
  id: number;
  warehouse_code: string;
  warehouse_name: string;
  location: string;
  status: Status;
}

// Stock
export interface Stock {
  id: number;
  warehouse_id: number;
  item_id: number;
  quantity: number;
  last_updated: string;
  // Joined
  warehouse_name?: string;
  item_code?: string;
  item_name?: string;
  category?: string;
  unit?: string;
}

// Stock Ledger
export interface StockLedger {
  id: number;
  warehouse_id: number;
  item_id: number;
  employee_id?: number;
  reference_type: string;
  reference_id: string;
  qty_in: number;
  qty_out: number;
  balance_qty: number;
  remarks: string;
  created_at: string;
  // Joined
  warehouse_name?: string;
  item_name?: string;
  employee_name?: string;
}

// Supplier
export interface Supplier {
  id: number;
  supplier_code: string;
  supplier_name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  status: Status;
}

// Purchase Order
export interface PurchaseOrder {
  id: number;
  order_number: string;
  supplier_id: number;
  warehouse_id: number;
  employee_id?: number;
  order_date: string;
  tax: number;
  discount: number;
  total_amount: number;
  status: OrderStatus;
  // Joined
  supplier_name?: string;
  warehouse_name?: string;
  employee_name?: string;
}

// Purchase Order Item
export interface PurchaseOrderItem {
  id: number;
  purchase_order_id: number;
  item_id: number;
  quantity: number;
  unit_price: number;
  line_total: number;
  // Joined
  order_number?: string;
  item_name?: string;
}

// Purchase Invoice
export interface PurchaseInvoice {
  id: number;
  invoice_number: string;
  purchase_order_id: number;
  employee_id?: number;
  invoice_date: string;
  due_date: string;
  tax: number;
  total_amount: number;
  payment_status: PaymentStatus;
  // Joined
  order_number?: string;
  employee_name?: string;
}

// Purchase Payment
export interface PurchasePayment {
  id: number;
  payment_number: string;
  purchase_invoice_id: number;
  employee_id?: number;
  payment_method: string;
  payment_date: string;
  amount: number;
  payment_status: PaymentStatus;
  // Joined
  invoice_number?: string;
  employee_name?: string;
}

// Account
export interface Account {
  id: number;
  account_code: string;
  account_name: string;
  account_type: 'ASSET' | 'LIABILITY' | 'EQUITY' | 'REVENUE' | 'EXPENSE';
  status: Status;
}

// Journal Entry
export interface JournalEntry {
  id: number;
  entry_number: string;
  entry_date: string;
  description: string;
  created_by: number;
  created_at: string;
  // Joined
  created_by_name?: string;
}

// Journal Entry Line
export interface JournalEntryLine {
  id: number;
  journal_entry_id: number;
  account_id: number;
  debit: number;
  credit: number;
  // Joined
  entry_number?: string;
  account_code?: string;
  account_name?: string;
}

// Department
export interface Department {
  id: number;
  department_code: string;
  department_name: string;
  description: string;
  // Computed
  employee_count?: number;
}

// Employee
export interface Employee {
  id: number;
  employee_code: string;
  employee_name: string;
  department_id: number;
  email: string;
  phone: string;
  position: string;
  hire_date: string;
  status: Status;
  // Joined
  department_name?: string;
}

// Asset
export interface Asset {
  id: number;
  asset_code: string;
  asset_name: string;
  category: string;
  employee_id?: number;
  department_id?: number;
  purchase_date: string;
  asset_value: number;
  status: Status;
  // Joined
  employee_name?: string;
  department_name?: string;
}

// Audit Log
export interface AuditLog {
  id: number;
  user_id: number;
  action: 'CREATE' | 'UPDATE' | 'DELETE' | 'VIEW' | 'LOGIN' | 'LOGOUT';
  module: string;
  table_name: string;
  description: string;
  created_at: string;
  // Joined
  user_name?: string;
}

// User Account (for header)
export interface UserAccount {
  id: number;
  username: string;
  full_name: string;
  role: string;
  email: string;
}

// KPI
export interface KpiItem {
  title: string;
  value: string | number;
  change?: string;
  changeType?: 'up' | 'down' | 'neutral';
  icon?: string;
  description?: string;
}

// Chart data helpers
export interface ChartDataPoint {
  name: string;
  value: number;
  [key: string]: string | number;
}
