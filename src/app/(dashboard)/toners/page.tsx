import type { Metadata } from "next";
import {
  Package,
  Plus,
  Bell,
  AlertTriangle,
  RefreshCw,
  BarChart3,
  ChevronRight,
  ShieldAlert,
  CheckCircle2,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard, StatCardGrid } from "@/components/shared/stat-card";
import { DataCard } from "@/components/shared/data-card";
import { ChartWrapper } from "@/components/shared/chart-wrapper";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  MOCK_TONER_STOCK,
  MOCK_TONER_REPLACEMENTS,
  MOCK_USERS,
} from "@/mocks";
import { cn, formatDate } from "@/lib/utils";
import type { TonerColor, TonerStatus } from "@/types";
import { TonerInventoryTable, type InventoryRow } from "./_components/toner-inventory-table";
import { TonerConsumptionChart } from "./_components/toner-consumption-chart";

export const metadata: Metadata = {
  title: "Estoque de Toners",
};

// ─── Static config ─────────────────────────────────────────────────────────────

const SUPPLIER_MAP: Record<string, string> = {
  HP: "HP Brasil",
  Epson: "Epson",
  Brother: "Brother",
  Canon: "Canon",
  Samsung: "Samsung",
};

const COLOR_CONFIG: Record<TonerColor, { label: string; bg: string }> = {
  black: { label: "Preto", bg: "bg-zinc-700 ring-1 ring-zinc-500/60" },
  cyan: { label: "Ciano", bg: "bg-cyan-500 ring-1 ring-white/10" },
  magenta: { label: "Magenta", bg: "bg-pink-500 ring-1 ring-white/10" },
  yellow: { label: "Amarelo", bg: "bg-yellow-500 ring-1 ring-white/10" },
};

function getStockStatus(qty: number, min: number): TonerStatus {
  if (qty === 0) return "out_of_stock";
  if (qty < min) return "critical";
  if (qty === min) return "low";
  return "ok";
}

