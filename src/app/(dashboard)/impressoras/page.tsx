import type { Metadata } from "next";
import { Printer, Plus, RefreshCw, Wifi, WifiOff, AlertTriangle, Clock } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard, StatCardGrid } from "@/components/shared/stat-card";
import { DataCard } from "@/components/shared/data-card";
import { Button } from "@/components/ui/button";
import { MOCK_PRINTERS } from "@/mocks";
import { PrintersTable } from "./_components/printers-table";

export const metadata: Metadata = {
  title: "Impressoras",
};

// ─── Derived stats ─────────────────────────────────────────────────────────

const total = MOCK_PRINTERS.length;
const online = MOCK_PRINTERS.filter((p) => p.status === "online" || p.status === "idle").length;
const alerts = MOCK_PRINTERS.filter(
  (p) => p.status === "critical" || p.status === "warning",
).length;
const critical = MOCK_PRINTERS.filter((p) => p.status === "critical").length;
const offline = MOCK_PRINTERS.filter((p) => p.status === "offline").length;

export default function ImpressorasPage() {
  return (
    <>
      <PageHeader
        title="Monitoramento de Impressoras"
        description="Status em tempo real de todas as impressoras cadastradas no sistema"
      >
        <Button size="sm" variant="outline" className="gap-1.5">
          <RefreshCw className="size-3.5" />
          Atualizar
        </Button>
        <Button size="sm" className="gap-1.5">
          <Plus className="size-3.5" />
          Adicionar Impressora
        </Button>
      </PageHeader>

      <StatCardGrid columns={4}>
        <StatCard
          label="Total de Impressoras"
          value={total}
          icon={Printer}
          description="cadastradas no sistema"
        />
        <StatCard
          label="Online / Ativas"
          value={online}
          icon={Wifi}
          iconClassName="bg-emerald-500/10"
          description={`${Math.round((online / total) * 100)}% de disponibilidade`}
          trend={{ direction: "up", value: Math.round((online / total) * 100), label: `de ${total} total` }}
        />
        <StatCard
          label="Com Alertas"
          value={alerts}
          icon={AlertTriangle}
          iconClassName="bg-amber-500/10"
          description={`${critical} crítico${critical !== 1 ? "s" : ""}, ${alerts - critical} atenção`}
        />
        <StatCard
          label="Offline"
          value={offline}
          icon={WifiOff}
          iconClassName="bg-destructive/10"
          description="sem resposta SNMP"
        />
      </StatCardGrid>

      <DataCard
        title="Parque de Impressão"
        description={`${total} impressoras monitoradas — ordenadas por criticidade`}
        action={
          <div className="flex items-center gap-1.5 select-none">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60 animate-ping" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="size-3" /> Atualizado agora
            </span>
          </div>
        }
      >
        <PrintersTable />
      </DataCard>
    </>
  );
}
