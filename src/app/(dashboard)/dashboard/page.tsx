import type { Metadata } from "next";
import Link from "next/link";
import {
  DollarSign,
  FileText,
  Leaf,
  AlertTriangle,
  Activity,
  TrendingDown,
  WifiOff,
  AlertCircle,
  XCircle,
  TrendingUp,
  Zap,
  Wind,
  ChevronRight,
  Printer,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard, StatCardGrid } from "@/components/shared/stat-card";
import { ChartWrapper } from "@/components/shared/chart-wrapper";
import { DataCard } from "@/components/shared/data-card";
import { StatusBadge } from "@/components/shared/status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  MOCK_DASHBOARD_KPIS,
  MOCK_MONTHLY_TRENDS,
  MOCK_DEPARTMENT_USAGE,
  MOCK_USER_RANKING,
  MOCK_AI_INSIGHTS,
  MOCK_NOTIFICATIONS,
  MOCK_TONER_STOCK,
  MOCK_ESG_YTD,
  MOCK_PRINTERS,
} from "@/mocks";
import { cn, formatNumber, initials, formatCurrency } from "@/lib/utils";
import type { NotificationType, InsightType, PrinterStatus } from "@/types";
import { MonthlyTrendChart } from "./_components/monthly-trend-chart";

export const metadata: Metadata = {
  title: "Dashboard",
};

// ─── Static config maps ───────────────────────────────────────────────────────

const NOTIF_CONFIG: Record<
  NotificationType,
  { label: string; Icon: React.ComponentType<{ className?: string }>; color: string }
> = {
  toner_critical: { label: "Toner crítico", Icon: AlertTriangle, color: "text-destructive" },
  toner_low: { label: "Toner baixo", Icon: AlertCircle, color: "text-amber-500" },
  printer_offline: { label: "Offline", Icon: WifiOff, color: "text-zinc-400" },
  printer_error: { label: "Erro", Icon: XCircle, color: "text-destructive" },
  quota_low: { label: "Cota baixa", Icon: AlertCircle, color: "text-amber-500" },
  quota_exceeded: { label: "Cota excedida", Icon: TrendingUp, color: "text-destructive" },
};

const INSIGHT_TYPE_CONFIG: Record<
  InsightType,
  { label: string; Icon: React.ComponentType<{ className?: string }>; color: string }
> = {
  waste_detection: { label: "Desperdício", Icon: AlertTriangle, color: "text-amber-500" },
  cost_reduction: { label: "Redução de custo", Icon: TrendingDown, color: "text-emerald-500" },
  esg_analysis: { label: "ESG", Icon: Leaf, color: "text-emerald-500" },
  anomaly_detection: { label: "Anomalia", Icon: Activity, color: "text-destructive" },
  executive_summary: { label: "Resumo executivo", Icon: FileText, color: "text-primary" },
};

const INSIGHT_SEVERITY_CONFIG: Record<
  string,
  { label: string; className: string }
> = {
  critical: { label: "Crítico", className: "bg-destructive/15 text-destructive border-destructive/20" },
  high: { label: "Alto", className: "bg-orange-500/15 text-orange-400 border-orange-500/20" },
  medium: { label: "Médio", className: "bg-amber-500/15 text-amber-400 border-amber-500/20" },
  low: { label: "Baixo", className: "bg-blue-500/15 text-blue-400 border-blue-500/20" },
  info: { label: "Info", className: "bg-muted text-muted-foreground border-border" },
};

const FLEET_STATUS_CONFIG: Record<
  PrinterStatus,
  { label: string; dotClass: string }
