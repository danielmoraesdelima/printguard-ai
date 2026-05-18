import {
  FileText,
  Clock,
  CalendarClock,
  TrendingDown,
} from "lucide-react";
import { StatCard, StatCardGrid } from "@/components/shared/stat-card";
import { MOCK_REPORTS } from "@/mocks/reports";
import { MOCK_SCHEDULED_REPORTS } from "@/mocks/reports";

function computeSummary() {
  const total = MOCK_REPORTS.length;
  const lastReport = MOCK_REPORTS[0];
  const activeSchedules = MOCK_SCHEDULED_REPORTS.filter((s) => s.active).length;

  const thisMontStart = "2026-05-01";
  const thisMonthReports = MOCK_REPORTS.filter(
    (r) => r.generated_at >= thisMontStart,
  ).length;

  const lastMonthStart = "2026-04-01";
  const lastMonthEnd = "2026-04-30";
  const lastMonthReports = MOCK_REPORTS.filter(
    (r) => r.generated_at >= lastMonthStart && r.generated_at <= lastMonthEnd + "T23:59:59Z",
  ).length;

  return { total, lastReport, activeSchedules, thisMonthReports, lastMonthReports };
}

export function ExecutiveSummaryCards() {
  const { total, lastReport, activeSchedules, thisMonthReports, lastMonthReports } =
    computeSummary();

  const lastGeneratedLabel = lastReport
    ? new Intl.DateTimeFormat("pt-BR", {
        day: "2-digit",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
      }).format(new Date(lastReport.generated_at))
    : "—";

  const trendPct =
    lastMonthReports > 0
      ? ((thisMonthReports - lastMonthReports) / lastMonthReports) * 100
      : 0;

  return (
    <StatCardGrid columns={4}>
      <StatCard
        label="Total de Relatórios"
        value={total}
        description="Gerados desde o início"
        icon={FileText}
      />
      <StatCard
        label="Último Relatório"
        value={lastGeneratedLabel}
        description="Resumo Executivo Parcial"
        icon={Clock}
      />
      <StatCard
        label="Agendamentos Ativos"
        value={activeSchedules}
        description="Envios automáticos"
        icon={CalendarClock}
        trend={{ direction: "neutral", value: 0 }}
      />
      <StatCard
        label="Relatórios Este Mês"
        value={thisMonthReports}
        description={`${lastMonthReports} no mês anterior`}
        icon={TrendingDown}
        trend={{
          direction: trendPct >= 0 ? "up" : "down",
          value: Math.abs(trendPct),
        }}
      />
    </StatCardGrid>
  );
}
