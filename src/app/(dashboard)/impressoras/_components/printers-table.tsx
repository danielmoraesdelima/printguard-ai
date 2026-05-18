"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  X,
  ChevronRight,
  Wifi,
  WifiOff,
  AlertTriangle,
  AlertCircle,
  Clock,
  Circle,
} from "lucide-react";
import { cn, formatRelativeTime } from "@/lib/utils";
import { MOCK_PRINTERS, MOCK_DEPARTMENTS } from "@/mocks";
import type { PrinterWithStatus, PrinterStatus, PrinterSnapshot } from "@/types";

// ─── Health score ─────────────────────────────────────────────────────────────

export function computeHealthScore(printer: PrinterWithStatus): number {
  const snap = printer.latest_snapshot;
  let score = 100;

  if (printer.status === "offline") score -= 45;
  else if (printer.status === "critical") score -= 35;
  else if (printer.status === "warning") score -= 15;

  if (!snap) return Math.max(0, score);

  const bk = snap.toner_level_black;
  if (bk <= 5) score -= 20;
  else if (bk <= 10) score -= 12;
  else if (bk <= 20) score -= 6;
  else if (bk <= 30) score -= 2;

  const isColor = snap.toner_level_cyan > 0 || snap.toner_level_magenta > 0;
  if (isColor) {
    for (const c of [snap.toner_level_cyan, snap.toner_level_magenta, snap.toner_level_yellow]) {
      if (c <= 5) score -= 15;
      else if (c <= 10) score -= 8;
      else if (c <= 20) score -= 3;
    }
  }

  const pages = snap.page_count_total;
  if (pages > 150_000) score -= 5;
  else if (pages > 100_000) score -= 3;

  return Math.max(0, Math.min(100, score));
}

// ─── Config maps ──────────────────────────────────────────────────────────────

const STATUS_CONFIG: Record<
  PrinterStatus,
  { label: string; dot: string; pulse?: boolean; Icon: React.ComponentType<{ className?: string }> }
> = {
  online: { label: "Online", dot: "bg-emerald-500", pulse: true, Icon: Wifi },
  idle: { label: "Inativo", dot: "bg-blue-400", Icon: Clock },
  warning: { label: "Atenção", dot: "bg-amber-500", pulse: true, Icon: AlertCircle },
  critical: { label: "Crítico", dot: "bg-red-500", pulse: true, Icon: AlertTriangle },
  offline: { label: "Offline", dot: "bg-zinc-500", Icon: WifiOff },
};

