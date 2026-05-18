"use client";

import { useState, useTransition } from "react";
import {
  FileText,
  FileSpreadsheet,
  Download,
  Check,
  Loader2,
  Calendar,
  CalendarClock,
  ChevronDown,
  Filter,
  MoreHorizontal,
  Eye,
  Mail,
  Trash2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { DataCard } from "@/components/shared/data-card";
import { cn, formatDate, initials } from "@/lib/utils";
import { MOCK_REPORTS } from "@/mocks/reports";
import type { Report, ReportType, ReportFormat } from "@/types";

// ─── Label maps ──────────────────────────────────────────────────────────────

const TYPE_LABELS: Record<ReportType, string> = {
  executive: "Resumo Executivo",
  department: "Por Departamento",
  user: "Por Usuário",
  environmental: "ESG / Ambiental",
};

const TYPE_COLORS: Record<ReportType, string> = {
  executive: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  department: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  user: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  environmental: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
};

// ─── Period label ─────────────────────────────────────────────────────────────

function periodLabel(start: string, end: string): string {
  const s = new Date(start);
  const e = new Date(end);
  const sameMonth = s.getMonth() === e.getMonth() && s.getFullYear() === e.getFullYear();
  const sameYear = s.getFullYear() === e.getFullYear();

  const monthFmt = new Intl.DateTimeFormat("pt-BR", { month: "short", year: "numeric" });
  const shortFmt = new Intl.DateTimeFormat("pt-BR", { month: "short" });
  const yearFmt = new Intl.DateTimeFormat("pt-BR", { year: "numeric" });

  if (sameMonth) {
    const dayDiff = Math.round((e.getTime() - s.getTime()) / 86400000);
    if (dayDiff >= 27) return monthFmt.format(s);
    return `${formatDate(start)} – ${formatDate(end)}`;
  }

  if (sameYear) {
    const q = Math.ceil((s.getMonth() + 1) / 3);
    const isQuarter =
      s.getMonth() % 3 === 0 && e.getMonth() % 3 === 2 &&
      Math.round((e.getTime() - s.getTime()) / 86400000) > 80;
    if (isQuarter) return `Q${q} ${s.getFullYear()}`;
    if (s.getMonth() === 0 && e.getMonth() === 11) return `Anual ${s.getFullYear()}`;
    return `${shortFmt.format(s)} – ${monthFmt.format(e)}`;
  }

  return `${shortFmt.format(s)} ${yearFmt.format(s)} – ${monthFmt.format(e)}`;
}

// ─── Download feedback hook ───────────────────────────────────────────────────

type DownloadState = "idle" | "loading" | "success";

function useDownload() {
  const [states, setStates] = useState<Record<string, DownloadState>>({});
  const [, startTransition] = useTransition();

  const download = (id: string) => {
    setStates((prev) => ({ ...prev, [id]: "loading" }));
    setTimeout(() => {
      setStates((prev) => ({ ...prev, [id]: "success" }));
      setTimeout(() => {
        startTransition(() => {
          setStates((prev) => ({ ...prev, [id]: "idle" }));
        });
      }, 2000);
    }, 1400);
  };

  const getState = (id: string): DownloadState => states[id] ?? "idle";
  return { download, getState };
}

// ─── Format badge ─────────────────────────────────────────────────────────────

function FormatBadge({ format }: { format: ReportFormat }) {
  if (format === "pdf") {
    return (
      <span className="inline-flex items-center gap-1 rounded-md bg-red-500/10 px-2 py-0.5 text-xs font-semibold text-red-600 dark:text-red-400 ring-1 ring-red-500/20">
        <FileText className="size-3" />
        PDF
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-md bg-green-500/10 px-2 py-0.5 text-xs font-semibold text-green-600 dark:text-green-400 ring-1 ring-green-500/20">
      <FileSpreadsheet className="size-3" />
      CSV
    </span>
  );
}

// ─── Download button ──────────────────────────────────────────────────────────

function DownloadButton({
  reportId,
  onDownload,
  state,
}: {
  reportId: string;
  onDownload: (id: string) => void;
  state: DownloadState;
}) {
  return (
    <Button
      size="sm"
      variant={state === "success" ? "outline" : "outline"}
      className={cn(
        "h-7 w-7 p-0 transition-all",
        state === "success" && "border-emerald-500/50 text-emerald-600 dark:text-emerald-400",
      )}
      onClick={() => onDownload(reportId)}
      disabled={state === "loading"}
    >
      {state === "loading" && <Loader2 className="size-3.5 animate-spin" />}
      {state === "success" && <Check className="size-3.5" />}
      {state === "idle" && <Download className="size-3.5" />}
    </Button>
  );
}

// ─── Filters ─────────────────────────────────────────────────────────────────

const TYPE_OPTIONS: { value: ReportType | "all"; label: string }[] = [
  { value: "all", label: "Todos os tipos" },
  { value: "executive", label: "Resumo Executivo" },
  { value: "department", label: "Por Departamento" },
  { value: "user", label: "Por Usuário" },
  { value: "environmental", label: "ESG / Ambiental" },
];

const FORMAT_OPTIONS: { value: ReportFormat | "all"; label: string }[] = [
  { value: "all", label: "Todos os formatos" },
  { value: "pdf", label: "PDF" },
  { value: "csv", label: "CSV" },
];

// ─── Main component ───────────────────────────────────────────────────────────

export function ReportsHistoryTable() {
  const [typeFilter, setTypeFilter] = useState<ReportType | "all">("all");
  const [formatFilter, setFormatFilter] = useState<ReportFormat | "all">("all");
  const { download, getState } = useDownload();

  const filtered = MOCK_REPORTS.filter((r) => {
    if (typeFilter !== "all" && r.report_type !== typeFilter) return false;
    if (formatFilter !== "all" && r.format !== formatFilter) return false;
    return true;
  });

  const activeFilters = (typeFilter !== "all" ? 1 : 0) + (formatFilter !== "all" ? 1 : 0);

  return (
    <DataCard
      title="Histórico de Relatórios"
      description={`${filtered.length} relatório${filtered.length !== 1 ? "s" : ""} encontrado${filtered.length !== 1 ? "s" : ""}`}
      action={
        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger className={cn(buttonVariants({ size: "sm", variant: "outline" }), "h-7 gap-1.5 text-xs")}>
              <Filter className="size-3" />
              Tipo
              {typeFilter !== "all" && (
                <span className="rounded-full bg-primary/15 px-1 text-[10px] font-semibold text-primary">
                  1
                </span>
              )}
              <ChevronDown className="size-3 opacity-50" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-44">
              {TYPE_OPTIONS.map((opt) => (
                <DropdownMenuItem
                  key={opt.value}
                  onSelect={() => setTypeFilter(opt.value)}
                  className={cn(typeFilter === opt.value && "bg-accent")}
                >
                  {opt.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger className={cn(buttonVariants({ size: "sm", variant: "outline" }), "h-7 gap-1.5 text-xs")}>
              Formato
              {formatFilter !== "all" && (
                <span className="rounded-full bg-primary/15 px-1 text-[10px] font-semibold text-primary">
                  1
                </span>
              )}
              <ChevronDown className="size-3 opacity-50" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-40">
              {FORMAT_OPTIONS.map((opt) => (
                <DropdownMenuItem
                  key={opt.value}
                  onSelect={() => setFormatFilter(opt.value)}
                  className={cn(formatFilter === opt.value && "bg-accent")}
                >
                  {opt.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {activeFilters > 0 && (
            <Button
              size="sm"
              variant="ghost"
              className="h-7 text-xs text-muted-foreground"
              onClick={() => {
                setTypeFilter("all");
                setFormatFilter("all");
              }}
            >
              Limpar filtros
            </Button>
          )}
        </div>
      }
      noPadding
    >
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border/60">
              <th className="px-4 py-2.5 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">
                Tipo
              </th>
              <th className="px-4 py-2.5 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">
                Período
              </th>
              <th className="px-4 py-2.5 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">
                Formato
              </th>
              <th className="px-4 py-2.5 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">
                Gerado em
              </th>
              <th className="px-4 py-2.5 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">
                Autor
              </th>
              <th className="px-4 py-2.5 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">
                Status
              </th>
              <th className="px-4 py-2.5 text-right text-xs font-medium text-muted-foreground uppercase tracking-wide">
                Ações
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/40">
            {filtered.map((report) => (
              <ReportRow
                key={report.id}
                report={report}
                downloadState={getState(report.id)}
                onDownload={download}
              />
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-12 text-center text-muted-foreground text-sm">
                  Nenhum relatório encontrado com os filtros selecionados.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </DataCard>
  );
}

// ─── Row ──────────────────────────────────────────────────────────────────────

function ReportRow({
  report,
  downloadState,
  onDownload,
}: {
  report: Report;
  downloadState: DownloadState;
  onDownload: (id: string) => void;
}) {
  const authorName = report.generated_by?.name ?? "Sistema";
  const generatedDate = new Date(report.generated_at);

  const dateLabel = new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(generatedDate);

  const timeLabel = new Intl.DateTimeFormat("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(generatedDate);

  return (
    <tr className="group/row hover:bg-muted/40 transition-colors">
      {/* Type */}
      <td className="px-4 py-3">
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium",
            TYPE_COLORS[report.report_type],
          )}
        >
          <FileText className="size-3 shrink-0" />
          {TYPE_LABELS[report.report_type]}
        </span>
      </td>

      {/* Period */}
      <td className="px-4 py-3">
        <div className="flex items-center gap-1.5 text-xs text-foreground/80">
          <Calendar className="size-3 text-muted-foreground shrink-0" />
          <span>{periodLabel(report.period_start, report.period_end)}</span>
        </div>
      </td>

      {/* Format */}
      <td className="px-4 py-3">
        <FormatBadge format={report.format} />
      </td>

      {/* Generated at */}
      <td className="px-4 py-3">
        <div className="flex flex-col gap-0.5">
          <span className="text-xs font-medium text-foreground/90">{dateLabel}</span>
          <span className="text-[11px] text-muted-foreground">{timeLabel}</span>
        </div>
      </td>

      {/* Author */}
      <td className="px-4 py-3">
        <div className="flex items-center gap-2">
          <Avatar size="sm">
            <AvatarFallback className="text-[10px] font-semibold">
              {initials(authorName)}
            </AvatarFallback>
          </Avatar>
          <span className="text-xs text-foreground/80 whitespace-nowrap">{authorName}</span>
        </div>
      </td>

      {/* Status */}
      <td className="px-4 py-3">
        {report.scheduled ? (
          <Badge
            variant="outline"
            className="text-[10px] gap-1 border-blue-500/30 text-blue-600 dark:text-blue-400"
          >
            <CalendarClock className="size-2.5" />
            Agendado
          </Badge>
        ) : (
          <Badge variant="outline" className="text-[10px] gap-1 text-muted-foreground">
            Manual
          </Badge>
        )}
      </td>

      {/* Actions */}
      <td className="px-4 py-3">
        <div className="flex items-center justify-end gap-1">
          <DownloadButton
            reportId={report.id}
            onDownload={onDownload}
            state={downloadState}
          />
          <DropdownMenu>
            <DropdownMenuTrigger
              className={cn(
                buttonVariants({ size: "sm", variant: "ghost" }),
                "h-7 w-7 p-0 opacity-0 group-hover/row:opacity-100 transition-opacity",
              )}
            >
              <MoreHorizontal className="size-3.5" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-44">
              <DropdownMenuItem>
                <Eye className="size-3.5 mr-2" />
                Visualizar
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Mail className="size-3.5 mr-2" />
                Enviar por e-mail
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive focus:text-destructive">
                <Trash2 className="size-3.5 mr-2" />
                Excluir
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </td>
    </tr>
  );
}
