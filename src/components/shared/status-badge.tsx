import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import type { PrinterStatus, TonerStatus } from "@/types";

const statusBadgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium leading-tight select-none transition-colors duration-200",
  {
    variants: {
      variant: {
        online: "bg-emerald-500/10 text-emerald-500 ring-1 ring-emerald-500/20",
        offline: "bg-zinc-500/10 text-zinc-400 ring-1 ring-zinc-500/20",
        warning: "bg-amber-500/10 text-amber-500 ring-1 ring-amber-500/20",
        critical: "bg-red-500/10 text-red-500 ring-1 ring-red-500/20",
        idle: "bg-blue-500/10 text-blue-400 ring-1 ring-blue-500/20",
        ok: "bg-emerald-500/10 text-emerald-500 ring-1 ring-emerald-500/20",
        low: "bg-amber-500/10 text-amber-500 ring-1 ring-amber-500/20",
        out_of_stock: "bg-red-500/10 text-red-500 ring-1 ring-red-500/20",
        pending: "bg-zinc-500/10 text-zinc-400 ring-1 ring-zinc-500/20",
        active: "bg-emerald-500/10 text-emerald-500 ring-1 ring-emerald-500/20",
        inactive: "bg-zinc-500/10 text-zinc-400 ring-1 ring-zinc-500/20",
      },
      withDot: {
        true: "",
        false: "",
      },
    },
    defaultVariants: {
      variant: "offline",
      withDot: true,
    },
  },
);

const dotVariants = cva("size-1.5 rounded-full shrink-0", {
  variants: {
    variant: {
      online: "bg-emerald-500",
      offline: "bg-zinc-400",
      warning: "bg-amber-500",
      critical: "bg-red-500 animate-pulse",
      idle: "bg-blue-400",
      ok: "bg-emerald-500",
      low: "bg-amber-500",
      out_of_stock: "bg-red-500 animate-pulse",
      pending: "bg-zinc-400",
      active: "bg-emerald-500",
      inactive: "bg-zinc-400",
    },
  },
  defaultVariants: {
    variant: "offline",
  },
});

export type StatusBadgeVariant = NonNullable<VariantProps<typeof statusBadgeVariants>["variant"]>;

const statusLabels: Record<StatusBadgeVariant, string> = {
  online: "Online",
  offline: "Offline",
  warning: "Aviso",
  critical: "Crítico",
  idle: "Inativo",
  ok: "OK",
  low: "Baixo",
  out_of_stock: "Sem estoque",
  pending: "Pendente",
  active: "Ativo",
  inactive: "Inativo",
};

interface StatusBadgeProps extends VariantProps<typeof statusBadgeVariants> {
  label?: string;
  className?: string;
  showDot?: boolean;
}

export function StatusBadge({
  variant = "offline",
  label,
  className,
  showDot = true,
}: StatusBadgeProps) {
  const displayLabel = label ?? (variant ? statusLabels[variant] : "");

  return (
    <span className={cn(statusBadgeVariants({ variant }), className)}>
      {showDot && <span className={dotVariants({ variant })} />}
      {displayLabel}
    </span>
  );
}

// Convenience wrappers for domain-specific status

export function PrinterStatusBadge({
  status,
  className,
}: {
  status: PrinterStatus;
  className?: string;
}) {
  return <StatusBadge variant={status} className={className} />;
}

export function TonerStatusBadge({
  status,
  className,
}: {
  status: TonerStatus;
  className?: string;
}) {
  const variantMap: Record<TonerStatus, StatusBadgeVariant> = {
    ok: "ok",
    low: "low",
    critical: "critical",
    out_of_stock: "out_of_stock",
  };
  return <StatusBadge variant={variantMap[status]} className={className} />;
}