> = {
  online: { label: "Online", dotClass: "bg-emerald-500" },
  idle: { label: "Inativo", dotClass: "bg-blue-400" },
  warning: { label: "Alerta", dotClass: "bg-amber-500" },
  critical: { label: "Crítico", dotClass: "bg-red-500 animate-pulse" },
  offline: { label: "Offline", dotClass: "bg-zinc-500" },
};

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function DashboardPage() {
  // ── Derived data ──────────────────────────────────────────────────────────

  const prevMonth = MOCK_MONTHLY_TRENDS[MOCK_MONTHLY_TRENDS.length - 2]!; // Apr
  const costTrendPct = (
    ((MOCK_DASHBOARD_KPIS.total_cost_month - prevMonth.cost) / prevMonth.cost) * 100
  ).toFixed(1);
  const pagesTrendPct = (
    ((MOCK_DASHBOARD_KPIS.total_pages_printed - prevMonth.pages) / prevMonth.pages) * 100
  ).toFixed(1);

  const fleetCounts: Record<PrinterStatus, number> = {
    online: 0,
    idle: 0,
    warning: 0,
    critical: 0,
    offline: 0,
  };
  for (const p of MOCK_PRINTERS) fleetCounts[p.status]++;
  const availabilityPct = Math.round(
    ((fleetCounts.online + fleetCounts.idle) / MOCK_PRINTERS.length) * 100,
  );

  const alertPrinters = MOCK_PRINTERS.filter(
    (p) => p.status === "critical" || p.status === "warning",
  );

  const criticalStock = MOCK_TONER_STOCK.filter((t) => t.quantity <= t.min_alert_level);

  const recentAlerts = MOCK_NOTIFICATIONS.slice(0, 6);

  const topInsights = MOCK_AI_INSIGHTS.slice(0, 4);
  const topUsers = MOCK_USER_RANKING.slice(0, 7);
  const topDepts = MOCK_DEPARTMENT_USAGE.slice(0, 6);
  const maxDeptPages = Math.max(...topDepts.map((d) => d.pages_total));

  const esg = MOCK_ESG_YTD;

  // ── Render ────────────────────────────────────────────────────────────────

  return (
    <>
      {/* ── Header ─────────────────────────────────────────────────────── */}
      <PageHeader
        title="Dashboard Executivo"
        description="Visão geral do parque de impressão e métricas de sustentabilidade"
      >
        <Button size="sm" variant="outline" className="gap-1.5">
          <FileText className="size-3.5" />
          Exportar Relatório
        </Button>
      </PageHeader>

      {/* ── KPI Cards ──────────────────────────────────────────────────── */}
      <StatCardGrid columns={4}>
        <StatCard
          label="Custo Total do Mês"
          value={formatCurrency(MOCK_DASHBOARD_KPIS.total_cost_month)}
          icon={DollarSign}
          description="vs. mês anterior"
          trend={{
            direction: Number(costTrendPct) < 0 ? "down" : "up",
            value: Math.abs(Number(costTrendPct)),
            label: "vs. mês anterior",
          }}
        />
        <StatCard
          label="Páginas Impressas"
          value={formatNumber(MOCK_DASHBOARD_KPIS.total_pages_printed)}
          icon={FileText}
          description="mês em curso (parcial)"
          trend={{
            direction: Number(pagesTrendPct) < 0 ? "down" : "up",
            value: Math.abs(Number(pagesTrendPct)),
          }}
        />
        <StatCard
          label="Árvores Preservadas"
          value={`${esg.trees_preserved}`}
          icon={Leaf}
          iconClassName="bg-emerald-500/10"
          valueClassName="text-emerald-500"
          description={`YTD 2026 — meta: ${esg.target_trees}`}
          trend={{
            direction: "up",
            value: esg.target_achievement_percent - 50,
          }}
        />
        <StatCard
          label="Toners Críticos"
          value={MOCK_DASHBOARD_KPIS.critical_toners}
          icon={AlertTriangle}
          iconClassName="bg-destructive/10"
          valueClassName="text-destructive"
          description="necessitam reposição imediata"
        />
      </StatCardGrid>

      {/* ── Charts Row ─────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">

        {/* Monthly Trend */}
        <ChartWrapper
          title="Tendência Mensal de Impressão"
          description="Últimos 12 meses — preto e branco vs. colorido"
          className="lg:col-span-3"
          height={248}
        >
          <MonthlyTrendChart data={MOCK_MONTHLY_TRENDS} />
        </ChartWrapper>

        {/* Fleet Health */}
        <DataCard
          title="Saúde da Frota"
          description={`${MOCK_PRINTERS.length} impressoras gerenciadas`}
          className="lg:col-span-2"
        >
          <div className="flex flex-col gap-4">
            {/* Availability meter */}
            <div className="flex items-end gap-3">
              <span className="text-4xl font-semibold tabular-nums tracking-tight text-foreground leading-none">
                {availabilityPct}%
              </span>
              <div className="flex flex-col mb-0.5">
                <span className="text-xs font-medium text-foreground">disponível</span>
                <span className="text-xs text-muted-foreground">
                  {fleetCounts.online + fleetCounts.idle} de {MOCK_PRINTERS.length}
                </span>
              </div>
            </div>

            {/* Segmented bar */}
            <div className="flex h-2 w-full overflow-hidden rounded-full gap-0.5">
              <div
                className="bg-emerald-500 rounded-l-full"
                style={{ width: `${(fleetCounts.online / MOCK_PRINTERS.length) * 100}%` }}
              />
              <div
                className="bg-blue-400"
                style={{ width: `${(fleetCounts.idle / MOCK_PRINTERS.length) * 100}%` }}
              />
              <div
                className="bg-amber-500"
                style={{ width: `${(fleetCounts.warning / MOCK_PRINTERS.length) * 100}%` }}
              />
              <div
                className="bg-red-500"
                style={{ width: `${(fleetCounts.critical / MOCK_PRINTERS.length) * 100}%` }}
              />
              <div
                className="bg-zinc-500 rounded-r-full"
                style={{ width: `${(fleetCounts.offline / MOCK_PRINTERS.length) * 100}%` }}
              />
            </div>

            {/* Status breakdown */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
              {(["online", "idle", "warning", "critical", "offline"] as PrinterStatus[]).map(
                (status) => (
                  <div key={status} className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1.5 text-muted-foreground">
                      <span
                        className={cn(
                          "size-1.5 rounded-full shrink-0",
                          FLEET_STATUS_CONFIG[status].dotClass,
                        )}
                      />
                      {FLEET_STATUS_CONFIG[status].label}
                    </span>
                    <span className="font-medium tabular-nums text-foreground">
                      {fleetCounts[status]}
                    </span>
                  </div>
                ),
              )}
            </div>

            <Separator className="opacity-30" />

            {/* Alert printers */}
            <div className="flex flex-col gap-2">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                Requer atenção
              </p>
              {alertPrinters.map((p) => (
                <div key={p.id} className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <Printer className="size-3.5 shrink-0 text-muted-foreground" />
                    <span className="text-xs text-foreground truncate">{p.model.split(" ").slice(-2).join(" ")}</span>
                  </div>
                  <StatusBadge variant={p.status} showDot className="shrink-0" />
                </div>
              ))}
            </div>
          </div>
        </DataCard>
      </div>

      {/* ── Operations Row ─────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">

        {/* Department Ranking */}
        <DataCard
          title="Consumo por Departamento"
          description="Páginas impressas no mês em curso"
          className="lg:col-span-2"
          action={
            <Button size="sm" variant="ghost" className="h-7 text-xs" nativeButton={false} render={<Link href="/cotas" />}>
              Ver cotas
              <ChevronRight className="size-3 ml-0.5" />
            </Button>
          }
        >
          <div className="flex flex-col gap-3">
            {topDepts.map((dept) => {
              const barWidth = Math.round((dept.pages_total / maxDeptPages) * 100);
              return (
                <div key={dept.department_id} className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-xs font-medium text-muted-foreground w-4 text-right shrink-0">
                        {dept.rank}
                      </span>
                      <span className="text-foreground font-medium truncate">
                        {dept.department_name}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      {dept.color_percent > 0 && (
                        <span className="text-muted-foreground text-[11px]">
                          {dept.color_percent}% cor
                        </span>
                      )}
                      <span className="font-semibold tabular-nums text-foreground">
                        {formatNumber(dept.pages_total)}
                      </span>
                      <span
                        className={cn(
                          "size-1.5 rounded-full shrink-0",
                          dept.trend === "up" && "bg-emerald-500",
                          dept.trend === "down" && "bg-red-400",
                          dept.trend === "neutral" && "bg-zinc-500",
                        )}
                        title={dept.trend}
                      />
                    </div>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-muted/50 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-primary/60 transition-all"
                      style={{ width: `${barWidth}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </DataCard>

        {/* Active Alerts */}
        <DataCard
          title="Alertas Ativos"
          description={`${MOCK_NOTIFICATIONS.filter((n) => !n.read).length} não lidos`}
          action={
            <Button size="sm" variant="ghost" className="h-7 text-xs" nativeButton={false} render={<Link href="/impressoras" />}>
              Ver todos
              <ChevronRight className="size-3 ml-0.5" />
            </Button>
          }
        >
          <div className="flex flex-col divide-y divide-border/30">
            {recentAlerts.map((notif) => {
              const cfg = NOTIF_CONFIG[notif.type];
              const ts = new Date(notif.generated_at).toLocaleString("pt-BR", {
                day: "2-digit",
                month: "2-digit",
                hour: "2-digit",
                minute: "2-digit",
              });
              return (
                <div
                  key={notif.id}
                  className={cn(
                    "flex items-start gap-2.5 py-2.5 text-xs",
                    !notif.read && "opacity-100",
                    notif.read && "opacity-60",
                  )}
                >
                  <cfg.Icon className={cn("size-3.5 mt-0.5 shrink-0", cfg.color)} />
                  <div className="flex flex-col gap-0.5 min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className={cn("font-medium", cfg.color)}>{cfg.label}</span>
                      {!notif.read && (
                        <span className="size-1.5 rounded-full bg-primary shrink-0" />
                      )}
                    </div>
                    <p className="text-muted-foreground leading-snug line-clamp-2">
                      {notif.message}
                    </p>
                    <span className="text-muted-foreground/60 text-[11px] mt-0.5">{ts}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </DataCard>
      </div>

      {/* ── Intelligence Row ───────────────────────────────────────────── */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">

        {/* User Quota Ranking */}
        <DataCard
          title="Ranking de Consumo"
          description="Top usuários por páginas impressas este mês"
          className="lg:col-span-2"
          action={
            <Button size="sm" variant="ghost" className="h-7 text-xs" nativeButton={false} render={<Link href="/cotas" />}>
              Gerenciar cotas
              <ChevronRight className="size-3 ml-0.5" />
            </Button>
          }
        >
          <div className="flex flex-col gap-0.5">
            {/* Header */}
            <div className="flex items-center gap-3 px-1 pb-1 text-[11px] font-medium text-muted-foreground uppercase tracking-wide">
              <span className="w-6 shrink-0" />
              <span className="flex-1">Usuário</span>
              <span className="w-20 text-right hidden sm:block">Cota</span>
              <span className="w-24 text-right">Páginas</span>
              <span className="w-12 text-right">Custo</span>
            </div>
            <div className="flex flex-col divide-y divide-border/30">
              {topUsers.map((user, idx) => {
                const quotaPct = Math.min(100, user.quota_percent);
                const isNearLimit = quotaPct >= 80;
                const isOverLimit = quotaPct >= 100;
                return (
                  <div
                    key={user.user_id}
                    className="flex items-center gap-3 py-2.5 px-1 text-xs"
                  >
                    <span className="w-6 text-right font-medium text-muted-foreground tabular-nums shrink-0">
                      {idx + 1}
                    </span>

                    <div className="flex-1 flex flex-col gap-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="flex size-6 items-center justify-center rounded-md bg-primary/10 text-[10px] font-semibold text-primary shrink-0">
                          {initials(user.user_name)}
                        </span>
                        <div className="flex flex-col min-w-0">
                          <span className="font-medium text-foreground truncate leading-tight">
                            {user.user_name}
                          </span>
                          <span className="text-[11px] text-muted-foreground truncate leading-tight">
                            {user.department_name}
                          </span>
                        </div>
                      </div>
                      <div className="h-1 w-full rounded-full bg-muted/50 overflow-hidden">
                        <div
                          className={cn(
                            "h-full rounded-full transition-all",
                            isOverLimit
                              ? "bg-destructive"
                              : isNearLimit
                                ? "bg-amber-500"
                                : "bg-primary/60",
                          )}
                          style={{ width: `${quotaPct}%` }}
                        />
                      </div>
                    </div>

                    <span className="w-20 text-right text-muted-foreground tabular-nums hidden sm:block">
                      {formatNumber(user.quota_percent, 0)}%
                    </span>
                    <span className="w-24 text-right font-semibold tabular-nums">
                      {formatNumber(user.pages_total)}{" "}
                      <span className="text-muted-foreground font-normal">
                        / {formatNumber(user.quota_total)}
                      </span>
                    </span>
                    <span className="w-12 text-right text-muted-foreground tabular-nums">
                      R${user.cost_total.toFixed(0)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </DataCard>

        {/* AI Insights */}
        <DataCard
          title="IA Insights"
          description="Análises geradas automaticamente"
          action={
            <Button size="sm" variant="ghost" className="h-7 text-xs" nativeButton={false} render={<Link href="/ia/insights" />}>
              Ver todos
              <ChevronRight className="size-3 ml-0.5" />
            </Button>
          }
        >
          <div className="flex flex-col gap-3">
            {topInsights.map((insight) => {
              const typeCfg = INSIGHT_TYPE_CONFIG[insight.insight_type];
              const severity = (insight.metadata?.severity as string) ?? "info";
              const sevCfg = INSIGHT_SEVERITY_CONFIG[severity] ?? INSIGHT_SEVERITY_CONFIG.info!;
              return (
                <div
                  key={insight.id}
                  className="flex flex-col gap-1.5 p-2.5 rounded-lg bg-muted/20 border border-border/40 hover:bg-muted/30 transition-colors"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <typeCfg.Icon className={cn("size-3 shrink-0", typeCfg.color)} />
                      <span className={cn("text-[10px] font-medium", typeCfg.color)}>
                        {typeCfg.label}
                      </span>
                    </div>
                    <span
                      className={cn(
                        "text-[10px] font-medium px-1.5 py-0.5 rounded-full border shrink-0",
                        sevCfg.className,
                      )}
                    >
                      {sevCfg.label}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-foreground leading-snug line-clamp-2">
                    {insight.title}
                  </p>
                </div>
              );
            })}
          </div>
        </DataCard>
      </div>

      {/* ── Toner Alerts Row ───────────────────────────────────────────── */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">

        {/* Critical Printer Toners */}
        <DataCard
          title="Toners Críticos"
          description="Impressoras que necessitam reposição"
          action={
            <Button size="sm" variant="ghost" className="h-7 text-xs" nativeButton={false} render={<Link href="/toners" />}>
              Estoque
              <ChevronRight className="size-3 ml-0.5" />
            </Button>
          }
        >
          <div className="flex flex-col gap-2.5">
            {alertPrinters.map((p) => {
              const snap = p.latest_snapshot;
              const tonerLevels = snap
                ? [
                    { label: "K", value: snap.toner_level_black },
                    ...(snap.toner_level_cyan > 0
                      ? [
                          { label: "C", value: snap.toner_level_cyan },
                          { label: "M", value: snap.toner_level_magenta },
                          { label: "Y", value: snap.toner_level_yellow },
                        ]
                      : []),
                  ]
                : [];
              const lowestToner = Math.min(...tonerLevels.map((t) => t.value));

              return (
                <div
                  key={p.id}
                  className="flex flex-col gap-1.5 p-2.5 rounded-lg bg-muted/20 border border-border/40"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-col min-w-0">
                      <span className="text-xs font-medium text-foreground truncate">
                        {p.model.replace("HP ", "").replace("Samsung ", "")}
                      </span>
                      <span className="text-[11px] text-muted-foreground truncate">
                        {p.location}
                      </span>
                    </div>
                    <StatusBadge variant={p.status} showDot className="shrink-0" />
                  </div>
                  {tonerLevels.length > 0 && (
                    <div className="flex items-center gap-2">
                      {tonerLevels.map((t) => {
                        const isCrit = t.value <= 10;
                        const isLow = t.value <= 25;
                        return (
                          <div key={t.label} className="flex flex-col items-center gap-0.5">
                            <div className="w-5 h-10 rounded-sm bg-muted/60 overflow-hidden flex flex-col justify-end">
                              <div
                                className={cn(
                                  "w-full transition-all",
                                  isCrit
                                    ? "bg-red-500"
                                    : isLow
                                      ? "bg-amber-500"
                                      : "bg-primary/60",
                                )}
                                style={{ height: `${t.value}%` }}
                              />
                            </div>
                            <span
                              className={cn(
                                "text-[9px] font-bold",
                                isCrit
                                  ? "text-red-500"
                                  : isLow
                                    ? "text-amber-500"
                                    : "text-muted-foreground",
                              )}
                            >
                              {t.value}%
                            </span>
                          </div>
                        );
                      })}
                      <span
                        className={cn(
                          "ml-auto text-[11px] font-semibold",
                          lowestToner <= 10 ? "text-destructive" : "text-amber-500",
                        )}
                      >
                        {lowestToner <= 10 ? "Substituir agora" : "Substituir em breve"}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </DataCard>

        {/* Low Stock */}
        <DataCard
          title="Estoque Baixo"
          description={`${criticalStock.length} modelos abaixo do mínimo`}
          action={
            <Button size="sm" variant="ghost" className="h-7 text-xs" nativeButton={false} render={<Link href="/toners" />}>
              Solicitar
              <ChevronRight className="size-3 ml-0.5" />
            </Button>
          }
        >
          <div className="flex flex-col divide-y divide-border/30">
            {criticalStock.map((stock) => {
              const isOut = stock.quantity === 0;
              const dept = stock.department;
              return (
                <div key={stock.id} className="flex items-center justify-between gap-2 py-2 text-xs">
                  <div className="flex flex-col min-w-0">
                    <span className="font-medium text-foreground truncate">{stock.model}</span>
                    <span className="text-[11px] text-muted-foreground truncate">
                      {dept?.name} — {stock.color === "black" ? "Preto" : stock.color === "cyan" ? "Ciano" : stock.color === "magenta" ? "Magenta" : "Amarelo"}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span
                      className={cn(
                        "text-xs font-semibold tabular-nums",
                        isOut ? "text-destructive" : "text-amber-500",
                      )}
                    >
                      {stock.quantity}
                    </span>
                    <span className="text-muted-foreground text-[11px]">
                      / {stock.min_alert_level} mín
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </DataCard>

        {/* ESG Summary */}
        <DataCard
          title="Impacto Ambiental"
          description="YTD 2026 — meta anual"
          action={
            <Badge variant="secondary" className="text-xs font-medium">
              {esg.target_achievement_percent}% da meta
            </Badge>
          }
        >
          <div className="flex flex-col gap-4">
            {/* Annual progress */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Progresso anual</span>
                <span className="font-medium text-foreground">
                  {esg.target_achievement_percent}%
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-muted/50 overflow-hidden">
                <div
                  className="h-full rounded-full bg-emerald-500/80 transition-all"
                  style={{ width: `${Math.min(100, esg.target_achievement_percent)}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                <span>0</span>
                <span>Meta: {esg.target_trees} árvores</span>
              </div>
            </div>

            <Separator className="opacity-30" />

            {/* Metrics grid */}
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1 p-2.5 rounded-lg bg-emerald-500/5 border border-emerald-500/15">
                <Leaf className="size-3.5 text-emerald-500" />
                <span className="text-lg font-semibold text-emerald-500 tabular-nums leading-tight">
                  {esg.trees_preserved}
                </span>
                <span className="text-[11px] text-muted-foreground leading-tight">
                  Árvores preservadas
                </span>
              </div>
              <div className="flex flex-col gap-1 p-2.5 rounded-lg bg-blue-500/5 border border-blue-500/15">
                <Wind className="size-3.5 text-blue-400" />
                <span className="text-lg font-semibold text-blue-400 tabular-nums leading-tight">
                  {(esg.co2_saved_kg / 1000).toFixed(2)}t
                </span>
                <span className="text-[11px] text-muted-foreground leading-tight">
                  CO₂ evitado
                </span>
              </div>
              <div className="flex flex-col gap-1 p-2.5 rounded-lg bg-primary/5 border border-primary/15">
                <FileText className="size-3.5 text-primary" />
                <span className="text-lg font-semibold text-primary tabular-nums leading-tight">
                  {formatNumber(Math.round(esg.paper_saved_kg))}kg
                </span>
                <span className="text-[11px] text-muted-foreground leading-tight">
                  Papel economizado
                </span>
              </div>
              <div className="flex flex-col gap-1 p-2.5 rounded-lg bg-amber-500/5 border border-amber-500/15">
                <Zap className="size-3.5 text-amber-500" />
                <span className="text-lg font-semibold text-amber-500 tabular-nums leading-tight">
                  {formatNumber(Math.round(esg.energy_saved_kwh))}kWh
                </span>
                <span className="text-[11px] text-muted-foreground leading-tight">
                  Energia economizada
                </span>
              </div>
            </div>
          </div>
        </DataCard>
      </div>
    </>
  );
}
