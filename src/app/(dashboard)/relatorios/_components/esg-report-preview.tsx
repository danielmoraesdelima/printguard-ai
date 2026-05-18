"use client";

import { useState } from "react";
import {
  Leaf,
  Wind,
  Layers,
  Zap,
  Download,
  Check,
  Loader2,
  TrendingDown,
  Target,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Button } from "@/components/ui/button";
import { DataCard } from "@/components/shared/data-card";
import { cn, formatNumber } from "@/lib/utils";
import { MOCK_ESG_METRICS, MOCK_ESG_YTD } from "@/mocks/esg";

// ─── Progress bar ─────────────────────────────────────────────────────────────

function ProgressBar({
  value,
  max,
  colorClass,
}: {
  value: number;
  max: number;
  colorClass: string;
}) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  return (
    <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
      <div
        className={cn("h-full rounded-full transition-all duration-700", colorClass)}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

// ─── Metric card ─────────────────────────────────────────────────────────────

function EsgMetricCard({
  icon: Icon,
  label,
  value,
  unit,
  target,
  targetLabel,
  colorClass,
  bgClass,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: number;
  unit: string;
  target: number;
  targetLabel: string;
  colorClass: string;
  bgClass: string;
}) {
  const pct = Math.min(100, Math.round((value / target) * 100));

  return (
    <div className="rounded-lg border border-border/60 bg-card p-4 flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <div className={cn("flex size-8 items-center justify-center rounded-md", bgClass)}>
          <Icon className={cn("size-4", colorClass)} />
        </div>
        <span
          className={cn(
            "rounded-full px-2 py-0.5 text-[10px] font-semibold",
            bgClass,
            colorClass,
          )}
        >
          {pct}% da meta
        </span>
      </div>

      <div>
        <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-wide">
          {label}
        </p>
        <p className="mt-0.5 text-2xl font-semibold font-mono tracking-tight">
          {formatNumber(value, 1)}{" "}
          <span className="text-sm font-normal text-muted-foreground">{unit}</span>
        </p>
        <p className="text-[11px] text-muted-foreground mt-0.5">
          Meta: {targetLabel}
        </p>
      </div>

      <ProgressBar value={value} max={target} colorClass={colorClass.replace("text-", "bg-")} />
    </div>
  );
}

// ─── Sparkline tooltip ────────────────────────────────────────────────────────

function SparkTooltip({ active, payload, label }: {
  active?: boolean;
  payload?: Array<{ value: number; color: string }>;
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-md border border-border bg-popover px-2.5 py-1.5 shadow-md text-xs">
      <p className="font-medium text-foreground mb-1">{label}</p>
      <p className="text-muted-foreground">
        CO₂:{" "}
        <span className="font-semibold text-emerald-600">
          {formatNumber(payload[0]?.value ?? 0, 1)} kg
        </span>
      </p>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

type DownloadState = "idle" | "loading" | "success";

export function EsgReportPreview() {
  const [downloadState, setDownloadState] = useState<DownloadState>("idle");

  const ytd = MOCK_ESG_YTD;
  const recentMonths = MOCK_ESG_METRICS.slice(-6);

  const handleDownload = () => {
    setDownloadState("loading");
    setTimeout(() => {
      setDownloadState("success");
      setTimeout(() => setDownloadState("idle"), 2000);
    }, 1400);
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Header card */}
      <DataCard
        title="Relatório ESG — Visão Geral YTD 2026"
        description="Performance ambiental acumulada de Janeiro a Maio de 2026"
        action={
          <Button
            size="sm"
            variant="outline"
            className={cn(
              "h-7 gap-1.5 text-xs transition-all",
              downloadState === "success" &&
                "border-emerald-500/50 text-emerald-600 dark:text-emerald-400",
            )}
            onClick={handleDownload}
            disabled={downloadState === "loading"}
          >
            {downloadState === "loading" && <Loader2 className="size-3 animate-spin" />}
            {downloadState === "success" && <Check className="size-3" />}
            {downloadState === "idle" && <Download className="size-3" />}
            {downloadState === "success" ? "Exportado!" : "Exportar PDF"}
          </Button>
        }
      >
        {/* Target achievement banner */}
        <div className="mb-4 flex items-center gap-3 rounded-lg bg-emerald-500/5 border border-emerald-500/20 px-4 py-3">
          <Target className="size-4 text-emerald-600 shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              Meta ESG Anual: {ytd.target_achievement_percent}% concluída
            </p>
            <ProgressBar
              value={ytd.target_achievement_percent}
              max={100}
              colorClass="bg-emerald-500"
            />
          </div>
          <span className="text-xs font-mono font-semibold text-emerald-600">
            {ytd.target_achievement_percent}%
          </span>
        </div>

        {/* Metric cards grid */}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <EsgMetricCard
            icon={Leaf}
            label="Árvores Preservadas"
            value={ytd.trees_preserved}
            unit="árvores"
            target={ytd.target_trees}
            targetLabel={`${ytd.target_trees} árvores/ano`}
            colorClass="text-emerald-600"
            bgClass="bg-emerald-500/10"
          />
          <EsgMetricCard
            icon={Wind}
            label="CO₂ Evitado"
            value={ytd.co2_saved_kg}
            unit="kg"
            target={ytd.target_co2_kg}
            targetLabel={`${formatNumber(ytd.target_co2_kg)} kg/ano`}
            colorClass="text-sky-600"
            bgClass="bg-sky-500/10"
          />
          <EsgMetricCard
            icon={Layers}
            label="Papel Economizado"
            value={ytd.paper_saved_kg}
            unit="kg"
            target={ytd.target_co2_kg * 0.7}
            targetLabel="1.260 kg/ano"
            colorClass="text-amber-600"
            bgClass="bg-amber-500/10"
          />
          <EsgMetricCard
            icon={Zap}
            label="Energia Economizada"
            value={ytd.energy_saved_kwh}
            unit="kWh"
            target={1100}
            targetLabel="1.100 kWh/ano"
            colorClass="text-violet-600"
            bgClass="bg-violet-500/10"
          />
        </div>
      </DataCard>

      {/* CO2 trend chart */}
      <DataCard
        title="Tendência de CO₂ Evitado"
        description="Últimos 6 meses — redução vs. baseline do período anterior"
        action={
          <span className="flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
            <TrendingDown className="size-3.5" />
            Tendência positiva
          </span>
        }
      >
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={recentMonths} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
            <defs>
              <linearGradient id="co2Grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" strokeOpacity={0.5} />
            <XAxis
              dataKey="month_label"
              tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<SparkTooltip />} />
            <Area
              type="monotone"
              dataKey="co2_saved_kg"
              stroke="#10b981"
              strokeWidth={2}
              fill="url(#co2Grad)"
              dot={{ r: 3, fill: "#10b981", strokeWidth: 0 }}
              activeDot={{ r: 5, fill: "#10b981" }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </DataCard>

      {/* Monthly table */}
      <DataCard
        title="Detalhamento Mensal ESG"
        description="Métricas individuais por mês — Jan a Mai 2026"
        noPadding
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/60">
                {["Mês", "Páginas Impressas", "Árvores", "CO₂ Evitado", "Papel Econ.", "Energia Econ."].map(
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
              {MOCK_ESG_METRICS.filter((m) => m.month >= "2026-01").map((row) => (
                <tr key={row.month} className="hover:bg-muted/40 transition-colors">
                  <td className="px-4 py-2.5">
                    <span className="text-xs font-semibold text-foreground/90">
                      {new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric" }).format(
                        new Date(row.month + "-01"),
                      )}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-xs text-foreground/80 font-mono">
                    {formatNumber(row.pages_printed)}
                  </td>
                  <td className="px-4 py-2.5">
                    <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400">
                      {row.trees_preserved.toFixed(1)}
                    </span>
                  </td>
                  <td className="px-4 py-2.5">
                    <span className="text-xs font-mono text-sky-600 dark:text-sky-400">
                      {formatNumber(row.co2_saved_kg, 1)} kg
                    </span>
                  </td>
                  <td className="px-4 py-2.5">
                    <span className="text-xs font-mono text-amber-600 dark:text-amber-400">
                      {formatNumber(row.paper_saved_kg, 1)} kg
                    </span>
                  </td>
                  <td className="px-4 py-2.5">
                    <span className="text-xs font-mono text-violet-600 dark:text-violet-400">
                      {formatNumber(row.energy_saved_kwh, 1)} kWh
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DataCard>
    </div>
  );
}
