import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Printer,
  RefreshCw,
  Pencil,
  Wifi,
  WifiOff,
  AlertTriangle,
  AlertCircle,
  Clock,
  CheckCircle2,
  Activity,
  Hash,
  Network,
  MapPin,
  Building2,
  Calendar,
  TrendingDown,
  Leaf,
  FileText,
  XCircle,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard, StatCardGrid } from "@/components/shared/stat-card";
import { DataCard } from "@/components/shared/data-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  cn,
  formatNumber,
  formatRelativeTime,
} from "@/lib/utils";
import {
  MOCK_PRINTERS,
  MOCK_SNAPSHOTS,
  MOCK_NOTIFICATIONS,
  MOCK_TONER_REPLACEMENTS,
  MOCK_AI_INSIGHTS,
  MOCK_TONER_STOCK,
  MOCK_USERS,
} from "@/mocks";
import type { PrinterStatus, NotificationType, InsightType } from "@/types";
import { computeHealthScore } from "../_components/printers-table";

export const metadata: Metadata = {
  title: "Detalhes da Impressora",
};

interface Props {
  params: Promise<{ id: string }>;
}

// ─── Config ───────────────────────────────────────────────────────────────────

const STATUS_BADGE: Record<
  PrinterStatus,
  { label: string; variant: "default" | "secondary" | "destructive" | "outline" }
> = {
  online: { label: "Online", variant: "default" },
  idle: { label: "Inativo", variant: "secondary" },
  warning: { label: "Atenção", variant: "outline" },
  critical: { label: "Crítico", variant: "destructive" },
  offline: { label: "Offline", variant: "outline" },
};

const NOTIF_ICON: Record<NotificationType, React.ComponentType<{ className?: string }>> = {
  toner_critical: AlertTriangle,
  toner_low: AlertCircle,
  printer_offline: WifiOff,
  printer_error: XCircle,
  quota_low: AlertCircle,
  quota_exceeded: AlertTriangle,
};

const NOTIF_COLOR: Record<NotificationType, string> = {
  toner_critical: "text-destructive",
  toner_low: "text-amber-400",
  printer_offline: "text-zinc-400",
  printer_error: "text-destructive",
  quota_low: "text-amber-400",
  quota_exceeded: "text-destructive",
};

const INSIGHT_ICON: Record<InsightType, React.ComponentType<{ className?: string }>> = {
  waste_detection: AlertTriangle,
  cost_reduction: TrendingDown,
  esg_analysis: Leaf,
  anomaly_detection: Activity,
  executive_summary: FileText,
};

const INSIGHT_COLOR: Record<InsightType, string> = {
  waste_detection: "text-amber-500",
  cost_reduction: "text-emerald-500",
  esg_analysis: "text-teal-400",
  anomaly_detection: "text-red-400",
  executive_summary: "text-primary",
};

// ─── Toner level bar ──────────────────────────────────────────────────────────

