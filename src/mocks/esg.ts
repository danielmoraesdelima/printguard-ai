import type { EsgMetrics } from "@/types";

// ─── ESG Monthly Metrics ──────────────────────────────────────────────────────
// Derived from MOCK_MONTHLY_TRENDS page counts using conversion factors:
//   trees_preserved  = pages / 8333  (1 tree ≈ 8,333 A4 sheets)
//   co2_saved_kg     = pages * 0.0048 (vs. fully digital workflow baseline)
//   paper_saved_kg   = pages * 0.005  (A4 sheet ≈ 5g)
//   energy_saved_kwh = pages * 0.003  (duplex + high-yield toner savings)
//
// Note: "saved" values reflect reductions vs. prior-year baseline,
// not absolute consumption. This is the standard for ESG reporting.

export const MOCK_ESG_METRICS: EsgMetrics[] = [
  {
    month: "2025-06",
    month_label: "Jun",
    pages_printed: 52400,
    trees_preserved: 6.3,
    co2_saved_kg: 251.5,
    paper_saved_kg: 262.0,
    energy_saved_kwh: 157.2,
  },
  {
    month: "2025-07",
    month_label: "Jul",
    pages_printed: 43100,
    trees_preserved: 5.2,
    co2_saved_kg: 206.9,
    paper_saved_kg: 215.5,
    energy_saved_kwh: 129.3,
  },
  {
    month: "2025-08",
    month_label: "Ago",
    pages_printed: 55800,
    trees_preserved: 6.7,
    co2_saved_kg: 267.8,
    paper_saved_kg: 279.0,
    energy_saved_kwh: 167.4,
  },
  {
    month: "2025-09",
    month_label: "Set",
    pages_printed: 61200,
    trees_preserved: 7.3,
    co2_saved_kg: 293.8,
    paper_saved_kg: 306.0,
    energy_saved_kwh: 183.6,
  },
  {
    month: "2025-10",
    month_label: "Out",
    pages_printed: 68400,
    trees_preserved: 8.2,
    co2_saved_kg: 328.3,
    paper_saved_kg: 342.0,
    energy_saved_kwh: 205.2,
  },
  {
    month: "2025-11",
    month_label: "Nov",
    pages_printed: 63700,
    trees_preserved: 7.6,
    co2_saved_kg: 305.8,
    paper_saved_kg: 318.5,
    energy_saved_kwh: 191.1,
  },
  {
    month: "2025-12",
    month_label: "Dez",
    pages_printed: 38500,
    trees_preserved: 4.6,
    co2_saved_kg: 184.8,
    paper_saved_kg: 192.5,
    energy_saved_kwh: 115.5,
  },
  {
    month: "2026-01",
    month_label: "Jan",
    pages_printed: 36200,
    trees_preserved: 4.3,
    co2_saved_kg: 173.8,
    paper_saved_kg: 181.0,
    energy_saved_kwh: 108.6,
  },
  {
    month: "2026-02",
    month_label: "Fev",
    pages_printed: 50100,
    trees_preserved: 6.0,
    co2_saved_kg: 240.5,
    paper_saved_kg: 250.5,
    energy_saved_kwh: 150.3,
  },
  {
    month: "2026-03",
    month_label: "Mar",
    pages_printed: 62800,
    trees_preserved: 7.5,
    co2_saved_kg: 301.4,
    paper_saved_kg: 314.0,
    energy_saved_kwh: 188.4,
  },
  {
    month: "2026-04",
    month_label: "Abr",
    pages_printed: 55300,
    trees_preserved: 6.6,
    co2_saved_kg: 265.4,
    paper_saved_kg: 276.5,
    energy_saved_kwh: 165.9,
  },
  {
    month: "2026-05",
    month_label: "Mai",
    pages_printed: 48320,
    trees_preserved: 5.8,
    co2_saved_kg: 231.9,
    paper_saved_kg: 241.6,
    energy_saved_kwh: 144.9,
  },
];

// ─── YTD ESG Totals (Jan–May 2026) ───────────────────────────────────────────

export const MOCK_ESG_YTD = {
  year: 2026,
  trees_preserved: 30.2,
  co2_saved_kg: 1213.0,
  paper_saved_kg: 1263.6,
  energy_saved_kwh: 757.8,
  pages_printed: 252740,
  target_trees: 40,            // annual ESG target
  target_co2_kg: 1800,
  target_achievement_percent: 75.5,
};
