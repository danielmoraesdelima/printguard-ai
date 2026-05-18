"use client";

import { useState } from "react";
import {
  CalendarClock,
  FileText,
  FileSpreadsheet,
  Mail,
  Users,
  Clock,
  RefreshCw,
  ToggleLeft,
  ToggleRight,
  MoreHorizontal,
  Pencil,
  Trash2,
  Play,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { DataCard } from "@/components/shared/data-card";
import { cn } from "@/lib/utils";
import { MOCK_SCHEDULED_REPORTS, type ScheduledReport } from "@/mocks/reports";

const FREQ_LABELS: Record<ScheduledReport["frequency"], string> = {
  monthly: "Mensal",
  weekly: "Semanal",
  quarterly: "Trimestral",
};

const TYPE_COLORS: Record<ScheduledReport["report_type"], string> = {
  executive: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  department: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  user: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  environmental: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
};

function formatNextRun(iso: string): string {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}

function ScheduledReportCard({ schedule }: { schedule: ScheduledReport }) {
  const [active, setActive] = useState(schedule.active);
  const [runTriggered, setRunTriggered] = useState(false);

  const handleRunNow = () => {
    setRunTriggered(true);
    setTimeout(() => setRunTriggered(false), 3000);
  };

  return (
    <div
      className={cn(
        "rounded-lg border border-border/60 p-4 transition-all",
        active ? "bg-card" : "bg-muted/20 opacity-60",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        {/* Left: info */}
        <div className="flex items-start gap-3 min-w-0">
          <div
            className={cn(
              "mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md",
              TYPE_COLORS[schedule.report_type],
            )}
          >
            {schedule.format === "pdf" ? (
              <FileText className="size-4" />
            ) : (
              <FileSpreadsheet className="size-4" />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-semibold text-foreground truncate">
                {schedule.name}
              </span>
              <Badge
                variant="outline"
                className={cn(
                  "text-[10px] h-4",
                  active
                    ? "border-emerald-500/30 text-emerald-600 dark:text-emerald-400"
                    : "text-muted-foreground",
                )}
              >
                {active ? "Ativo" : "Inativo"}
              </Badge>
            </div>

            <p className="mt-0.5 text-xs text-muted-foreground line-clamp-1">
              {schedule.description}
            </p>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5">
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <RefreshCw className="size-3" />
                {FREQ_LABELS[schedule.frequency]} · dia {schedule.day_of_month} às{" "}
                {schedule.time}
              </span>
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="size-3" />
                Próx.: {formatNextRun(schedule.next_run)}
              </span>
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Mail className="size-3" />
                {schedule.recipients.length} destinatário
                {schedule.recipients.length !== 1 ? "s" : ""}
              </span>
            </div>

            <div className="mt-1.5 flex flex-wrap items-center gap-1">
              {schedule.recipients.map((email) => (
                <span
                  key={email}
                  className="rounded-md bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground font-mono"
                >
                  {email}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right: actions */}
        <div className="flex items-center gap-1 shrink-0">
          <Button
            size="sm"
            variant="ghost"
            className={cn(
              "h-7 gap-1.5 text-xs",
              runTriggered && "text-emerald-600 dark:text-emerald-400",
            )}
            onClick={handleRunNow}
            disabled={!active}
          >
            <Play className="size-3" />
            {runTriggered ? "Iniciando…" : "Executar"}
          </Button>

          <Button
            size="sm"
            variant="ghost"
            className="h-7 w-7 p-0"
            onClick={() => setActive((v) => !v)}
          >
            {active ? (
              <ToggleRight className="size-4 text-emerald-500" />
            ) : (
              <ToggleLeft className="size-4 text-muted-foreground" />
            )}
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger
              className={cn(buttonVariants({ size: "sm", variant: "ghost" }), "h-7 w-7 p-0")}
            >
              <MoreHorizontal className="size-3.5" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-40">
              <DropdownMenuItem>
                <Pencil className="size-3.5 mr-2" />
                Editar
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Users className="size-3.5 mr-2" />
                Destinatários
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive focus:text-destructive">
                <Trash2 className="size-3.5 mr-2" />
                Excluir
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
}

export function ScheduledReports() {
  const activeCount = MOCK_SCHEDULED_REPORTS.filter((s) => s.active).length;

  return (
    <DataCard
      title="Relatórios Agendados"
      description={`${activeCount} de ${MOCK_SCHEDULED_REPORTS.length} agendamentos ativos`}
      action={
        <Button size="sm" className="h-7 text-xs gap-1.5">
          <CalendarClock className="size-3" />
          Novo Agendamento
        </Button>
      }
    >
      <div className="flex flex-col gap-3">
        {MOCK_SCHEDULED_REPORTS.map((schedule) => (
          <ScheduledReportCard key={schedule.id} schedule={schedule} />
        ))}
      </div>
    </DataCard>
  );
}
