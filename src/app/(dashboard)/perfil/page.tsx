import type { Metadata } from "next";
import { FileText, DollarSign, BarChart3, Leaf } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard, StatCardGrid } from "@/components/shared/stat-card";
import { ChartWrapper } from "@/components/shared/chart-wrapper";
import { DataCard } from "@/components/shared/data-card";
import { EmptyState } from "@/components/shared/empty-state";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { MOCK_USERS, MOCK_USER_RANKING, MOCK_DEPARTMENTS } from "@/mocks";
import { formatCurrency, formatNumber, initials } from "@/lib/utils";
import { ProfileMonthlyChart } from "./_components/profile-monthly-chart";

export const metadata: Metadata = {
  title: "Meu Perfil",
};

// ─── Logged-in user: Ricardo Almeida (IT Manager) ─────────────────────────────
const USER_ID = "user-02";
const user = MOCK_USERS.find((u) => u.id === USER_ID)!;
const userRank = MOCK_USER_RANKING.find((r) => r.user_id === USER_ID);
const dept = MOCK_DEPARTMENTS.find((d) => d.id === user.department_id);

const pagesUsed = user.current_month_pages; // 112
const quota = user.monthly_quota; // 500
const remaining = quota - pagesUsed; // 388
const quotaPct = Math.min(100, (pagesUsed / quota) * 100); // 22.4%
const costEstimate = userRank?.cost_total ?? pagesUsed * 0.1; // R$ 11.20

// All pages are P&B for TI dept (0% color)
const pagesBW = pagesUsed;
const pagesColor = 0;

// Sector peers (exclude admin, same dept)
const sectorPeers = MOCK_USERS.filter(
  (u) => u.department_id === user.department_id && u.id !== user.id && u.monthly_quota > 0,
);
const sectorAvg =
  sectorPeers.length > 0
    ? Math.round(
        sectorPeers.reduce((s, u) => s + u.current_month_pages, 0) / sectorPeers.length,
      )
    : 0;
const vsAvgPct =
  sectorAvg > 0 ? Math.round(((pagesUsed - sectorAvg) / sectorAvg) * 100) : 0;

// ESG estimate (individual contribution, YTD Jan–May 2026)
// 586 estimated pages YTD × conversion factors
const ytdPages = 586;
const co2Saved = (ytdPages * 0.0048).toFixed(2); // kg
const paperSaved = (ytdPages * 0.005).toFixed(2); // kg

const ROLE_LABELS: Record<string, string> = {
  admin: "Administrador",
  it_manager: "Gestor de TI",
  user: "Usuário",
};

export default function PerfilPage() {
  return (
    <>
      <PageHeader
        title="Meu Perfil"
        description="Saldo de cotas, histórico de impressão e métricas pessoais"
      />

      {/* Profile Card */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <Avatar className="size-16 ring-2 ring-border/40 ring-offset-2 ring-offset-background">
              <AvatarFallback className="text-xl font-semibold bg-primary/10 text-primary">
                {initials(user.name)}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col gap-1.5 flex-1 min-w-0">
              <h2 className="text-lg font-semibold">{user.name}</h2>
              <p className="text-sm text-muted-foreground">{user.email}</p>
              <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                <Badge variant="secondary" className="text-xs">
                  {ROLE_LABELS[user.role]}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  {dept?.name ?? "—"}
                </Badge>
              </div>
            </div>

            {/* Quota gauge */}
            <div className="flex flex-col gap-1.5 shrink-0 min-w-[140px]">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Cota do mês</span>
              <span className="font-semibold text-foreground tabular-nums">
                {quotaPct.toFixed(0)}%
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-muted/50 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${quotaPct >= 100 ? "bg-destructive/70" : quotaPct >= 80 ? "bg-amber-500/70" : "bg-primary/70"}`}
                style={{ width: `${quotaPct}%` }}
              />
            </div>
            <p className="text-xs text-muted-foreground">
              {formatNumber(pagesUsed)} / {formatNumber(quota)} páginas
            </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* KPI Cards */}
      <StatCardGrid columns={4}>
        <StatCard
          label="Saldo de Cotas"
          value={formatNumber(remaining)}
          icon={FileText}
          description={`páginas restantes — ${(100 - quotaPct).toFixed(0)}% livre`}
          trend={{ direction: "down", value: quotaPct, label: "utilizado" }}
        />
        <StatCard
          label="Páginas P&B"
          value={pagesBW}
          icon={FileText}
          description="impressas este mês"
        />
        <StatCard
          label="Páginas Coloridas"
          value={pagesColor}
          icon={FileText}
          description="impressas este mês"
        />
        <StatCard
          label="Custo Estimado"
          value={formatCurrency(costEstimate)}
          icon={DollarSign}
          description="do consumo pessoal no mês"
        />
      </StatCardGrid>

      {/* Charts and comparisons */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ChartWrapper
          title="Consumo Mensal"
          description="Páginas P&B impressas — Dez/25 a Mai/26"
          height={260}
        >
          <ProfileMonthlyChart />
        </ChartWrapper>

        <DataCard
          title="Comparativo com o Setor"
          description={`Seu consumo vs. média dos colegas em ${dept?.name ?? "—"}`}
        >
          <div className="flex flex-col gap-5">
            {/* Side by side comparison */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5 p-3 rounded-lg bg-primary/5 border border-primary/15 transition-colors hover:bg-primary/8">
                <span className="text-[11px] text-muted-foreground">Seu consumo</span>
                <span className="text-2xl font-bold text-primary tabular-nums leading-tight">
                  {formatNumber(pagesUsed)}
                </span>
                <span className="text-[11px] text-muted-foreground">páginas / mês</span>
              </div>
              <div className="flex flex-col gap-1.5 p-3 rounded-lg bg-muted/30 border border-border/50">
                <span className="text-[11px] text-muted-foreground">Média do setor</span>
                <span className="text-2xl font-bold text-foreground tabular-nums leading-tight">
                  {formatNumber(sectorAvg)}
                </span>
                <span className="text-[11px] text-muted-foreground">páginas / mês</span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span
                className={`font-semibold ${vsAvgPct > 0 ? "text-amber-500" : "text-emerald-500"}`}
              >
                {vsAvgPct > 0 ? "+" : ""}
                {vsAvgPct}%
              </span>
              <span>
                {vsAvgPct > 0
                  ? "acima da média do departamento"
                  : vsAvgPct < 0
                    ? "abaixo da média do departamento"
                    : "igual à média do departamento"}
              </span>
            </div>

            <Separator className="opacity-30" />

            {/* ESG estimate */}
            <div className="flex flex-col gap-2">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                Impacto ambiental estimado — YTD 2026
              </p>
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center gap-2">
                  <Leaf className="size-3.5 text-emerald-500 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-emerald-500">{co2Saved} kg</p>
                    <p className="text-xs text-muted-foreground">CO₂ evitado</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <FileText className="size-3.5 text-primary shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-primary">{paperSaved} kg</p>
                    <p className="text-xs text-muted-foreground">papel economizado</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </DataCard>
      </div>

      {/* Print history */}
      <DataCard
        title="Histórico de Impressões"
        description="Trabalhos de impressão registrados no sistema"
      >
        <EmptyState
          icon={BarChart3}
          title="Nenhuma impressão registrada"
          description="Seu histórico de trabalhos de impressão aparecerá aqui quando integrado ao sistema de monitoramento"
          size="sm"
        />
      </DataCard>
    </>
  );
}