function getSupplier(model: string): string {
  const brand = model.split(" ")[0];
  return SUPPLIER_MAP[brand] ?? "Fornecedor";
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function TonersPage() {
  // ── KPI derivations ──────────────────────────────────────────────────────

  const totalStock = MOCK_TONER_STOCK.reduce((sum, s) => sum + s.quantity, 0);
  const totalModels = MOCK_TONER_STOCK.length;

  const criticalItems = MOCK_TONER_STOCK.filter(
    (s) => s.quantity < s.min_alert_level,
  );
  const lowItems = MOCK_TONER_STOCK.filter(
    (s) => s.quantity === s.min_alert_level,
  );

  const replacementsThisMonth = MOCK_TONER_REPLACEMENTS.filter((r) =>
    r.replacement_date.startsWith("2026-04"),
  ).length;

  const prevMonthReplacements = MOCK_TONER_REPLACEMENTS.filter((r) =>
    r.replacement_date.startsWith("2026-03"),
  ).length;

  const replacementDelta =
    prevMonthReplacements > 0
      ? ((replacementsThisMonth - prevMonthReplacements) /
          prevMonthReplacements) *
        100
      : 0;

  // ── Stock health score ───────────────────────────────────────────────────

  const healthyCount = MOCK_TONER_STOCK.length - criticalItems.length - lowItems.length;
  const healthPercent = Math.round((healthyCount / MOCK_TONER_STOCK.length) * 100);

  // ── Inventory rows ───────────────────────────────────────────────────────

  const inventoryRows: InventoryRow[] = MOCK_TONER_STOCK.map((stock) => ({
    ...stock,
    status: getStockStatus(stock.quantity, stock.min_alert_level),
    supplier: getSupplier(stock.model),
    colorConfig: COLOR_CONFIG[stock.color],
  }));

  // ── Monthly consumption data ─────────────────────────────────────────────

  const monthlyData = [
    { month: "Nov", replacements: 10, label: "Nov/25" },
    { month: "Dez", replacements: 6, label: "Dez/25" },
    { month: "Jan", replacements: 5, label: "Jan/26" },
    { month: "Fev", replacements: 8, label: "Fev/26" },
    { month: "Mar", replacements: 11, label: "Mar/26" },
    { month: "Abr", replacements: 10, label: "Abr/26" },
  ];

  // ── Department usage ─────────────────────────────────────────────────────

  const deptStockMap = new Map<
    string,
    {
      name: string;
      totalQty: number;
      models: number;
      criticalCount: number;
      lowCount: number;
    }
  >();

  for (const stock of MOCK_TONER_STOCK) {
    const deptName = stock.department?.name ?? "Desconhecido";
    const entry = deptStockMap.get(stock.department_id) ?? {
      name: deptName,
      totalQty: 0,
      models: 0,
      criticalCount: 0,
      lowCount: 0,
    };
    entry.models += 1;
    entry.totalQty += stock.quantity;
    if (stock.quantity < stock.min_alert_level) entry.criticalCount += 1;
    else if (stock.quantity === stock.min_alert_level) entry.lowCount += 1;
    deptStockMap.set(stock.department_id, entry);
  }

  const deptUsage = Array.from(deptStockMap.values()).sort(
    (a, b) => b.totalQty - a.totalQty,
  );
  const maxDeptQty = Math.max(...deptUsage.map((d) => d.totalQty));

  // ── Replacement history ──────────────────────────────────────────────────

  const userMap = Object.fromEntries(MOCK_USERS.map((u) => [u.id, u]));
  const stockMap = Object.fromEntries(MOCK_TONER_STOCK.map((s) => [s.id, s]));

  const recentReplacements = [...MOCK_TONER_REPLACEMENTS]
    .sort(
      (a, b) =>
        new Date(b.replacement_date).getTime() -
        new Date(a.replacement_date).getTime(),
    )
    .slice(0, 10)
    .map((r) => ({
      ...r,
      user: userMap[r.replaced_by_user_id],
      stock: stockMap[r.toner_stock_id],
    }));

  // ── Brand breakdown ──────────────────────────────────────────────────────

  const brandMap = new Map<string, { count: number; units: number }>();
  for (const stock of MOCK_TONER_STOCK) {
    const brand = stock.model.split(" ")[0];
    const entry = brandMap.get(brand) ?? { count: 0, units: 0 };
    entry.count += 1;
    entry.units += stock.quantity;
    brandMap.set(brand, entry);
  }
  const brandBreakdown = Array.from(brandMap.entries())
    .map(([brand, stats]) => ({ brand, ...stats }))
    .sort((a, b) => b.units - a.units);

  // ─────────────────────────────────────────────────────────────────────────

  return (
    <>
      {/* ── Header ──────────────────────────────────────────────────────── */}
      <PageHeader
        title="Controle de Estoque de Toners"
        description="Gerenciamento do estoque por setor, modelos e histórico de reposições"
      >
        <Button size="sm" variant="outline" className="gap-1.5">
          <Bell className="size-3.5" />
          Configurar Alertas
        </Button>
        <Button size="sm" className="gap-1.5">
          <Plus className="size-3.5" />
          Registrar Entrada
        </Button>
      </PageHeader>

      {/* ── KPI cards ───────────────────────────────────────────────────── */}
      <StatCardGrid columns={4}>
        <StatCard
          label="Total em Estoque"
          value={totalStock}
          icon={Package}
          description={`${totalModels} modelos cadastrados`}
        />

        <StatCard
          label="Nível Crítico"
          value={criticalItems.length}
          icon={ShieldAlert}
          iconClassName="bg-destructive/10"
          valueClassName={criticalItems.length > 0 ? "text-destructive" : undefined}
          description="abaixo do mínimo exigido"
        />

        <StatCard
          label="Alerta Baixo"
          value={lowItems.length}
          icon={AlertTriangle}
          iconClassName="bg-amber-500/10"
          valueClassName={lowItems.length > 0 ? "text-amber-500" : undefined}
          description="no limite de alerta"
        />

        <StatCard
          label="Reposições — Abr/26"
          value={replacementsThisMonth}
          icon={RefreshCw}
          description="trocas realizadas no mês"
          trend={
            replacementDelta !== 0
              ? {
                  direction: replacementDelta < 0 ? "down" : "up",
                  value: Math.abs(replacementDelta),
                  label: "vs março",
                }
              : undefined
          }
        />
      </StatCardGrid>

      {/* ── Critical alerts banner ───────────────────────────────────────── */}
      {criticalItems.length > 0 && (
        <div className="rounded-lg border border-destructive/30 bg-destructive/[0.06] p-4">
          <div className="flex items-start gap-3">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-destructive/15 mt-0.5">
              <AlertTriangle className="size-4 text-destructive" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-destructive leading-tight">
                {criticalItems.length}{" "}
                {criticalItems.length === 1
                  ? "toner abaixo"
                  : "toners abaixo"}{" "}
                do nível mínimo — reposição urgente
              </p>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {criticalItems.map((item) => (
                  <span
                    key={item.id}
                    className="inline-flex items-center gap-1.5 rounded-md border border-destructive/25 bg-destructive/10 px-2 py-0.5 text-xs text-destructive"
                  >
                    <span
                      className={cn(
                        "size-1.5 rounded-full shrink-0",
                        COLOR_CONFIG[item.color].bg,
                      )}
                    />
                    {item.model}
                    <span className="text-destructive/60 mx-0.5">·</span>
                    {item.department?.name}
                    <span className="font-semibold ml-0.5">
                      {item.quantity} un.
                    </span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Main grid: inventory + side panels ──────────────────────────── */}
      <div className="grid gap-4 lg:grid-cols-3">
        {/* Inventory table */}
        <div className="lg:col-span-2">
          <DataCard
            title="Inventário de Toners"
            description="Estoque atual por modelo, cor e setor"
            action={
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-[10px] h-5 font-normal">
                  {MOCK_TONER_STOCK.length} modelos
                </Badge>
              </div>
            }
          >
            <TonerInventoryTable rows={inventoryRows} />
          </DataCard>
        </div>

        {/* Right column */}
        <div className="flex flex-col gap-4">
          {/* Monthly consumption chart */}
          <ChartWrapper
            title="Consumo Mensal"
            description="Reposições realizadas · Nov/25 – Abr/26"
            height={200}
            action={
              <BarChart3 className="size-3.5 text-muted-foreground" />
            }
          >
            <TonerConsumptionChart data={monthlyData} />
          </ChartWrapper>

          {/* Stock health */}
          <DataCard
            title="Saúde do Estoque"
            description="Distribuição por status"
          >
            <div className="space-y-2.5">
              {[
                {
                  label: "OK",
                  count: healthyCount,
                  total: totalModels,
                  color: "bg-emerald-500/70",
                  textColor: "text-emerald-500",
                },
                {
                  label: "Baixo",
                  count: lowItems.length,
                  total: totalModels,
                  color: "bg-amber-500",
                  textColor: "text-amber-500",
                },
                {
                  label: "Crítico",
                  count: criticalItems.length,
                  total: totalModels,
                  color: "bg-destructive",
                  textColor: "text-destructive",
                },
              ].map((row) => (
                <div key={row.label} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">{row.label}</span>
                    <span className={cn("font-mono font-semibold", row.textColor)}>
                      {row.count}
                      <span className="text-muted-foreground font-normal ml-1">
                        / {row.total}
                      </span>
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-muted/50 overflow-hidden">
                    <div
                      className={cn("h-full rounded-full", row.color)}
                      style={{
                        width: `${row.total > 0 ? (row.count / row.total) * 100 : 0}%`,
                      }}
                    />
                  </div>
                </div>
              ))}

              <div className="pt-1 border-t border-border/40 flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Saúde geral</span>
                <span
                  className={cn(
                    "font-semibold",
                    healthPercent >= 80
                      ? "text-emerald-500"
                      : healthPercent >= 60
                        ? "text-amber-500"
                        : "text-destructive",
                  )}
                >
                  {healthPercent}%
                </span>
              </div>
            </div>
          </DataCard>

          {/* Brand breakdown */}
          <DataCard
            title="Por Fabricante"
            description="Unidades em estoque"
          >
            <div className="space-y-2.5">
              {brandBreakdown.map((b) => (
                <div
                  key={b.brand}
                  className="flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-foreground w-16">
                      {b.brand}
                    </span>
                    <span className="text-muted-foreground">
                      {b.count} modelo{b.count !== 1 ? "s" : ""}
                    </span>
                  </div>
                  <span className="font-mono font-medium text-foreground tabular-nums">
                    {b.units} un.
                  </span>
                </div>
              ))}
            </div>
          </DataCard>
        </div>
      </div>

      {/* ── Department usage ──────────────────────────────────────────────── */}
      <DataCard
        title="Estoque por Setor"
        description="Distribuição de unidades e modelos por departamento"
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {deptUsage.map((dept) => {
            const barWidth = Math.max(
              4,
              (dept.totalQty / maxDeptQty) * 100,
            );

            return (
              <div
                key={dept.name}
                className={cn(
                  "rounded-lg border p-3 space-y-2.5 transition-colors",
                  dept.criticalCount > 0
                    ? "border-destructive/25 bg-destructive/[0.03]"
                    : dept.lowCount > 0
                      ? "border-amber-500/20 bg-amber-500/[0.03]"
                      : "border-border/50 bg-muted/20",
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs font-medium text-foreground leading-tight">
                    {dept.name}
                  </span>
                  {dept.criticalCount > 0 ? (
                    <Badge
                      variant="outline"
                      className="text-[10px] h-4 border-destructive/30 text-destructive shrink-0 px-1.5"
                    >
                      {dept.criticalCount} crítico
                    </Badge>
                  ) : dept.lowCount > 0 ? (
                    <Badge
                      variant="outline"
                      className="text-[10px] h-4 border-amber-500/30 text-amber-500 shrink-0 px-1.5"
                    >
                      {dept.lowCount} baixo
                    </Badge>
                  ) : (
                    <CheckCircle2 className="size-3.5 text-emerald-500 shrink-0 mt-0.5" />
                  )}
                </div>

                {/* Bar */}
                <div className="h-1.5 w-full rounded-full bg-muted/50 overflow-hidden">
                  <div
                    className={cn(
                      "h-full rounded-full",
                      dept.criticalCount > 0
                        ? "bg-destructive/70"
                        : dept.lowCount > 0
                          ? "bg-amber-500/70"
                          : "bg-primary/60",
                    )}
                    style={{ width: `${barWidth}%` }}
                  />
                </div>

                <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                  <span>{dept.models} modelo{dept.models !== 1 ? "s" : ""}</span>
                  <span className="font-mono font-medium text-foreground">
                    {dept.totalQty} un.
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </DataCard>

      {/* ── Replacement history ───────────────────────────────────────────── */}
      <DataCard
        title="Histórico de Reposições"
        description="Últimas trocas de toner registradas no sistema"
        action={
          <Button variant="ghost" size="sm" className="h-7 text-xs gap-1 -mr-1">
            Ver todos
            <ChevronRight className="size-3" />
          </Button>
        }
        noPadding
      >
        <div className="divide-y divide-border/50">
          {recentReplacements.map((r) => {
            const stock = r.stock;
            const colorCfg = stock ? COLOR_CONFIG[stock.color] : null;

            return (
              <div
                key={r.id}
                className="flex items-center gap-3 px-6 py-3 text-xs hover:bg-muted/20 transition-colors"
              >
                {/* Color dot */}
                <span
                  className={cn(
                    "size-2.5 rounded-full shrink-0",
                    colorCfg?.bg ?? "bg-zinc-600",
                  )}
                />

                {/* Model info */}
                <div className="flex-1 min-w-0">
                  <span className="font-medium text-foreground">
                    {stock?.model ?? r.toner_stock_id}
                  </span>
                  {stock?.color && (
                    <span className="text-muted-foreground ml-1.5">
                      · {COLOR_CONFIG[stock.color].label}
                    </span>
                  )}
                </div>

                {/* Department */}
                <span className="text-muted-foreground hidden sm:block shrink-0 w-36 truncate">
                  {stock?.department?.name ?? "—"}
                </span>

                {/* Printer ID badge */}
                <span className="hidden md:block text-muted-foreground/60 font-mono shrink-0">
                  {r.printer_id}
                </span>

                {/* Technician */}
                <span className="text-muted-foreground hidden lg:block shrink-0 w-32 truncate text-right">
                  {r.user?.name ?? r.replaced_by_user_id}
                </span>

                {/* Date */}
                <span className="text-muted-foreground tabular-nums shrink-0">
                  {formatDate(r.replacement_date)}
                </span>
              </div>
            );
          })}
        </div>
      </DataCard>
    </>
  );
}
