import type { Metadata } from "next";
import {
  Sparkles,
  RefreshCw,
  Calendar,
  FileText,
  AlertTriangle,
  TrendingDown,
  Leaf,
  Activity,
  ChevronRight,
  Target,
  Zap,
  Brain,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { DataCard } from "@/components/shared/data-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { cn, formatCurrency } from "@/lib/utils";
import { MOCK_AI_INSIGHTS } from "@/mocks";
import type { InsightType, AiInsight } from "@/types";
import { InsightsPanel } from "./_components/insights-panel";
import { AiAssistant } from "./_components/ai-assistant";

export const metadata: Metadata = {
  title: "IA Insights",
};

// ─── Derived stats ────────────────────────────────────────────────────────────

const totalInsights = MOCK_AI_INSIGHTS.length;

const criticalCount = MOCK_AI_INSIGHTS.filter(
  (i) => (i.metadata?.severity as string) === "critical",
).length;

const highCount = MOCK_AI_INSIGHTS.filter(
  (i) => (i.metadata?.severity as string) === "high",
).length;

const urgentCount = criticalCount + highCount;

// Monthly savings potential from cost_reduction insights
const monthlySavings = MOCK_AI_INSIGHTS.filter(
  (i) => i.insight_type === "cost_reduction",
).reduce((acc, i) => acc + ((i.metadata?.estimated_savings_brl as number) ?? 0), 0);

const avgConfidence =
  MOCK_AI_INSIGHTS.reduce((acc, i) => acc + ((i.metadata?.confidence_score as number) ?? 0), 0) /
  totalInsights;

// ─── Priority scoring ─────────────────────────────────────────────────────────

const SEVERITY_WEIGHT: Record<string, number> = {
  critical: 4,
  high: 3,
  medium: 2,
  low: 1,
  info: 0.5,
};

function priorityScore(insight: AiInsight): number {
  const sev = (insight.metadata?.severity as string) ?? "info";
  const conf = (insight.metadata?.confidence_score as number) ?? 0;
  return (SEVERITY_WEIGHT[sev] ?? 0.5) * conf;
}

const smartPriorities = [...MOCK_AI_INSIGHTS]
  .filter((i) => {
    const sev = (i.metadata?.severity as string) ?? "info";
    return sev === "critical" || sev === "high";
  })
  .sort((a, b) => priorityScore(b) - priorityScore(a))
  .slice(0, 5);

// ─── Config maps ──────────────────────────────────────────────────────────────

const TYPE_ICON: Record<InsightType, React.ComponentType<{ className?: string }>> = {
  waste_detection: AlertTriangle,
  cost_reduction: TrendingDown,
  esg_analysis: Leaf,
  anomaly_detection: Activity,
  executive_summary: FileText,
};

const TYPE_COLOR: Record<InsightType, string> = {
  waste_detection: "text-amber-500",
  cost_reduction: "text-emerald-500",
  esg_analysis: "text-teal-400",
  anomaly_detection: "text-red-400",
  executive_summary: "text-primary",
};

const SEVERITY_DOT: Record<string, string> = {
  critical: "bg-destructive",
  high: "bg-orange-500",
  medium: "bg-amber-500",
  low: "bg-blue-500",
  info: "bg-muted-foreground/40",
};

const SEVERITY_LABEL: Record<string, string> = {
  critical: "Crítico",
  high: "Alto",
  medium: "Médio",
  low: "Baixo",
  info: "Info",
};

// ─── Sub-components (server) ──────────────────────────────────────────────────

function AiStatusBar() {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 px-4 py-2.5 rounded-xl border border-border/40 bg-card text-[11px] text-muted-foreground">
      <div className="flex items-center gap-1.5">
        <span className="relative flex size-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
          <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
        </span>
        <span className="font-medium text-foreground">Modelo ativo</span>
      </div>
      <Separator orientation="vertical" className="h-3 hidden sm:block opacity-40" />
      <span>Última análise: 18/05/2026 às 07:00</span>
      <Separator orientation="vertical" className="h-3 hidden sm:block opacity-40" />
      <span>{totalInsights} insights gerados</span>
      <Separator orientation="vertical" className="h-3 hidden sm:block opacity-40" />
      <span>PrintGuard Intelligence v2.1</span>
      <Separator orientation="vertical" className="h-3 hidden sm:block opacity-40" />
      <span>
        Confiança média:{" "}
        <span className="font-semibold text-foreground">{Math.round(avgConfidence * 100)}%</span>
      </span>
    </div>
  );
}