function TonerBar({
  label,
  value,
  colorClass,
  barColorClass,
  alertClass,
}: {
  label: string;
  value: number;
  colorClass: string;
  barColorClass: string;
  alertClass?: string;
}) {
  const isCritical = value <= 10;
  const isLow = value <= 25;

  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-1.5 w-28 shrink-0">
        <span className={cn("size-2.5 rounded-full shrink-0", colorClass)} />
        <span className="text-xs font-medium text-muted-foreground">{label}</span>
      </div>
      <div className="flex-1 h-2 rounded-full bg-muted/50 overflow-hidden">
        <div
          className={cn(
            "h-full rounded-full transition-all",
            isCritical ? (alertClass ?? "bg-destructive") : isLow ? "bg-amber-500" : barColorClass,
          )}
          style={{ width: `${value}%` }}
        />
      </div>
      <div className="flex items-center gap-2 w-24 shrink-0 justify-end">
        <span
          className={cn(
            "text-sm font-bold tabular-nums",
            isCritical ? "text-destructive" : isLow ? "text-amber-400" : "text-foreground",
          )}
        >
          {value}%
        </span>
        {isCritical && (
          <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-destructive/15 text-destructive border border-destructive/20">
            Crítico
          </span>
        )}
        {!isCritical && isLow && (
          <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/20">
            Baixo
          </span>
        )}
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function ImpressoraDetailPage({ params }: Props) {
  const { id } = await params;

  const printer = MOCK_PRINTERS.find((p) => p.id === id);
  if (!printer) notFound();

  const snap = MOCK_SNAPSHOTS[id];
  const health = computeHealthScore(printer);
  const isColor = snap
    ? snap.toner_level_cyan > 0 || snap.toner_level_magenta > 0
    : false;

  // Related data
  const printerAlerts = MOCK_NOTIFICATIONS.filter((n) => n.printer_id === id).slice(0, 6);
  const replacements = MOCK_TONER_REPLACEMENTS.filter((r) => r.printer_id === id);

  // AI insights affecting this printer
  const relatedInsights = MOCK_AI_INSIGHTS.filter((ins) => {
    const entity = ins.metadata?.affected_entity as string | undefined;
    const printers = ins.metadata?.affected_printers as string[] | undefined;
    return entity === id || printers?.includes(id);
  }).slice(0, 3);

  // Timeline: merge alerts + replacements, sort by date desc
  type TimelineItem =
    | { kind: "alert"; date: string; message: string; type: NotificationType }
    | { kind: "replacement"; date: string; userId: string; stockId: string };

  const timeline: TimelineItem[] = [
    ...printerAlerts.map((n) => ({
      kind: "alert" as const,
      date: n.generated_at,
      message: n.message,
      type: n.type,
    })),
    ...replacements.map((r) => ({
      kind: "replacement" as const,
      date: r.replacement_date,
      userId: r.replaced_by_user_id,
      stockId: r.toner_stock_id,
    })),
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const healthLabel =
    health >= 85 ? "Ótimo" : health >= 70 ? "Bom" : health >= 50 ? "Regular" : "Crítico";

  const statusCfg = STATUS_BADGE[printer.status];

  return (
    <>
      {/* Back link */}
      <div className="flex items-center gap-2 -mt-2">
        <Button render={<Link href="/impressoras" />} nativeButton={false} size="sm" variant="ghost" className="h-7 gap-1.5">
          <ArrowLeft className="size-3.5" />
          Impressoras
        </Button>
      </div>

      {/* Header */}
      <PageHeader
        title={printer.model}
        description={`${printer.location} · ${printer.ip_address}`}
      >
        <Badge
          variant={statusCfg.variant}
          className={cn(
            "text-xs font-semibold",
            printer.status === "online" && "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
            printer.status === "warning" && "bg-amber-500/15 text-amber-400 border-amber-500/30",
            printer.status === "critical" && "bg-destructive/15 text-destructive border-destructive/30",
            printer.status === "offline" && "bg-muted/80 text-muted-foreground border-border",
            printer.status === "idle" && "bg-blue-500/15 text-blue-400 border-blue-500/30",
          )}
        >
          {statusCfg.label}
        </Badge>
        <Button size="sm" variant="outline" className="gap-1.5">
          <RefreshCw className="size-3.5" />
          Atualizar
        </Button>
        <Button size="sm" variant="outline" className="gap-1.5">
          <Pencil className="size-3.5" />
          Editar
        </Button>
        <Button size="sm">Registrar Troca de Toner</Button>
      </PageHeader>

      {/* KPIs */}
      <StatCardGrid columns={4}>
        <StatCard
          label="Saúde Geral"
          value={`${health}%`}
          icon={Activity}
          iconClassName={
            health >= 85
              ? "bg-emerald-500/10"
              : health >= 70
                ? "bg-blue-500/10"
                : health >= 50
                  ? "bg-amber-500/10"
                  : "bg-destructive/10"
          }
          description={healthLabel}
        />
        <StatCard
          label="Toner Preto"
          value={snap ? `${snap.toner_level_black}%` : "—"}
          icon={Printer}
          iconClassName={
            snap && snap.toner_level_black <= 10
              ? "bg-destructive/10"
              : snap && snap.toner_level_black <= 25
                ? "bg-amber-500/10"
                : "bg-muted/30"
          }
          description={
            snap
              ? snap.toner_level_black <= 10
                ? "Nível crítico — substituir"
                : snap.toner_level_black <= 25
                  ? "Nível baixo — atenção"
                  : "Nível adequado"
              : "Dados indisponíveis"
          }
        />
        <StatCard
          label="Total de Páginas"
          value={snap ? formatNumber(snap.page_count_total) : "—"}
          icon={FileText}
          description={
            snap
              ? `${formatNumber(snap.page_count_black)} P&B · ${formatNumber(snap.page_count_color)} cor`
              : "Dados indisponíveis"
          }
        />
        <StatCard
          label="Última Leitura SNMP"
          value={
            snap
              ? new Date(snap.snmp_timestamp).toLocaleString("pt-BR", {
                  day: "2-digit",
                  month: "2-digit",
                  hour: "2-digit",
                  minute: "2-digit",
                })
              : "—"
          }
          icon={Clock}
          iconClassName={printer.status === "offline" ? "bg-destructive/10" : "bg-muted/30"}
          description={snap ? "última resposta SNMP" : "Sem resposta"}
        />
      </StatCardGrid>

      {/* Main content */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        {/* Left column: Toner + Device info */}
        <div className="flex flex-col gap-4 lg:col-span-2">
          {/* Toner levels */}
          <DataCard
            title="Níveis de Toner"
            description="Leitura SNMP mais recente"
            action={
              snap ? (
                <span className="text-[11px] text-muted-foreground/60" suppressHydrationWarning>
                  {formatRelativeTime(snap.snmp_timestamp)}
                </span>
              ) : undefined
            }
          >
            {snap ? (
              <div className="flex flex-col gap-3">
                <TonerBar
                  label="Preto (K)"
                  value={snap.toner_level_black}
                  colorClass="bg-zinc-400"
                  barColorClass="bg-foreground/50"
                />
                {isColor && (
                  <>
                    <TonerBar
                      label="Ciano (C)"
                      value={snap.toner_level_cyan}
                      colorClass="bg-cyan-500"
                      barColorClass="bg-cyan-500"
                    />
                    <TonerBar
                      label="Magenta (M)"
                      value={snap.toner_level_magenta}
                      colorClass="bg-pink-500"
                      barColorClass="bg-pink-500"
                    />
                    <TonerBar
                      label="Amarelo (Y)"
                      value={snap.toner_level_yellow}
                      colorClass="bg-yellow-500"
                      barColorClass="bg-yellow-500"
                    />
                  </>
                )}

                <Separator className="opacity-30" />

                {/* Page distribution */}
                {snap.page_count_total > 0 && (
                  <div className="flex flex-col gap-1.5">
                    <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-wide">
                      Distribuição de páginas
                    </p>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 rounded-full bg-muted/50 overflow-hidden flex">
                        <div
                          className="h-full bg-foreground/40 rounded-l-full"
                          style={{
                            width: `${(snap.page_count_black / snap.page_count_total) * 100}%`,
                          }}
                        />
                        {snap.page_count_color > 0 && (
                          <div
                            className="h-full bg-cyan-500/60"
                            style={{
                              width: `${(snap.page_count_color / snap.page_count_total) * 100}%`,
                            }}
                          />
                        )}
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <span className="size-2 rounded-full bg-foreground/40 inline-block" />
                        P&B: {formatNumber(snap.page_count_black)}
                      </span>
                      {snap.page_count_color > 0 && (
                        <span className="flex items-center gap-1">
                          <span className="size-2 rounded-full bg-cyan-500/60 inline-block" />
                          Cor: {formatNumber(snap.page_count_color)}
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center justify-center py-8 text-center">
                <div>
                  <Printer className="size-8 text-muted-foreground/30 mb-2 mx-auto" />
                  <p className="text-xs text-muted-foreground">Dados indisponíveis</p>
                </div>
              </div>
            )}
          </DataCard>

          {/* Device info */}
          <DataCard title="Informações do Dispositivo" description="Dados de cadastro e rede">
            <div className="flex flex-col divide-y divide-border/30">
              {[
                { Icon: Hash, label: "Número de série", value: printer.serial_number },
                { Icon: Network, label: "Endereço IP", value: printer.ip_address },
                {
                  Icon: Building2,
                  label: "Setor",
                  value: printer.department?.name ?? printer.department_id,
                },
                { Icon: MapPin, label: "Localização", value: printer.location },
                {
                  Icon: Calendar,
                  label: "Instalado em",
                  value: printer.created_at
                    ? new Date(printer.created_at).toLocaleDateString("pt-BR", {
                        day: "2-digit",
                        month: "long",
                        year: "numeric",
                      })
                    : "—",
                },
                { Icon: Wifi, label: "SNMP Community", value: printer.snmp_community },
              ].map(({ Icon, label, value }) => (
                <div
                  key={label}
                  className="flex items-start gap-3 py-2.5 first:pt-0 last:pb-0"
                >
                  <div className="flex size-6 shrink-0 items-center justify-center rounded-md bg-muted/40 mt-0.5">
                    <Icon className="size-3 text-muted-foreground/60" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] text-muted-foreground/70">{label}</p>
                    <p className="text-xs font-medium text-foreground truncate">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </DataCard>
        </div>

        {/* Right column: Alerts + AI insights + Timeline */}
        <div className="flex flex-col gap-4 lg:col-span-3">
          {/* Active alerts */}
          {printerAlerts.length > 0 && (
            <DataCard
              title="Alertas Ativos"
              description={`${printerAlerts.filter((n) => !n.read).length} não lido${printerAlerts.filter((n) => !n.read).length !== 1 ? "s" : ""}`}
            >
              <div className="flex flex-col divide-y divide-border/30">
                {printerAlerts.map((notif) => {
                  const NIcon = NOTIF_ICON[notif.type];
                  const color = NOTIF_COLOR[notif.type];
                  return (
                    <div key={notif.id} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
                      <div
                        className={cn(
                          "flex size-7 shrink-0 items-center justify-center rounded-lg mt-0.5",
                          notif.type === "toner_critical" || notif.type === "printer_error"
                            ? "bg-destructive/10"
                            : "bg-amber-500/10",
                        )}
                      >
                        <NIcon className={cn("size-3.5", color)} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-foreground leading-relaxed">{notif.message}</p>
                        <p className="text-[11px] text-muted-foreground/60 mt-0.5" suppressHydrationWarning>
                          {formatRelativeTime(notif.generated_at)}
                        </p>
                      </div>
                      {!notif.read && (
                        <span className="size-1.5 rounded-full bg-primary shrink-0 mt-2" />
                      )}
                    </div>
                  );
                })}
              </div>
            </DataCard>
          )}

          {/* AI insights */}
          {relatedInsights.length > 0 && (
            <DataCard
              title="Insights de IA"
              description="Análises automáticas relacionadas a esta impressora"
              action={
                <Badge variant="secondary" className="text-[10px] font-medium">
                  Powered by AI
                </Badge>
              }
            >
              <div className="flex flex-col gap-3">
                {relatedInsights.map((ins) => {
                  const IIcon = INSIGHT_ICON[ins.insight_type];
                  const iColor = INSIGHT_COLOR[ins.insight_type];
                  const severity = ins.metadata?.severity as string | undefined;
                  const conf = ((ins.metadata?.confidence_score as number) ?? 0) * 100;
                  return (
                    <div
                      key={ins.id}
                      className="p-3 rounded-lg border border-border/40 bg-muted/20 flex flex-col gap-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <IIcon className={cn("size-3.5 shrink-0", iColor)} />
                          <p className="text-xs font-semibold text-foreground leading-snug">
                            {ins.title}
                          </p>
                        </div>
                        {severity && (
                          <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full shrink-0 bg-muted/80 text-muted-foreground border border-border/60">
                            {conf.toFixed(0)}% conf.
                          </span>
                        )}
                      </div>
                      {typeof ins.metadata?.recommendation === "string" && (
                        <p className="text-[11px] text-muted-foreground leading-relaxed">
                          {ins.metadata.recommendation}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </DataCard>
          )}

          {/* Activity timeline */}
          <DataCard
            title="Histórico de Atividade"
            description={`${replacements.length} troca${replacements.length !== 1 ? "s" : ""} de toner · ${printerAlerts.length} alerta${printerAlerts.length !== 1 ? "s" : ""}`}
          >
            {timeline.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <Clock className="size-8 text-muted-foreground/30 mb-2" />
                <p className="text-xs text-muted-foreground">Nenhum evento registrado</p>
              </div>
            ) : (
              <div className="relative flex flex-col gap-0">
                {/* Vertical line */}
                <div className="absolute left-[15px] top-4 bottom-4 w-px bg-border/40" />

                {timeline.map((item, i) => {
                  if (item.kind === "replacement") {
                    const user = MOCK_USERS.find((u) => u.id === item.userId);
                    const stock = MOCK_TONER_STOCK.find((s) => s.id === item.stockId);
                    return (
                      <div key={`repl-${i}`} className="flex items-start gap-3 pb-4 last:pb-0">
                        <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 border border-emerald-500/20 z-10 relative">
                          <CheckCircle2 className="size-3.5 text-emerald-500" />
                        </div>
                        <div className="flex-1 min-w-0 pt-1">
                          <p className="text-xs font-semibold text-foreground">
                            Troca de toner
                            {stock && (
                              <span className="font-normal text-muted-foreground">
                                {" "}
                                — {stock.model} ({stock.color === "black" ? "preto" : stock.color})
                              </span>
                            )}
                          </p>
                          <p className="text-[11px] text-muted-foreground/70 mt-0.5">
                            {user?.name ?? item.userId} ·{" "}
                            {new Date(item.date).toLocaleDateString("pt-BR", {
                              day: "2-digit",
                              month: "2-digit",
                              year: "2-digit",
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </p>
                        </div>
                      <span className="text-[10px] text-muted-foreground/50 shrink-0 pt-1" suppressHydrationWarning>
                          {formatRelativeTime(item.date)}
                        </span>
                    </div>
                    );
                  }

                  // Alert item
                  const NIcon = NOTIF_ICON[item.type];
                  const color = NOTIF_COLOR[item.type];
                  const isCritical =
                    item.type === "toner_critical" || item.type === "printer_error" || item.type === "printer_offline";

                  return (
                    <div key={`alert-${i}`} className="flex items-start gap-3 pb-4 last:pb-0">
                      <div
                        className={cn(
                          "flex size-8 shrink-0 items-center justify-center rounded-full z-10 relative border",
                          isCritical
                            ? "bg-destructive/10 border-destructive/20"
                            : "bg-amber-500/10 border-amber-500/20",
                        )}
                      >
                        <NIcon className={cn("size-3.5", color)} />
                      </div>
                      <div className="flex-1 min-w-0 pt-1">
                        <p className="text-xs text-foreground leading-relaxed line-clamp-2">
                          {item.message}
                        </p>
                        <p className="text-[11px] text-muted-foreground/70 mt-0.5">
                          {new Date(item.date).toLocaleDateString("pt-BR", {
                            day: "2-digit",
                            month: "2-digit",
                            year: "2-digit",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>
                      <span className="text-[10px] text-muted-foreground/50 shrink-0 pt-1" suppressHydrationWarning>
                        {formatRelativeTime(item.date)}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </DataCard>
        </div>
      </div>
    </>
  );
}
