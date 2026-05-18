// ─── User & Auth ──────────────────────────────────────────────────────────────

export type UserRole = "admin" | "it_manager" | "user";

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  department_id: string | null;
  monthly_quota: number;
  current_month_pages: number;
  created_at?: string;
}

// ─── Department ───────────────────────────────────────────────────────────────

export interface Department {
  id: string;
  name: string;
}

// ─── Printer ──────────────────────────────────────────────────────────────────

export type PrinterStatus = "online" | "offline" | "warning" | "critical" | "idle";

export interface Printer {
  id: string;
  ip_address: string;
  snmp_community: string;
  department_id: string;
  model: string;
  serial_number: string;
  location: string;
  created_at?: string;
  department?: Department;
}

export interface PrinterWithStatus extends Printer {
  status: PrinterStatus;
  latest_snapshot?: PrinterSnapshot;
}

// ─── Printer Snapshot (SNMP data) ─────────────────────────────────────────────

export interface PrinterSnapshot {
  id: string;
  printer_id: string;
  toner_level_black: number;
  toner_level_cyan: number;
  toner_level_magenta: number;
  toner_level_yellow: number;
  page_count_total: number;
  page_count_black: number;
  page_count_color: number;
  status: PrinterStatus;
  snmp_timestamp: string;
}

// ─── Toner Stock ──────────────────────────────────────────────────────────────

export type TonerColor = "black" | "cyan" | "magenta" | "yellow";
export type TonerStatus = "ok" | "low" | "critical" | "out_of_stock";

export interface TonerStock {
  id: string;
  department_id: string;
  model: string;
  color: TonerColor;
  quantity: number;
  min_alert_level: number;
  department?: Department;
}

export interface TonerReplacement {
  id: string;
  printer_id: string;
  toner_stock_id: string;
  replaced_by_user_id: string;
  replacement_date: string;
  printer?: Printer;
  replaced_by?: User;
}

// ─── Print Jobs ───────────────────────────────────────────────────────────────

export interface PrintJob {
  id: string;
  user_id: string;
  printer_id: string;
  page_count_black: number;
  page_count_color: number;
  cost_estimate: number;
  printed_at: string;
  user?: User;
  printer?: Printer;
}

// ─── AI Insights ──────────────────────────────────────────────────────────────

export type InsightType =
  | "waste_detection"
  | "cost_reduction"
  | "esg_analysis"
  | "anomaly_detection"
  | "executive_summary";

export interface AiInsight {
  id: string;
  insight_type: InsightType;
  title: string;
  description: string;
  metadata: Record<string, unknown>;
  generated_at: string;
}

// ─── Reports ──────────────────────────────────────────────────────────────────

export type ReportType = "executive" | "department" | "user" | "environmental";
export type ReportFormat = "pdf" | "csv";

export interface Report {
  id: string;
  report_type: ReportType;
  period_start: string;
  period_end: string;
  format: ReportFormat;
  file_path: string | null;
  generated_by_user_id: string;
  generated_at: string;
  scheduled: boolean;
  generated_by?: User;
}

// ─── Notifications ────────────────────────────────────────────────────────────

export type NotificationType =
  | "toner_low"
  | "toner_critical"
  | "printer_offline"
  | "printer_error"
  | "quota_low"
  | "quota_exceeded";

export interface Notification {
  id: string;
  user_id: string;
  printer_id: string | null;
  type: NotificationType;
  message: string;
  read: boolean;
  generated_at: string;
}

// ─── Audit Logs ───────────────────────────────────────────────────────────────

export interface AuditLog {
  id: string;
  user_id: string;
  action: string;
  entity_type: string;
  entity_id: string;
  details: Record<string, unknown>;
  action_timestamp: string;
  user?: User;
}

// ─── Dashboard KPIs ───────────────────────────────────────────────────────────

export interface DashboardKpis {
  total_cost_month: number;
  total_pages_printed: number;
  trees_preserved: number;
  critical_toners: number;
  total_printers: number;
  printers_online: number;
  printers_offline: number;
}

// ─── UI Utilities ─────────────────────────────────────────────────────────────

export type TrendDirection = "up" | "down" | "neutral";

export interface TrendData {
  direction: TrendDirection;
  value: number;
  label?: string;
}

export interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
  children?: NavItem[];
}

export interface PageMeta {
  title: string;
  description?: string;
}

// ─── ESG Metrics ──────────────────────────────────────────────────────────────

export interface EsgMetrics {
  month: string;           // "YYYY-MM"
  month_label: string;     // "Jan", "Fev", etc.
  trees_preserved: number;
  co2_saved_kg: number;
  paper_saved_kg: number;
  energy_saved_kwh: number;
  pages_printed: number;
}

// ─── Chart / Analytics ────────────────────────────────────────────────────────

export interface MonthlyTrend {
  month: string;           // short label e.g. "Jan"
  pages: number;
  bw_pages: number;
  color_pages: number;
  cost: number;
}

export interface DepartmentUsage {
  department_id: string;
  department_name: string;
  pages_total: number;
  cost_total: number;
  color_percent: number;
  trend: TrendDirection;
  rank: number;
}

export interface UserUsageRanking {
  user_id: string;
  user_name: string;
  department_name: string;
  pages_total: number;
  quota_total: number;
  quota_percent: number;
  cost_total: number;
}

// ─── Table & List ─────────────────────────────────────────────────────────────

export interface PaginationParams {
  page: number;
  limit: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  has_more: boolean;
}

export interface SortParams {
  field: string;
  direction: "asc" | "desc";
}