// Featured executive summary using insight-09 (April 2026 — most recent)
function ExecutiveSummaryCard() {
  const summary = MOCK_AI_INSIGHTS.find((i) => i.id === "insight-09")!;
  const meta = summary.metadata as {
    total_pages: number;
    total_cost_brl: number;
    kpis_on_target: number;
    kpis_total: number;
    color_cost_per_page_actual: number;
    color_cost_per_page_target: number;
    confidence_score: number;
  };

  const metrics = [
    {
      value: `${(meta.total_pages / 1000).toFixed(1)}K`,
      label: "páginas processadas",
      icon: FileText,
      color: "text-primary",
    },
    {
      value: formatCurrency(meta.total_cost_brl),
      label: "custo total do período",
      icon: TrendingDown,
      color: "text-emerald-500",
    },
    {
      value: `${meta.kpis_on_target} de ${meta.kpis_total}`,
      label: "KPIs dentro da meta",
      icon: Target,
      color: "text-blue-400",
    },
    {
      value: `R$ ${meta.color_cost_per_page_actual.toFixed(2).replace(".", ",")}`,
      label: `custo/pág. cor (meta: R$ ${meta.color_cost_per_page_target.toFixed(2).replace(".", ",")})`,
      icon: Zap,
      color: "text-amber-500",
    },
  ];

  return (
    <div className="relative rounded-xl border border-border/50 bg-card overflow-hidden">
      {/* Left accent bar */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary/60 via-primary/40 to-primary/20" />

      <div className="pl-5 pr-4 py-4 flex flex-col gap-4">
        {/* Header row */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10">
              <Brain className="size-4 text-primary" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-semibold text-foreground">{summary.title}</h3>
                <Badge variant="secondary" className="text-[10px] font-medium">
                  Resumo executivo
                </Badge>
              </div>
              <p className="text-[11px] text-muted-foreground mt-0.5">
                Gerado em 02/05/2026 · Confiança: 100%
              </p>
            </div>
          </div>
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full border bg-muted/80 text-muted-foreground border-border/60 shrink-0">
            Período: Abril 2026
          </span>
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground leading-relaxed">{summary.description}</p>

        {/* Metrics grid */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="flex flex-col gap-1 p-3 rounded-lg bg-muted/30 border border-border/30"
            >
              <div className="flex items-center gap-1.5">
                <m.icon className={cn("size-3.5", m.color)} />
                <span className={cn("text-base font-bold tabular-nums", m.color)}>{m.value}</span>
              </div>
              <span className="text-[11px] text-muted-foreground leading-snug">{m.label}</span>
            </div>
          ))}
        </div>

        {/* Confidence bar */}
        <div className="flex items-center gap-2">
          <span className="text-[11px] text-muted-foreground shrink-0">Confiança do modelo</span>
          <div className="flex-1 h-1 rounded-full bg-muted/50 overflow-hidden">
            <div className="h-full rounded-full bg-emerald-500 w-full" />
          </div>
          <span className="text-[11px] font-semibold text-emerald-500 tabular-nums">100%</span>
        </div>
      </div>
    </div>
  );
}

