import type { Metadata } from "next";
import { FileText, DollarSign, RotateCcw, Pencil } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard, StatCardGrid } from "@/components/shared/stat-card";
import { DataCard } from "@/components/shared/data-card";
import { Button } from "@/components/ui/button";
import { MOCK_USERS, MOCK_USER_RANKING } from "@/mocks";
import { formatCurrency, formatNumber } from "@/lib/utils";
import { QuotaUsersTable } from "./_components/quota-users-table";

export const metadata: Metadata = {
  title: "Gestão de Cotas",
};

// ─── Derived KPIs ──────────────────────────────────────────────────────────────

const employees = MOCK_USERS.filter((u) => u.monthly_quota > 0);
const totalQuota = employees.reduce((s, u) => s + u.monthly_quota, 0);
const totalUsed = employees.reduce((s, u) => s + u.current_month_pages, 0);

const rankMap = Object.fromEntries(MOCK_USER_RANKING.map((r) => [r.user_id, r]));
const totalCost = MOCK_USERS.reduce(
  (s, u) => s + (rankMap[u.id]?.cost_total ?? u.current_month_pages * 0.1),
  0,
);

const overLimitCount = employees.filter(
  (u) => u.current_month_pages > u.monthly_quota,
).length;

const nearLimitCount = employees.filter((u) => {
  const pct = (u.current_month_pages / u.monthly_quota) * 100;
  return pct >= 80 && pct < 100;
}).length;

export default function CotasPage() {
  return (
    <>
      <PageHeader
        title="Gestão de Cotas de Impressão"
        description="Controle de limites mensais de páginas por usuário e setor"
      >
        <Button size="sm" variant="outline" className="gap-1.5">
          <RotateCcw className="size-3.5" />
          Resetar Cotas
        </Button>
        <Button size="sm" className="gap-1.5">
          <Pencil className="size-3.5" />
          Editar Cotas
        </Button>
      </PageHeader>

      <StatCardGrid columns={3}>
        <StatCard
          label="Limite Mensal Total"
          value={formatNumber(totalQuota)}
          icon={FileText}
          description={`${employees.length} colaboradores com cota ativa`}
        />
        <StatCard
          label="Páginas Utilizadas"
          value={formatNumber(totalUsed)}
          icon={FileText}
          description={`${((totalUsed / totalQuota) * 100).toFixed(1)}% da cota total — ${nearLimitCount} próximos do limite`}
          iconClassName={overLimitCount > 0 ? "bg-destructive/10" : undefined}
          valueClassName={overLimitCount > 0 ? "text-destructive" : undefined}
        />
        <StatCard
          label="Custo Estimado"
          value={formatCurrency(totalCost)}
          icon={DollarSign}
          description="com base no consumo atual do mês"
        />
      </StatCardGrid>

      <DataCard
        title="Cotas por Usuário"
        description={`${employees.length} colaboradores · ${overLimitCount > 0 ? `${overLimitCount} acima do limite · ` : ""}${nearLimitCount} próximos do limite`}
        action={
          overLimitCount > 0 ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-destructive/10 px-2.5 py-0.5 text-xs font-medium text-destructive">
              <span className="size-1.5 rounded-full bg-destructive" />
              {overLimitCount} excedeu cota
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-500">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              Tudo dentro do limite
            </span>
          )
        }
      >
        <QuotaUsersTable />
      </DataCard>

      {/* Sector totals */}
      <DataCard
        title="Resumo por Setor"
        description="Cotas consumidas no mês em curso por departamento"
      >
        <div className="flex flex-col divide-y divide-border/30">
          {Object.entries(
            employees.reduce<
              Record<string, { name: string; used: number; quota: number }>
            >((acc, u) => {
              const dept = u.department_id ?? "unknown";
              if (!acc[dept]) {
                const deptUsers = employees.filter((e) => e.department_id === dept);
                acc[dept] = {
                  name: rankMap[u.id]
                    ? MOCK_USER_RANKING.find((r) => r.user_id === u.id)
                        ?.department_name ?? dept
                    : dept,
                  used: 0,
                  quota: 0,
                };
                // Resolve dept name from any ranking entry in this dept
                const ranked = MOCK_USER_RANKING.find((r) =>
                  deptUsers.some((du) => du.id === r.user_id),
                );
                if (ranked) acc[dept].name = ranked.department_name;
              }
              acc[dept].used += u.current_month_pages;
              acc[dept].quota += u.monthly_quota;
              return acc;
            }, {}),
          )
            .sort(([, a], [, b]) => b.used - a.used)
            .map(([deptId, dept]) => {
              const pct = Math.min(100, (dept.used / dept.quota) * 100);
              const isOver = pct >= 100;
              const isHigh = pct >= 80 && !isOver;
              return (
                <div
                  key={deptId}
                  className="flex items-center gap-3 py-2.5 text-xs rounded-md px-2 -mx-2 hover:bg-muted/30 transition-colors"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-medium text-foreground truncate">
                        {dept.name !== deptId ? dept.name : deptId}
                      </span>
                      <span className="text-muted-foreground tabular-nums shrink-0">
                        {formatNumber(dept.used)} / {formatNumber(dept.quota)}
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-muted/50 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${isOver ? "bg-destructive/70" : isHigh ? "bg-amber-500/70" : "bg-primary/50"}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                  <span
                    className={`w-12 text-right font-semibold tabular-nums shrink-0 ${isOver ? "text-destructive" : isHigh ? "text-amber-500" : "text-muted-foreground"}`}
                  >
                    {pct.toFixed(0)}%
                  </span>
                </div>
              );
            })}
        </div>
      </DataCard>
    </>
  );
}
