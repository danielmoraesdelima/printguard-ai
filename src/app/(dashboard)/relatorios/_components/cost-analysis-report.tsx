"use client";

import { useState } from "react";
import {
  TrendingUp,
  TrendingDown,
  Minus,
  Download,
  Check,
  Loader2,
  BarChart2,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { Button } from "@/components/ui/button";
import { DataCard } from "@/components/shared/data-card";
import { cn, formatCurrency, formatNumber } from "@/lib/utils";
import { MOCK_DEPARTMENT_USAGE, MOCK_MONTHLY_TRENDS } from "@/mocks/dashboard";
import type { TrendDirection } from "@/types";

// ─── Trend icon ───────────────────────────────────────────────────────────────

function TrendIcon({ direction }: { direction: TrendDirection }) {
  if (direction === "up")
    return <TrendingUp className="size-3.5 text-destructive" />;
  if (direction === "down")
    return <TrendingDown className="size-3.5 text-emerald-500" />;
  return <Minus className="size-3.5 text-muted-foreground" />;
}

// ─── Bar chart tooltip ────────────────────────────────────────────────────────

function BarTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-md border border-border bg-popover px-3 py-2 shadow-md text-xs">
      <p className="font-semibold text-foreground mb-1">{label}</p>
      <p className="text-muted-foreground">
        Custo:{" "}
        <span className="font-semibold text-foreground">
          {formatCurrency(payload[0]?.value ?? 0)}
        </span>
      </p>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

type DownloadState = "idle" | "loading" | "success";

export function CostAnalysisReport() {
  const [exportState, setExportState] = useState<DownloadState>("idle");
  const [csvState, setCsvState] = useState<DownloadState>("idle");

  const handleExport = (setter: (s: DownloadState) => void) => {
    setter("loading");
    setTimeout(() => {
      setter("success");
      setTimeout(() => setter("idle"), 2000);
    }, 1400);
  };

  const totalCostMonth = MOCK_DEPARTMENT_USAGE.reduce((acc, d) => acc + d.cost_total, 0);
  const totalPagesMonth = MOCK_DEPARTMENT_USAGE.reduce((acc, d) => acc + d.pages_total, 0);
  const costPerPage = totalCostMonth / totalPagesMonth;

  const last3Months = MOCK_MONTHLY_TRENDS.slice(-4);
  const currentMonth = MOCK_MONTHLY_TRENDS[MOCK_MONTHLY_TRENDS.length - 1];
  const prevMonth = MOCK_MONTHLY_TRENDS[MOCK_MONTHLY_TRENDS.length - 2];
  const costTrendPct =
    prevMonth.cost > 0
      ? ((currentMonth.cost - prevMonth.cost) / prevMonth.cost) * 100
      : 0;

  return (
    <div className="flex flex-col gap-4">
      {/* Summary KPI row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-lg border border-border/60 bg-card p-4">
          <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-wide">
            Custo Total (Mai/26)
          </p>
          <p className="mt-1 text-2xl font-semibold font-mono tracking-tight">
            {formatCurrency(totalCostMonth)}
          </p>
          <div className="mt-1 flex items-center gap-1 text-xs">
            {costTrendPct >= 0 ? (
              <TrendingUp className="size-3.5 text-destructive" />
            ) : (
              <TrendingDown className="size-3.5 text-emerald-500" />
            )}
            <span
              className={cn(
                "font-medium",
                costTrendPct >= 0 ? "text-destructive" : "text-emerald-600",
              )}
            >
              {costTrendPct >= 0 ? "+" : ""}
              {costTrendPct.toFixed(1)}%
            </span>
            <span className="text-muted-foreground">vs. mês anterior</span>
          </div>
        </div>

        <div className="rounded-lg border border-border/60 bg-card p-4">
          <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-wide">
            Páginas Impressas
          </p>
          <p className="mt-1 text-2xl font-semibold font-mono tracking-tight">
            {formatNumber(totalPagesMonth)}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {MOCK_DEPARTMENT_USAGE.length} departamentos ativos
          </p>
        </div>

        <div className="rounded-lg border border-border/60 bg-card p-4">
          <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-wide">
            Custo Médio / Página
          </p>
          <p className="mt-1 text-2xl font-semibold font-mono tracking-tight">
            R$ {costPerPage.toFixed(3)}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Média ponderada por volume
          </p>
        </div>
      </div>

      {/* Department cost table */}
      <DataCard
        title="Custo por Departamento"
        description={`Período: Maio 2026 · Total: ${formatCurrency(totalCostMonth)}`}
        action={
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="outline"
              className={cn(
                "h-7 gap-1.5 text-xs transition-all",
                csvState === "success" &&
                  "border-emerald-500/50 text-emerald-600 dark:text-emerald-400",
              )}
              onClick={() => handleExport(setCsvState)}
              disabled={csvState === "loading"}
            >
              {csvState === "loading" && <Loader2 className="size-3 animate-spin" />}
              {csvState === "success" && <Check className="size-3" />}
              {csvState === "idle" && <Download className="size-3" />}
              {csvState === "success" ? "Exportado!" : "CSV"}
            </Button>
            <Button
              size="sm"
              className={cn(
                "h-7 gap-1.5 text-xs transition-all",
                exportState === "success" &&
                  "bg-emerald-600 hover:bg-emerald-600",
              )}
              onClick={() => handleExport(setExportState)}
              disabled={exportState === "loading"}
            >
              {exportState === "loading" && <Loader2 className="size-3 animate-spin" />}
              {exportState === "success" && <Check className="size-3" />}
              {exportState === "idle" && <Download className="size-3" />}
              {exportState === "success" ? "Exportado!" : "PDF"}
            </Button>
          </div>
        }
        noPadding
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/60">
                {["#", "Departamento", "Páginas", "% Colorido", "Custo Total", "Custo/Pág.", "Tendência"].map(
                  (h) => (
                    <th
                      key={h}
                      className="px-4 py-2.5 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide"
                    >
                      {h}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-border/40">
              {MOCK_DEPARTMENT_USAGE.map((dept) => {
                const cpPage =
                  dept.pages_total > 0 ? dept.cost_total / dept.pages_total : 0;
                const sharePct =
                  totalCostMonth > 0
                    ? (dept.cost_total / totalCostMonth) * 100
                    : 0;

                return (
                  <tr key={dept.department_id} className="hover:bg-muted/40 transition-colors">
                    <td className="px-4 py-3">
                      <span className="inline-flex size-5 items-center justify-center rounded-full bg-muted text-[10px] font-bold text-muted-foreground">
                        {dept.rank}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-col gap-0.5">
                        <span className="text-xs font-semibold text-foreground/90">
                          {dept.department_name}
                        </span>
                        <div className="h-1 w-24 rounded-full bg-muted overflow-hidden">
                          <div
                            className="h-full rounded-full bg-violet-500/70"
                            style={{ width: `${sharePct}%` }}
                          />
                        </div>
                        <span className="text-[10px] text-muted-foreground">
                          {sharePct.toFixed(1)}% do custo total
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs font-mono text-foreground/80">
                      {formatNumber(dept.pages_total)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        <div className="h-1.5 w-12 rounded-full bg-muted overflow-hidden">
                          <div
                            className="h-full rounded-full bg-blue-400"
                            style={{ width: `${dept.color_percent}%` }}
                          />
                        </div>
                        <span className="text-xs font-mono text-muted-foreground">
                          {dept.color_percent}%
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs font-mono font-semibold text-foreground/90">
                      {formatCurrency(dept.cost_total)}
                    </td>
                    <td className="px-4 py-3 text-xs font-mono text-muted-foreground">
                      R$ {cpPage.toFixed(3)}
                    </td>
                    <td className="px-4 py-3">
                      <TrendIcon direction={dept.trend} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="border-t border-border bg-muted/30">
                <td className="px-4 py-2.5" colSpan={2}>
                  <span className="text-xs font-semibold text-foreground/70">Total</span>
                </td>
                <td className="px-4 py-2.5 text-xs font-mono font-semibold">
                  {formatNumber(totalPagesMonth)}
                </td>
                <td className="px-4 py-2.5" />
                <td className="px-4 py-2.5 text-xs font-mono font-semibold">
                  {formatCurrency(totalCostMonth)}
                </td>
                <td className="px-4 py-2.5 text-xs font-mono text-muted-foreground">
                  R$ {costPerPage.toFixed(3)}
                </td>
                <td />
              </tr>
            </tfoot>
          </table>
        </div>
      </DataCard>

      {/* Monthly cost trend chart */}
      <DataCard
        title="Evolução de Custos Mensais"
        description="Últimos 4 meses — custo total de impressão por período"
        action={
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <BarChart2 className="size-3.5" />
            Mai/26 parcial
          </span>
        }
      >
        <ResponsiveContainer width="100%" height={220}>
          <BarChart
            data={last3Months}
            margin={{ top: 4, right: 4, bottom: 0, left: -10 }}
            barSize={40}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="hsl(var(--border))"
              strokeOpacity={0.5}
              vertical={false}
            />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `R$${(v / 1000).toFixed(0)}k`}
            />
            <Tooltip content={<BarTooltip />} cursor={{ fill: "hsl(var(--muted))", opacity: 0.6 }} />
            <Bar dataKey="cost" radius={[4, 4, 0, 0]}>
              {last3Months.map((_, i) => (
                <Cell
                  key={i}
                  fill={i === last3Months.length - 1 ? "#6366f1" : "#6366f140"}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </DataCard>

      {/* Top cost drivers */}
      <DataCard
        title="Principais Centros de Custo"
        description="Top 3 departamentos responsáveis por 74% do custo total"
      >
        <div className="flex flex-col gap-3">
          {MOCK_DEPARTMENT_USAGE.slice(0, 3).map((dept, i) => {
            const sharePct =
              totalCostMonth > 0 ? (dept.cost_total / totalCostMonth) * 100 : 0;
            const rankColors = [
              "text-yellow-500",
              "text-slate-400",
              "text-amber-600",
            ];

            return (
              <div key={dept.department_id} className="flex items-center gap-3">
                <span
                  className={cn(
                    "text-base font-bold w-5 text-center shrink-0",
                    rankColors[i],
                  )}
                >
                  {i + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-semibold text-foreground/90 truncate">
                      {dept.department_name}
                    </span>
                    <span className="text-xs font-mono font-semibold text-foreground/90 ml-2 shrink-0">
                      {formatCurrency(dept.cost_total)}
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full rounded-full bg-violet-500"
                      style={{ width: `${sharePct}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between mt-0.5">
                    <span className="text-[10px] text-muted-foreground">
                      {formatNumber(dept.pages_total)} páginas · {dept.color_percent}% colorido
                    </span>
                    <span className="text-[10px] font-medium text-violet-600 dark:text-violet-400">
                      {sharePct.toFixed(1)}%
                    </span>
                  </div>
                </div>
                <div className="shrink-0">
                  <TrendIcon direction={dept.trend} />
                </div>
              </div>
            );
          })}
        </div>
      </DataCard>
    </div>
  );
}
