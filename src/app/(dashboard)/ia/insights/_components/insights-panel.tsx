"use client";

import { useState } from "react";
import {
  AlertTriangle,
  TrendingDown,
  Leaf,
  Activity,
  FileText,
  CheckCircle2,
  X,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { MOCK_AI_INSIGHTS } from "@/mocks";
import type { InsightType, AiInsight } from "@/types";

// ─── Config ───────────────────────────────────────────────────────────────────

const TYPE_CONFIG: Record<
  InsightType,
  { label: string; Icon: React.ComponentType<{ className?: string }>; color: string; bgClass: string }
> = {
  waste_detection: {
    label: "Desperdício",
    Icon: AlertTriangle,
    color: "text-amber-500",
    bgClass: "bg-amber-500/10",
  },
  cost_reduction: {
    label: "Redução de custo",
    Icon: TrendingDown,
    color: "text-emerald-500",
    bgClass: "bg-emerald-500/10",
  },
  esg_analysis: {
    label: "Análise ESG",
    Icon: Leaf,
    color: "text-teal-400",
    bgClass: "bg-teal-500/10",
  },
  anomaly_detection: {
    label: "Anomalia",
    Icon: Activity,
    color: "text-red-400",
    bgClass: "bg-red-500/10",
  },
  executive_summary: {
    label: "Resumo executivo",
    Icon: FileText,
    color: "text-primary",
    bgClass: "bg-primary/10",
  },
};

const SEVERITY_CONFIG: Record<string, { label: string; className: string }> = {
  critical: {
    label: "Crítico",
    className: "bg-destructive/15 text-destructive border-destructive/20",
  },
  high: {
    label: "Alto",
    className: "bg-orange-500/15 text-orange-400 border-orange-500/20",
  },
  medium: {
    label: "Médio",
    className: "bg-amber-500/15 text-amber-400 border-amber-500/20",
  },
  low: {
    label: "Baixo",
    className: "bg-blue-500/15 text-blue-400 border-blue-500/20",
  },
  info: {
    label: "Info",
    className: "bg-muted/80 text-muted-foreground border-border/60",
  },
};

function getConfidenceBarClass(score: number): string {
  if (score >= 0.9) return "bg-emerald-500";
  if (score >= 0.75) return "bg-blue-500";
  if (score >= 0.6) return "bg-amber-500";
  return "bg-zinc-500";
}

// ─── Filter bar ───────────────────────────────────────────────────────────────

type FilterKey = InsightType | "all";

const countByType = (type: InsightType) =>
  MOCK_AI_INSIGHTS.filter((i) => i.insight_type === type).length;

const FILTERS: { key: FilterKey; label: string; count: number }[] = [
  { key: "all", label: "Todos", count: MOCK_AI_INSIGHTS.length },
  { key: "anomaly_detection", label: "Anomalias", count: countByType("anomaly_detection") },
  { key: "waste_detection", label: "Desperdícios", count: countByType("waste_detection") },
  { key: "cost_reduction", label: "Custos", count: countByType("cost_reduction") },
  { key: "esg_analysis", label: "ESG", count: countByType("esg_analysis") },
  { key: "executive_summary", label: "Resumos", count: countByType("executive_summary") },
];

// ─── Single Insight Card ──────────────────────────────────────────────────────

function InsightCard({
  insight,
  onDismiss,
}: {
  insight: AiInsight;
  onDismiss: (id: string) => void;
}) {
  const [applied, setApplied] = useState(false);
  const typeCfg = TYPE_CONFIG[insight.insight_type];
  const severity = (insight.metadata?.severity as string) ?? "info";
  const sevCfg = SEVERITY_CONFIG[severity] ?? SEVERITY_CONFIG.info!;
  const confidence = (insight.metadata?.confidence_score as number) ?? 0;
  const recommendation = insight.metadata?.recommendation as string | undefined;
  const affectedDept = insight.metadata?.affected_department as string | undefined;
  const savingsBrl =
    (insight.metadata?.estimated_savings_brl as number) ??
    (insight.metadata?.estimated_waste_cost_brl as number) ??
    (insight.metadata?.estimated_extra_cost_brl as number) ??
    null;

  const ts = new Date(insight.generated_at).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
  });

  return (
    <article className="flex flex-col gap-3 p-4 rounded-xl border border-border/50 bg-card hover:border-border/80 transition-colors">
      {/* Type + Severity */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <div
            className={cn(
              "flex size-7 items-center justify-center rounded-lg shrink-0",
              typeCfg.bgClass,
            )}
          >
            <typeCfg.Icon className={cn("size-3.5", typeCfg.color)} />
          </div>
          <span className={cn("text-[11px] font-semibold uppercase tracking-wide", typeCfg.color)}>
            {typeCfg.label}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span
            className={cn(
              "text-[10px] font-semibold px-2 py-0.5 rounded-full border shrink-0",
              sevCfg.className,
            )}
          >
            {sevCfg.label}
          </span>
          <button
            onClick={() => onDismiss(insight.id)}
            className="text-muted-foreground/50 hover:text-muted-foreground transition-colors p-0.5"
            aria-label="Dispensar insight"
          >
            <X className="size-3.5" />
          </button>
        </div>
      </div>

      {/* Title + Description */}
      <div>
        <h3 className="text-sm font-semibold text-foreground leading-snug mb-1.5">
          {insight.title}
        </h3>
        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
          {insight.description}
        </p>
      </div>

      {/* Recommendation */}
      {recommendation && (
        <div className="px-3 py-2.5 rounded-lg bg-primary/5 border border-primary/15">
          <p className="text-xs leading-relaxed text-foreground/80">
            <span className="font-semibold text-primary">Recomendação: </span>
            {recommendation}
          </p>
        </div>
      )}

      {/* Confidence + Financial impact */}
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center gap-2">
          <span className="text-[11px] text-muted-foreground shrink-0 w-16">Confiança</span>
          <div className="flex-1 h-1.5 rounded-full bg-muted/50 overflow-hidden">
            <div
              className={cn("h-full rounded-full transition-all", getConfidenceBarClass(confidence))}
              style={{ width: `${Math.round(confidence * 100)}%` }}
            />
          </div>
          <span className="text-[11px] font-semibold text-foreground tabular-nums w-9 text-right">
            {Math.round(confidence * 100)}%
          </span>
        </div>
        {savingsBrl && (
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-muted-foreground">Impacto financeiro estimado</span>
            <span className="font-semibold text-foreground tabular-nums">
              R$ {savingsBrl.toLocaleString("pt-BR")}
            </span>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-2.5 border-t border-border/30">
        <div className="flex items-center gap-1.5">
          {affectedDept && (
            <span className="text-[11px] bg-muted/50 text-muted-foreground px-2 py-0.5 rounded-full">
              {affectedDept}
            </span>
          )}
          <span className="text-[11px] text-muted-foreground/60">{ts}</span>
        </div>
        <Button
          size="sm"
          variant={applied ? "secondary" : "ghost"}
          className={cn(
            "h-6 text-[11px] px-2 gap-1",
            applied ? "text-emerald-500" : "text-primary",
          )}
          onClick={() => setApplied((v) => !v)}
        >
          {applied ? (
            <>
              <CheckCircle2 className="size-3" /> Aplicado
            </>
          ) : (
            <>
              Aplicar <ChevronRight className="size-3" />
            </>
          )}
        </Button>
      </div>
    </article>
  );
}

// ─── Panel ────────────────────────────────────────────────────────────────────

export function InsightsPanel() {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [dismissed, setDismissed] = useState<Set<string>>(new Set());
  const [showDismissed, setShowDismissed] = useState(false);

  const dismiss = (id: string) => setDismissed((prev) => new Set([...prev, id]));

  const visibleInsights = MOCK_AI_INSIGHTS.filter((i) => {
    const typeMatch = filter === "all" || i.insight_type === filter;
    const notDismissed = showDismissed || !dismissed.has(i.id);
    return typeMatch && notDismissed;
  });

  return (
    <div className="flex flex-col gap-4">
      {/* Filter chips */}
      <div className="flex flex-wrap gap-1.5">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={cn(
              "flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors",
              filter === f.key
                ? "bg-primary text-primary-foreground"
                : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            {f.label}
            <span
              className={cn(
                "tabular-nums",
                filter === f.key ? "text-primary-foreground/80" : "text-muted-foreground/60",
              )}
            >
              {f.count}
            </span>
          </button>
        ))}
      </div>

      {/* Cards */}
      {visibleInsights.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <CheckCircle2 className="size-8 text-muted-foreground/40 mb-3" />
          <p className="text-sm font-medium text-foreground">Tudo sob controle</p>
          <p className="text-xs text-muted-foreground mt-1">
            Nenhum insight ativo nesta categoria
          </p>
          {dismissed.size > 0 && !showDismissed && (
            <button
              onClick={() => setShowDismissed(true)}
              className="text-xs text-primary hover:underline mt-3"
            >
              Mostrar {dismissed.size} dispensado(s)
            </button>
          )}
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {visibleInsights.map((insight) => (
            <InsightCard key={insight.id} insight={insight} onDismiss={dismiss} />
          ))}
          {dismissed.size > 0 && !showDismissed && (
            <button
              onClick={() => setShowDismissed(true)}
              className="text-xs text-center text-muted-foreground hover:text-foreground transition-colors py-2"
            >
              {dismissed.size} insight(s) dispensado(s) — clique para mostrar
            </button>
          )}
        </div>
      )}
    </div>
  );
}