function healthBadge(score: number): { label: string; className: string } {
  if (score >= 85) return { label: `${score}`, className: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20" };
  if (score >= 70) return { label: `${score}`, className: "bg-blue-500/15 text-blue-400 border-blue-500/20" };
  if (score >= 50) return { label: `${score}`, className: "bg-amber-500/15 text-amber-400 border-amber-500/20" };
  return { label: `${score}`, className: "bg-red-500/15 text-red-400 border-red-500/20" };
}

// ─── Toner mini-display ───────────────────────────────────────────────────────

function tonerColor(level: number): string {
  if (level <= 10) return "text-destructive";
  if (level <= 20) return "text-orange-400";
  if (level <= 35) return "text-amber-400";
  return "text-muted-foreground";
}

function TonerDisplay({ snap }: { snap: PrinterSnapshot }) {
  const isColor = snap.toner_level_cyan > 0 || snap.toner_level_magenta > 0;

  if (!isColor) {
    return (
      <div className="flex items-center gap-1.5">
        <span className="text-[10px] text-muted-foreground/60 font-medium">K</span>
        <div className="w-16 h-1.5 rounded-full bg-muted/50 overflow-hidden">
          <div
            className={cn(
              "h-full rounded-full",
              snap.toner_level_black <= 10
                ? "bg-destructive"
                : snap.toner_level_black <= 25
                  ? "bg-amber-500"
                  : "bg-foreground/40",
            )}
            style={{ width: `${snap.toner_level_black}%` }}
          />
        </div>
        <span className={cn("text-[11px] tabular-nums font-medium w-7 text-right", tonerColor(snap.toner_level_black))}>
          {snap.toner_level_black}%
        </span>
      </div>
    );
  }

  const toners = [
    { key: "K", value: snap.toner_level_black, bar: "bg-foreground/40", alert: "bg-destructive" },
    { key: "C", value: snap.toner_level_cyan, bar: "bg-cyan-500", alert: "bg-destructive" },
    { key: "M", value: snap.toner_level_magenta, bar: "bg-pink-500", alert: "bg-destructive" },
    { key: "Y", value: snap.toner_level_yellow, bar: "bg-yellow-500", alert: "bg-destructive" },
  ];

  return (
    <div className="flex flex-col gap-0.5">
      {toners.map((t) => (
        <div key={t.key} className="flex items-center gap-1">
          <span className="text-[9px] text-muted-foreground/50 font-medium w-3">{t.key}</span>
          <div className="w-12 h-1 rounded-full bg-muted/50 overflow-hidden">
            <div
              className={cn("h-full rounded-full", t.value <= 10 ? t.alert : t.bar)}
              style={{ width: `${t.value}%` }}
            />
          </div>
          <span className={cn("text-[10px] tabular-nums font-medium w-6 text-right", tonerColor(t.value))}>
            {t.value}
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── Status dot ───────────────────────────────────────────────────────────────

function StatusDot({ status }: { status: PrinterStatus }) {
  const cfg = STATUS_CONFIG[status];
  return (
    <span className="relative flex size-2 shrink-0">
      {cfg.pulse && (
        <span
          className={cn(
            "absolute inline-flex h-full w-full rounded-full opacity-60 animate-ping",
            cfg.dot,
          )}
        />
      )}
      <span className={cn("relative inline-flex size-2 rounded-full", cfg.dot)} />
    </span>
  );
}

// ─── Filters ─────────────────────────────────────────────────────────────────

type StatusFilter = PrinterStatus | "all";

const STATUS_FILTERS: { key: StatusFilter; label: string }[] = [
  { key: "all", label: "Todos" },
  { key: "online", label: "Online" },
  { key: "idle", label: "Inativo" },
  { key: "warning", label: "Atenção" },
  { key: "critical", label: "Crítico" },
  { key: "offline", label: "Offline" },
];

const STATUS_SORT_ORDER: Record<PrinterStatus, number> = {
  critical: 0,
  warning: 1,
  offline: 2,
  online: 3,
  idle: 4,
};

// ─── Table component ──────────────────────────────────────────────────────────

export function PrintersTable() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [deptFilter, setDeptFilter] = useState("all");

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return MOCK_PRINTERS.filter((p) => {
      const matchSearch =
        !q ||
        p.model.toLowerCase().includes(q) ||
        p.id.includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.ip_address.includes(q) ||
        (p.department?.name.toLowerCase().includes(q) ?? false);

      const matchStatus = statusFilter === "all" || p.status === statusFilter;
      const matchDept = deptFilter === "all" || p.department_id === deptFilter;

      return matchSearch && matchStatus && matchDept;
    }).sort(
      (a, b) =>
        (STATUS_SORT_ORDER[a.status] ?? 99) - (STATUS_SORT_ORDER[b.status] ?? 99),
    );
  }, [search, statusFilter, deptFilter]);

  return (
    <div className="flex flex-col gap-4">
      {/* Search + Status filters */}
      <div className="flex flex-col gap-3">
        {/* Search bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground/60" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por modelo, IP, setor ou localização…"
            className="w-full h-9 pl-9 pr-9 text-sm bg-muted/30 border border-border/40 rounded-lg outline-none focus:border-primary/40 focus:bg-muted/50 transition-colors text-foreground placeholder:text-muted-foreground/60"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground/60 hover:text-foreground transition-colors"
            >
              <X className="size-3.5" />
            </button>
          )}
        </div>

        {/* Status pills */}
        <div className="flex flex-wrap gap-1.5">
          {STATUS_FILTERS.map((f) => {
            const count =
              f.key === "all"
                ? MOCK_PRINTERS.length
                : MOCK_PRINTERS.filter((p) => p.status === f.key).length;
            return (
              <button
                key={f.key}
                onClick={() => setStatusFilter(f.key)}
                className={cn(
                  "flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors",
                  statusFilter === f.key
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted/40 text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                {f.key !== "all" && <StatusDot status={f.key as PrinterStatus} />}
                {f.label}
                <span
                  className={cn(
                    "tabular-nums",
                    statusFilter === f.key
                      ? "text-primary-foreground/70"
                      : "text-muted-foreground/50",
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Department pills */}
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => setDeptFilter("all")}
            className={cn(
              "rounded-full px-3 py-1 text-xs font-medium transition-colors",
              deptFilter === "all"
                ? "bg-foreground/10 text-foreground border border-border/60"
                : "bg-muted/30 text-muted-foreground hover:bg-muted/60 hover:text-foreground",
            )}
          >
            Todos os setores
          </button>
          {MOCK_DEPARTMENTS.map((d) => (
            <button
              key={d.id}
              onClick={() => setDeptFilter(d.id)}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium transition-colors",
                deptFilter === d.id
                  ? "bg-foreground/10 text-foreground border border-border/60"
                  : "bg-muted/30 text-muted-foreground hover:bg-muted/60 hover:text-foreground",
              )}
            >
              {d.name}
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      {(search || statusFilter !== "all" || deptFilter !== "all") && (
        <p className="text-xs text-muted-foreground">
          {filtered.length} impressora{filtered.length !== 1 ? "s" : ""} encontrada
          {filtered.length !== 1 ? "s" : ""}
          {search && (
            <> para <span className="font-medium text-foreground">&quot;{search}&quot;</span></>
          )}
        </p>
      )}

      {/* Table header */}
      <div className="hidden lg:grid grid-cols-[20px_1fr_120px_140px_120px_60px_90px_32px] gap-3 px-4 pb-1 border-b border-border/30">
        {["", "Impressora", "Setor", "Localização", "Toner", "Saúde", "Última leitura", ""].map(
          (h, i) => (
            <span key={`hdr-${i}`} className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground/60">
              {h}
            </span>
          ),
        )}
      </div>

      {/* Rows */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <Circle className="size-8 text-muted-foreground/30 mb-3" />
          <p className="text-sm font-medium text-foreground">Nenhuma impressora encontrada</p>
          <p className="text-xs text-muted-foreground mt-1">
            Tente ajustar os filtros ou o termo de busca
          </p>
          <button
            onClick={() => {
              setSearch("");
              setStatusFilter("all");
              setDeptFilter("all");
            }}
            className="text-xs text-primary hover:underline mt-3"
          >
            Limpar filtros
          </button>
        </div>
      ) : (
        <div className="flex flex-col divide-y divide-border/30">
          {filtered.map((printer) => (
            <PrinterRow key={printer.id} printer={printer} />
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Single row ───────────────────────────────────────────────────────────────

function PrinterRow({ printer }: { printer: PrinterWithStatus }) {
  const snap = printer.latest_snapshot;
  const health = computeHealthScore(printer);
  const badge = healthBadge(health);
  const statusCfg = STATUS_CONFIG[printer.status];
  const lastSeen = snap
    ? formatRelativeTime(snap.snmp_timestamp)
    : "—";


  return (
    <Link
      href={`/impressoras/${printer.id}`}
      className="group flex flex-col gap-3 px-4 py-3.5 hover:bg-muted/20 transition-colors cursor-pointer lg:grid lg:grid-cols-[20px_1fr_120px_140px_120px_60px_90px_32px] lg:items-center lg:gap-3"
    >
      {/* Status dot */}
      <div className="hidden lg:flex items-center">
        <StatusDot status={printer.status} />
      </div>

      {/* Printer name + ID */}
      <div className="flex flex-col gap-0.5 min-w-0">
        <div className="flex items-center gap-2">
          <span className="lg:hidden">
            <StatusDot status={printer.status} />
          </span>
          <span className="text-sm font-semibold text-foreground truncate">{printer.model}</span>
          <span
            className={cn(
              "lg:hidden text-[10px] font-semibold px-1.5 py-0.5 rounded-full border",
              badge.className,
            )}
          >
            {badge.label}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] text-muted-foreground/70 font-mono">{printer.id}</span>
          <span
            className={cn(
              "lg:hidden text-[10px] font-medium",
              printer.status === "critical"
                ? "text-destructive"
                : printer.status === "warning"
                  ? "text-amber-400"
                  : printer.status === "offline"
                    ? "text-muted-foreground"
                    : "text-emerald-500",
            )}
          >
            {statusCfg.label}
          </span>
        </div>
      </div>

      {/* Department */}
      <div className="hidden lg:block">
        <span className="text-xs text-muted-foreground truncate">
          {printer.department?.name ?? "—"}
        </span>
      </div>

      {/* Location */}
      <div className="hidden lg:block">
        <span className="text-xs text-muted-foreground/70 truncate block">
          {printer.location}
        </span>
      </div>

      {/* Toner */}
      <div className="flex items-center gap-2">
        {/* Mobile: show dept + location */}
        <div className="lg:hidden flex flex-col gap-0.5 text-xs text-muted-foreground">
          <span>{printer.department?.name}</span>
          <span className="text-muted-foreground/60">{printer.location}</span>
        </div>
        {snap ? (
          <div className="lg:block hidden">
            <TonerDisplay snap={snap} />
          </div>
        ) : (
          <span className="text-xs text-muted-foreground/50">—</span>
        )}
      </div>

      {/* Mobile: toner below */}
      {snap && (
        <div className="lg:hidden">
          <TonerDisplay snap={snap} />
        </div>
      )}

      {/* Health badge */}
      <div className="hidden lg:flex items-center">
        <span
          className={cn(
            "text-[11px] font-bold tabular-nums px-2 py-0.5 rounded-full border",
            badge.className,
          )}
        >
          {badge.label}
        </span>
      </div>

      {/* Last seen */}
      <div className="hidden lg:flex items-center gap-1 text-[11px] text-muted-foreground/60">
        <Clock className="size-3 shrink-0" />
        <span className="truncate" suppressHydrationWarning>{lastSeen}</span>
      </div>

      {/* Chevron */}
      <div className="hidden lg:flex items-center justify-center">
        <ChevronRight className="size-4 text-muted-foreground/40 group-hover:text-muted-foreground transition-colors" />
      </div>
    </Link>
  );
}