function StatsStrip() {
  const stats = [
    {
      label: "Insights ativos",
      value: String(totalInsights),
      sub: `${urgentCount} requerem atenção`,
      icon: Sparkles,
      iconColor: "text-primary",
      iconBg: "bg-primary/10",
    },
    {
      label: "Alertas urgentes",
      value: String(urgentCount),
      sub: `${criticalCount} crítico${criticalCount !== 1 ? "s" : ""}, ${highCount} alto${highCount !== 1 ? "s" : ""}`,
      icon: AlertTriangle,
      iconColor: "text-orange-400",
      iconBg: "bg-orange-500/10",
    },
    {
      label: "Economia potencial / mês",
      value: formatCurrency(monthlySavings),
      sub: "em recomendações ativas",
      icon: TrendingDown,
      iconColor: "text-emerald-500",
      iconBg: "bg-emerald-500/10",
    },
    {
      label: "Confiança média do modelo",
      value: `${Math.round(avgConfidence * 100)}%`,
      sub: "sobre todos os insights",
      icon: Brain,
      iconColor: "text-blue-400",
      iconBg: "bg-blue-500/10",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {stats.map((s) => (
        <div
          key={s.label}
          className="flex items-start gap-3 p-3.5 rounded-xl border border-border/40 bg-card"
        >
          <div className={cn("flex size-8 items-center justify-center rounded-lg shrink-0", s.iconBg)}>
            <s.icon className={cn("size-4", s.iconColor)} />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground truncate">{s.label}</p>
            <p className="text-lg font-bold text-foreground tabular-nums leading-tight">{s.value}</p>
            <p className="text-[11px] text-muted-foreground/70 leading-snug mt-0.5">{s.sub}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function SmartPriorities() {
  return (
    <DataCard
      title="Priorização Inteligente"
      description="Insights ordenados por score de urgência — severidade × confiança do modelo"
      action={
        <Badge variant="secondary" className="text-xs font-medium gap-1.5">
          <Brain className="size-3" /> AI-ranked
        </Badge>
      }
    >
      <div className="flex flex-col divide-y divide-border/30">
        {smartPriorities.map((insight, rank) => {
          const TypeIcon = TYPE_ICON[insight.insight_type];
          const typeColor = TYPE_COLOR[insight.insight_type];
          const severity = (insight.metadata?.severity as string) ?? "info";
          const confidence = (insight.metadata?.confidence_score as number) ?? 0;
          const recommendation = insight.metadata?.recommendation as string | undefined;
          const score = priorityScore(insight);

          return (
            <div key={insight.id} className="flex items-start gap-4 py-3 first:pt-0 last:pb-0">
              {/* Rank */}
              <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-muted/40 border border-border/30">
                <span className="text-xs font-bold text-muted-foreground tabular-nums">
                  {rank + 1}
                </span>
              </div>

              {/* Icon */}
              <div className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-muted/30 mt-0.5">
                <TypeIcon className={cn("size-3.5", typeColor)} />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-0.5">
                  <p className="text-xs font-semibold text-foreground leading-snug line-clamp-1">
                    {insight.title}
                  </p>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                      <span
                        className={cn("size-1.5 rounded-full", SEVERITY_DOT[severity] ?? "bg-muted-foreground/40")}
                      />
                      {SEVERITY_LABEL[severity] ?? severity}
                    </span>
                    <span className="text-[10px] text-muted-foreground/60 tabular-nums">
                      {(confidence * 100).toFixed(0)}%
                    </span>
                  </div>
                </div>
                {recommendation && (
                  <p className="text-[11px] text-muted-foreground leading-relaxed line-clamp-2">
                    {recommendation}
                  </p>
                )}
              </div>

              {/* Score pill */}
              <div className="shrink-0 hidden sm:flex flex-col items-center gap-0.5">
                <span className="text-xs font-bold text-foreground tabular-nums">
                  {score.toFixed(2)}
                </span>
                <span className="text-[9px] text-muted-foreground/60 uppercase tracking-wide">
                  score
                </span>
              </div>

              <Button
                size="sm"
                variant="ghost"
                className="shrink-0 h-7 text-[11px] text-primary px-2 gap-0.5 hidden sm:flex"
              >
                Ver <ChevronRight className="size-3" />
              </Button>
            </div>
          );
        })}
      </div>
    </DataCard>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AiInsightsPage() {
  return (
    <>
      <PageHeader
        title="Insights de Inteligência Artificial"
        description="Análises automáticas sobre padrões de impressão, desperdícios e recomendações estratégicas"
      >
        <Button size="sm" variant="outline" className="gap-1.5">
          <Calendar className="size-3.5" />
          Agendar Relatório
        </Button>
        <Button size="sm" className="gap-1.5">
          <RefreshCw className="size-3.5" />
          Gerar Nova Análise
        </Button>
      </PageHeader>

      {/* AI engine status */}
      <AiStatusBar />

      {/* Featured executive summary */}
      <ExecutiveSummaryCard />

      {/* Stats strip */}
      <StatsStrip />

      {/* Main: Insights panel + Assistant */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Insights feed */}
        <div className="lg:col-span-2">
          <DataCard
            title="Feed de Insights"
            description="Análises mais recentes filtradas por categoria"
            action={
              <Badge variant="secondary" className="text-[10px] font-medium">
                {totalInsights} insights
              </Badge>
            }
          >
            <InsightsPanel />
          </DataCard>
        </div>

        {/* AI Assistant */}
        <div className="lg:col-span-1">
          <div className="rounded-xl border border-border/50 bg-card overflow-hidden h-full">
            <AiAssistant />
          </div>
        </div>
      </div>

      {/* Smart priorities */}
      <SmartPriorities />
    </>
  );
}
