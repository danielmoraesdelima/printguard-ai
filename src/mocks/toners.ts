import type { TonerStock, TonerReplacement } from "@/types";
import { MOCK_DEPARTMENTS } from "./departments";

const deptMap = Object.fromEntries(MOCK_DEPARTMENTS.map((d) => [d.id, d]));

// ─── Toner Stock ──────────────────────────────────────────────────────────────
// quantity = current units on shelf; min_alert_level = units that trigger alert.

export const MOCK_TONER_STOCK: TonerStock[] = [
  // HP LaserJet Pro M428fdn / M428 series
  {
    id: "stock-01",
    model: "HP CF259A",
    color: "black",
    quantity: 2,
    min_alert_level: 3,
    department_id: "dept-3",
    department: deptMap["dept-3"],
  },
  // HP LaserJet Pro M255dw
  {
    id: "stock-02",
    model: "HP W1350A",
    color: "black",
    quantity: 4,
    min_alert_level: 2,
    department_id: "dept-5",
    department: deptMap["dept-5"],
  },
  // HP Color LaserJet Pro M479fdw — 4 colors
  {
    id: "stock-03",
    model: "HP W2020A",
    color: "black",
    quantity: 1,
    min_alert_level: 2,
    department_id: "dept-4",
    department: deptMap["dept-4"],
  },
  {
    id: "stock-04",
    model: "HP W2021A",
    color: "cyan",
    quantity: 3,
    min_alert_level: 2,
    department_id: "dept-4",
    department: deptMap["dept-4"],
  },
  {
    id: "stock-05",
    model: "HP W2022A",
    color: "yellow",
    quantity: 3,
    min_alert_level: 2,
    department_id: "dept-4",
    department: deptMap["dept-4"],
  },
  {
    id: "stock-06",
    model: "HP W2023A",
    color: "magenta",
    quantity: 2,
    min_alert_level: 2,
    department_id: "dept-4",
    department: deptMap["dept-4"],
  },
  // HP LaserJet Enterprise M507dn
  {
    id: "stock-07",
    model: "HP CF287A",
    color: "black",
    quantity: 1,
    min_alert_level: 2,
    department_id: "dept-6",
    department: deptMap["dept-6"],
  },
  // Epson WorkForce Pro WF-4830 — 4 colors
  {
    id: "stock-08",
    model: "Epson T8651",
    color: "black",
    quantity: 5,
    min_alert_level: 2,
    department_id: "dept-2",
    department: deptMap["dept-2"],
  },
  {
    id: "stock-09",
    model: "Epson T8652",
    color: "cyan",
    quantity: 2,
    min_alert_level: 2,
    department_id: "dept-2",
    department: deptMap["dept-2"],
  },
  {
    id: "stock-10",
    model: "Epson T8653",
    color: "magenta",
    quantity: 4,
    min_alert_level: 2,
    department_id: "dept-2",
    department: deptMap["dept-2"],
  },
  {
    id: "stock-11",
    model: "Epson T8654",
    color: "yellow",
    quantity: 3,
    min_alert_level: 2,
    department_id: "dept-2",
    department: deptMap["dept-2"],
  },
  // Brother MFC-L8900CDW — 4 colors
  {
    id: "stock-12",
    model: "Brother TN-423BK",
    color: "black",
    quantity: 6,
    min_alert_level: 2,
    department_id: "dept-8",
    department: deptMap["dept-8"],
  },
  {
    id: "stock-13",
    model: "Brother TN-423C",
    color: "cyan",
    quantity: 4,
    min_alert_level: 2,
    department_id: "dept-8",
    department: deptMap["dept-8"],
  },
  {
    id: "stock-14",
    model: "Brother TN-423M",
    color: "magenta",
    quantity: 3,
    min_alert_level: 2,
    department_id: "dept-8",
    department: deptMap["dept-8"],
  },
  {
    id: "stock-15",
    model: "Brother TN-423Y",
    color: "yellow",
    quantity: 5,
    min_alert_level: 2,
    department_id: "dept-8",
    department: deptMap["dept-8"],
  },
  // Canon imageRUNNER ADVANCE C5535i — 4 colors
  {
    id: "stock-16",
    model: "Canon 040 BK",
    color: "black",
    quantity: 2,
    min_alert_level: 3,
    department_id: "dept-5",
    department: deptMap["dept-5"],
  },
  {
    id: "stock-17",
    model: "Canon 040 C",
    color: "cyan",
    quantity: 4,
    min_alert_level: 2,
    department_id: "dept-5",
    department: deptMap["dept-5"],
  },
  {
    id: "stock-18",
    model: "Canon 040 M",
    color: "magenta",
    quantity: 3,
    min_alert_level: 2,
    department_id: "dept-5",
    department: deptMap["dept-5"],
  },
  {
    id: "stock-19",
    model: "Canon 040 Y",
    color: "yellow",
    quantity: 4,
    min_alert_level: 2,
    department_id: "dept-5",
    department: deptMap["dept-5"],
  },
  // Samsung ProXpress SL-M4020ND
  {
    id: "stock-20",
    model: "Samsung MLT-D204E",
    color: "black",
    quantity: 7,
    min_alert_level: 3,
    department_id: "dept-6",
    department: deptMap["dept-6"],
  },
];

