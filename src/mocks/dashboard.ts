import type { DashboardKpis, MonthlyTrend, DepartmentUsage, UserUsageRanking } from "@/types";

// ─── KPIs ─────────────────────────────────────────────────────────────────────
// Current month (May 2026, partial — data through May 18).

export const MOCK_DASHBOARD_KPIS: DashboardKpis = {
  total_cost_month: 4820,
  total_pages_printed: 48320,
  trees_preserved: 24.1,
  critical_toners: 3,   // prn-11 (black 5%), prn-19 (cyan 4%), stock-07 qty=1
  total_printers: 20,
  printers_online: 14,  // 13 online + 1 idle (available, not down)
  printers_offline: 2,  // prn-08, prn-14
};

// ─── Monthly Trends ───────────────────────────────────────────────────────────
// 12 months: Jun 2025 → May 2026 (most recent last).
// Seasonal pattern: peak Oct–Nov, dip Dec–Jan (Brazilian calendar).

export const MOCK_MONTHLY_TRENDS: MonthlyTrend[] = [
  { month: "Jun",  pages: 52400,  bw_pages: 37730, color_pages: 14670, cost: 5240  },
  { month: "Jul",  pages: 43100,  bw_pages: 32325, color_pages: 10775, cost: 4310  },
  { month: "Ago",  pages: 55800,  bw_pages: 39060, color_pages: 16740, cost: 5580  },
  { month: "Set",  pages: 61200,  bw_pages: 42840, color_pages: 18360, cost: 6120  },
  { month: "Out",  pages: 68400,  bw_pages: 47880, color_pages: 20520, cost: 6840  },
  { month: "Nov",  pages: 63700,  bw_pages: 44590, color_pages: 19110, cost: 6370  },
  { month: "Dez",  pages: 38500,  bw_pages: 29260, color_pages: 9240,  cost: 3850  },
  { month: "Jan",  pages: 36200,  bw_pages: 27510, color_pages: 8690,  cost: 3620  },
  { month: "Fev",  pages: 50100,  bw_pages: 35070, color_pages: 15030, cost: 5010  },
  { month: "Mar",  pages: 62800,  bw_pages: 43960, color_pages: 18840, cost: 6280  },
  { month: "Abr",  pages: 55300,  bw_pages: 38710, color_pages: 16590, cost: 5530  },
  { month: "Mai",  pages: 48320,  bw_pages: 33824, color_pages: 14496, cost: 4820  },
];

// ─── Department Usage ─────────────────────────────────────────────────────────
// May 2026 ranking, sorted by pages_total descending.

export const MOCK_DEPARTMENT_USAGE: DepartmentUsage[] = [
  {
    department_id: "dept-6",
    department_name: "Operacional",
    pages_total: 12840,
    cost_total: 1284,
    color_percent: 0,
    trend: "up",
    rank: 1,
  },
  {
    department_id: "dept-5",
    department_name: "Comercial",
    pages_total: 11250,
    cost_total: 2362,
    color_percent: 42,
    trend: "up",
    rank: 2,
  },
  {
    department_id: "dept-1",
    department_name: "Financeiro",
    pages_total: 7920,
    cost_total: 1068,
    color_percent: 18,
    trend: "down",
    rank: 3,
  },
  {
    department_id: "dept-4",
    department_name: "Jurídico",
    pages_total: 6140,
    cost_total: 1459,
    color_percent: 35,
    trend: "neutral",
    rank: 4,
  },
  {
    department_id: "dept-8",
    department_name: "Marketing",
    pages_total: 4820,
    cost_total: 1447,
    color_percent: 58,
    trend: "up",
    rank: 5,
  },
  {
    department_id: "dept-3",
    department_name: "Tecnologia da Informação",
    pages_total: 2890,
    cost_total: 289,
    color_percent: 0,
    trend: "down",
    rank: 6,
  },
  {
    department_id: "dept-2",
    department_name: "Recursos Humanos",
    pages_total: 1820,
    cost_total: 487,
    color_percent: 27,
    trend: "neutral",
    rank: 7,
  },
  {
    department_id: "dept-7",
    department_name: "Diretoria",
    pages_total: 640,
    cost_total: 192,
    color_percent: 45,
    trend: "down",
    rank: 8,
  },
];

// ─── User Usage Ranking ───────────────────────────────────────────────────────
// Top 10 users by pages_total this month.

export const MOCK_USER_RANKING: UserUsageRanking[] = [
  {
    user_id: "user-13",
    user_name: "Gustavo Moura",
    department_name: "Operacional",
    pages_total: 552,
    quota_total: 600,
    quota_percent: 92,
    cost_total: 55.2,
  },
  {
    user_id: "user-09",
    user_name: "Bruno Santos",
    department_name: "Operacional",
    pages_total: 480,
    quota_total: 600,
    quota_percent: 80,
    cost_total: 48.0,
  },
  {
    user_id: "user-03",
    user_name: "Carlos Mendes",
    department_name: "Comercial",
    pages_total: 363,
    quota_total: 400,
    quota_percent: 90.8,
    cost_total: 76.2,
  },
  {
    user_id: "user-07",
    user_name: "Rafael Costa",
    department_name: "Comercial",
    pages_total: 310,
    quota_total: 400,
    quota_percent: 77.5,
    cost_total: 65.1,
  },
  {
    user_id: "user-05",
    user_name: "Marcos Oliveira",
    department_name: "Financeiro",
    pages_total: 245,
    quota_total: 300,
    quota_percent: 81.7,
    cost_total: 24.5,
  },
  {
    user_id: "user-12",
    user_name: "Camila Vieira",
    department_name: "Marketing",
    pages_total: 203,
    quota_total: 350,
    quota_percent: 58.0,
    cost_total: 60.9,
  },
  {
    user_id: "user-06",
    user_name: "Júlia Ferreira",
    department_name: "Jurídico",
    pages_total: 198,
    quota_total: 350,
    quota_percent: 56.6,
    cost_total: 47.1,
  },
  {
    user_id: "user-10",
    user_name: "Fernanda Rocha",
    department_name: "Marketing",
    pages_total: 167,
    quota_total: 350,
    quota_percent: 47.7,
    cost_total: 50.1,
  },
  {
    user_id: "user-14",
    user_name: "Isabella Dias",
    department_name: "Jurídico",
    pages_total: 140,
    quota_total: 350,
    quota_percent: 40.0,
    cost_total: 33.3,
  },
  {
    user_id: "user-02",
    user_name: "Ricardo Almeida",
    department_name: "Tecnologia da Informação",
    pages_total: 112,
    quota_total: 500,
    quota_percent: 22.4,
    cost_total: 11.2,
  },
];
