import type { Metadata } from "next";
import { FileText, Plus } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ExecutiveSummaryCards } from "./_components/executive-summary-cards";
import { ReportsHistoryTable } from "./_components/reports-history-table";
import { ScheduledReports } from "./_components/scheduled-reports";
import { EsgReportPreview } from "./_components/esg-report-preview";
import { CostAnalysisReport } from "./_components/cost-analysis-report";

export const metadata: Metadata = {
  title: "Relatórios",
};

export default function RelatoriosPage() {
  return (
    <>
      <PageHeader
        title="Relatórios Executivos"
        description="Central de geração, exportação e agendamento de relatórios operacionais e estratégicos"
      >
        <Button size="sm" variant="outline" className="gap-1.5">
          <FileText className="size-3.5" />
          Gerar Relatório
        </Button>
        <Button size="sm" className="gap-1.5">
          <Plus className="size-3.5" />
          Novo Agendamento
        </Button>
      </PageHeader>

      {/* Summary KPIs */}
      <ExecutiveSummaryCards />

      {/* Tabbed content */}
      <Tabs defaultValue="historico" className="mt-2">
        <TabsList className="w-full sm:w-auto">
          <TabsTrigger value="historico">Histórico</TabsTrigger>
          <TabsTrigger value="esg">ESG / Ambiental</TabsTrigger>
          <TabsTrigger value="custos">Análise de Custos</TabsTrigger>
          <TabsTrigger value="agendamentos">Agendamentos</TabsTrigger>
        </TabsList>

        <TabsContent value="historico" className="mt-4">
          <ReportsHistoryTable />
        </TabsContent>

        <TabsContent value="esg" className="mt-4">
          <EsgReportPreview />
        </TabsContent>

        <TabsContent value="custos" className="mt-4">
          <CostAnalysisReport />
        </TabsContent>

        <TabsContent value="agendamentos" className="mt-4">
          <ScheduledReports />
        </TabsContent>
      </Tabs>
    </>
  );
}