// ─── Toner Replacements ───────────────────────────────────────────────────────
// 50 events spread across Nov 2025 – Apr 2026.
// Replaced by user-01 (admin) or user-02 (IT manager).

export const MOCK_TONER_REPLACEMENTS: TonerReplacement[] = [
  // ── November 2025 (10 events) ──────────────────────────────────────────────
  { id: "trepl-001", printer_id: "prn-04", toner_stock_id: "stock-07", replaced_by_user_id: "user-02", replacement_date: "2025-11-03T09:15:00Z" },
  { id: "trepl-002", printer_id: "prn-10", toner_stock_id: "stock-16", replaced_by_user_id: "user-02", replacement_date: "2025-11-04T10:30:00Z" },
  { id: "trepl-003", printer_id: "prn-10", toner_stock_id: "stock-17", replaced_by_user_id: "user-02", replacement_date: "2025-11-04T10:45:00Z" },
  { id: "trepl-004", printer_id: "prn-01", toner_stock_id: "stock-01", replaced_by_user_id: "user-02", replacement_date: "2025-11-07T14:00:00Z" },
  { id: "trepl-005", printer_id: "prn-12", toner_stock_id: "stock-20", replaced_by_user_id: "user-01", replacement_date: "2025-11-11T11:20:00Z" },
  { id: "trepl-006", printer_id: "prn-09", toner_stock_id: "stock-03", replaced_by_user_id: "user-02", replacement_date: "2025-11-13T09:00:00Z" },
  { id: "trepl-007", printer_id: "prn-15", toner_stock_id: "stock-16", replaced_by_user_id: "user-02", replacement_date: "2025-11-18T15:30:00Z" },
  { id: "trepl-008", printer_id: "prn-04", toner_stock_id: "stock-07", replaced_by_user_id: "user-02", replacement_date: "2025-11-21T09:45:00Z" },
  { id: "trepl-009", printer_id: "prn-13", toner_stock_id: "stock-20", replaced_by_user_id: "user-01", replacement_date: "2025-11-25T13:15:00Z" },
  { id: "trepl-010", printer_id: "prn-07", toner_stock_id: "stock-08", replaced_by_user_id: "user-02", replacement_date: "2025-11-28T10:00:00Z" },

  // ── December 2025 (6 events) ───────────────────────────────────────────────
  { id: "trepl-011", printer_id: "prn-10", toner_stock_id: "stock-18", replaced_by_user_id: "user-02", replacement_date: "2025-12-02T09:30:00Z" },
  { id: "trepl-012", printer_id: "prn-05", toner_stock_id: "stock-01", replaced_by_user_id: "user-02", replacement_date: "2025-12-05T14:00:00Z" },
  { id: "trepl-013", printer_id: "prn-08", toner_stock_id: "stock-12", replaced_by_user_id: "user-01", replacement_date: "2025-12-09T11:00:00Z" },
  { id: "trepl-014", printer_id: "prn-03", toner_stock_id: "stock-03", replaced_by_user_id: "user-02", replacement_date: "2025-12-12T10:15:00Z" },
  { id: "trepl-015", printer_id: "prn-15", toner_stock_id: "stock-17", replaced_by_user_id: "user-02", replacement_date: "2025-12-17T09:00:00Z" },
  { id: "trepl-016", printer_id: "prn-12", toner_stock_id: "stock-20", replaced_by_user_id: "user-01", replacement_date: "2025-12-22T15:30:00Z" },

  // ── January 2026 (5 events) ────────────────────────────────────────────────
  { id: "trepl-017", printer_id: "prn-04", toner_stock_id: "stock-07", replaced_by_user_id: "user-02", replacement_date: "2026-01-08T10:00:00Z" },
  { id: "trepl-018", printer_id: "prn-10", toner_stock_id: "stock-19", replaced_by_user_id: "user-02", replacement_date: "2026-01-13T09:45:00Z" },
  { id: "trepl-019", printer_id: "prn-17", toner_stock_id: "stock-01", replaced_by_user_id: "user-02", replacement_date: "2026-01-16T14:30:00Z" },
  { id: "trepl-020", printer_id: "prn-09", toner_stock_id: "stock-04", replaced_by_user_id: "user-02", replacement_date: "2026-01-21T11:15:00Z" },
  { id: "trepl-021", printer_id: "prn-20", toner_stock_id: "stock-20", replaced_by_user_id: "user-01", replacement_date: "2026-01-27T10:30:00Z" },

  // ── February 2026 (8 events) ───────────────────────────────────────────────
  { id: "trepl-022", printer_id: "prn-10", toner_stock_id: "stock-16", replaced_by_user_id: "user-02", replacement_date: "2026-02-03T09:00:00Z" },
  { id: "trepl-023", printer_id: "prn-01", toner_stock_id: "stock-01", replaced_by_user_id: "user-02", replacement_date: "2026-02-05T10:45:00Z" },
  { id: "trepl-024", printer_id: "prn-15", toner_stock_id: "stock-18", replaced_by_user_id: "user-02", replacement_date: "2026-02-07T14:00:00Z" },
  { id: "trepl-025", printer_id: "prn-13", toner_stock_id: "stock-20", replaced_by_user_id: "user-01", replacement_date: "2026-02-11T09:15:00Z" },
  { id: "trepl-026", printer_id: "prn-04", toner_stock_id: "stock-07", replaced_by_user_id: "user-02", replacement_date: "2026-02-14T11:30:00Z" },
  { id: "trepl-027", printer_id: "prn-07", toner_stock_id: "stock-09", replaced_by_user_id: "user-02", replacement_date: "2026-02-18T10:00:00Z" },
  { id: "trepl-028", printer_id: "prn-16", toner_stock_id: "stock-12", replaced_by_user_id: "user-01", replacement_date: "2026-02-21T15:00:00Z" },
  { id: "trepl-029", printer_id: "prn-09", toner_stock_id: "stock-05", replaced_by_user_id: "user-02", replacement_date: "2026-02-26T09:30:00Z" },

  // ── March 2026 (11 events) ─────────────────────────────────────────────────
  { id: "trepl-030", printer_id: "prn-10", toner_stock_id: "stock-17", replaced_by_user_id: "user-02", replacement_date: "2026-03-03T09:00:00Z" },
  { id: "trepl-031", printer_id: "prn-04", toner_stock_id: "stock-07", replaced_by_user_id: "user-02", replacement_date: "2026-03-05T10:30:00Z" },
  { id: "trepl-032", printer_id: "prn-12", toner_stock_id: "stock-20", replaced_by_user_id: "user-01", replacement_date: "2026-03-07T11:45:00Z" },
  { id: "trepl-033", printer_id: "prn-05", toner_stock_id: "stock-01", replaced_by_user_id: "user-02", replacement_date: "2026-03-10T09:15:00Z" },
  { id: "trepl-034", printer_id: "prn-15", toner_stock_id: "stock-16", replaced_by_user_id: "user-02", replacement_date: "2026-03-12T14:00:00Z" },
  { id: "trepl-035", printer_id: "prn-03", toner_stock_id: "stock-04", replaced_by_user_id: "user-02", replacement_date: "2026-03-14T10:00:00Z" },
  { id: "trepl-036", printer_id: "prn-10", toner_stock_id: "stock-18", replaced_by_user_id: "user-02", replacement_date: "2026-03-18T09:30:00Z" },
  { id: "trepl-037", printer_id: "prn-20", toner_stock_id: "stock-20", replaced_by_user_id: "user-01", replacement_date: "2026-03-20T15:15:00Z" },
  { id: "trepl-038", printer_id: "prn-08", toner_stock_id: "stock-13", replaced_by_user_id: "user-01", replacement_date: "2026-03-24T11:00:00Z" },
  { id: "trepl-039", printer_id: "prn-01", toner_stock_id: "stock-01", replaced_by_user_id: "user-02", replacement_date: "2026-03-27T10:45:00Z" },
  { id: "trepl-040", printer_id: "prn-09", toner_stock_id: "stock-06", replaced_by_user_id: "user-02", replacement_date: "2026-03-31T09:00:00Z" },

  // ── April 2026 (10 events) ─────────────────────────────────────────────────
  { id: "trepl-041", printer_id: "prn-10", toner_stock_id: "stock-16", replaced_by_user_id: "user-02", replacement_date: "2026-04-02T10:00:00Z" },
  { id: "trepl-042", printer_id: "prn-04", toner_stock_id: "stock-07", replaced_by_user_id: "user-02", replacement_date: "2026-04-04T09:30:00Z" },
  { id: "trepl-043", printer_id: "prn-13", toner_stock_id: "stock-20", replaced_by_user_id: "user-01", replacement_date: "2026-04-08T11:15:00Z" },
  { id: "trepl-044", printer_id: "prn-17", toner_stock_id: "stock-01", replaced_by_user_id: "user-02", replacement_date: "2026-04-10T14:45:00Z" },
  { id: "trepl-045", printer_id: "prn-15", toner_stock_id: "stock-19", replaced_by_user_id: "user-02", replacement_date: "2026-04-14T09:00:00Z" },
  { id: "trepl-046", printer_id: "prn-18", toner_stock_id: "stock-08", replaced_by_user_id: "user-02", replacement_date: "2026-04-16T10:30:00Z" },
  { id: "trepl-047", printer_id: "prn-10", toner_stock_id: "stock-19", replaced_by_user_id: "user-02", replacement_date: "2026-04-22T09:45:00Z" },
  { id: "trepl-048", printer_id: "prn-12", toner_stock_id: "stock-20", replaced_by_user_id: "user-01", replacement_date: "2026-04-24T13:00:00Z" },
  { id: "trepl-049", printer_id: "prn-09", toner_stock_id: "stock-03", replaced_by_user_id: "user-02", replacement_date: "2026-04-28T11:30:00Z" },
  { id: "trepl-050", printer_id: "prn-16", toner_stock_id: "stock-14", replaced_by_user_id: "user-01", replacement_date: "2026-04-30T15:00:00Z" },
];
