// ─── PrintGuard AI — Centralized Mock Data ────────────────────────────────────
//
// Usage:
//   import { MOCK_PRINTERS, MOCK_DASHBOARD_KPIS } from "@/mocks";
//
// Migration path to Supabase:
//   Replace each MOCK_* constant with a typed async fetch function
//   that returns the same shape. UI components stay untouched.
//
// Modules:
//   departments  → MOCK_DEPARTMENTS, MOCK_USERS
//   printers     → MOCK_PRINTERS, MOCK_SNAPSHOTS
//   toners       → MOCK_TONER_STOCK, MOCK_TONER_REPLACEMENTS
//   dashboard    → MOCK_DASHBOARD_KPIS, MOCK_MONTHLY_TRENDS,
//                  MOCK_DEPARTMENT_USAGE, MOCK_USER_RANKING
//   esg          → MOCK_ESG_METRICS, MOCK_ESG_YTD
//   ai-insights  → MOCK_AI_INSIGHTS
//   reports      → MOCK_REPORTS
//   notifications → MOCK_NOTIFICATIONS

export { MOCK_DEPARTMENTS, MOCK_USERS } from "./departments";

export { MOCK_PRINTERS, MOCK_SNAPSHOTS } from "./printers";

export { MOCK_TONER_STOCK, MOCK_TONER_REPLACEMENTS } from "./toners";

export {
  MOCK_DASHBOARD_KPIS,
  MOCK_MONTHLY_TRENDS,
  MOCK_DEPARTMENT_USAGE,
  MOCK_USER_RANKING,
} from "./dashboard";

export { MOCK_ESG_METRICS, MOCK_ESG_YTD } from "./esg";

export { MOCK_AI_INSIGHTS } from "./ai-insights";

export { MOCK_REPORTS } from "./reports";

export { MOCK_NOTIFICATIONS } from "./notifications";
