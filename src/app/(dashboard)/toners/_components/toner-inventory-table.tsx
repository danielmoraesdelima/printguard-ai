"use client";

import { useState, useMemo } from "react";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { TonerStatusBadge } from "@/components/shared/status-badge";
import { Input } from "@/components/ui/input";
import type { TonerColor, TonerStatus } from "@/types";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface InventoryRow {
  id: string;
  model: string;
  color: TonerColor;
  quantity: number;
  min_alert_level: number;
  department_id: string;
  department?: { id: string; name: string };
  status: TonerStatus;
  supplier: string;
  colorConfig: { label: string; bg: string };
}

interface TonerInventoryTableProps {
  rows: InventoryRow[];
}

// ─── Constants ────────────────────────────────────────────────────────────────

const MAX_STOCK_DISPLAY = 8;

// ─── Component ────────────────────────────────────────────────────────────────

export function TonerInventoryTable({ rows }: TonerInventoryTableProps) {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter(
      (r) =>
        r.model.toLowerCase().includes(q) ||
        (r.department?.name ?? "").toLowerCase().includes(q) ||
        r.colorConfig.label.toLowerCase().includes(q) ||
        r.supplier.toLowerCase().includes(q),
    );
  }, [rows, search]);

  return (
    <div className="flex flex-col gap-3">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground pointer-events-none" />
        <Input
          placeholder="Buscar por modelo, setor ou cor..."
          className="pl-8 h-8 text-xs bg-transparent"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {search && (
          <button
            onClick={() => setSearch("")}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="size-3.5" />
          </button>
        )}
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-border/50">
              <th className="pb-2.5 text-left font-medium text-muted-foreground pr-3 pl-0.5">
                Modelo
              </th>
              <th className="pb-2.5 text-left font-medium text-muted-foreground pr-3 hidden sm:table-cell">
                Setor
              </th>
              <th className="pb-2.5 text-center font-medium text-muted-foreground pr-3 w-12">
                Qtd.
              </th>
              <th className="pb-2.5 text-left font-medium text-muted-foreground pr-3 w-32 hidden md:table-cell">
                Estoque
              </th>
              <th className="pb-2.5 text-left font-medium text-muted-foreground pr-3 hidden lg:table-cell">
                Fornecedor
              </th>
              <th className="pb-2.5 text-left font-medium text-muted-foreground">
                Status
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-border/30">
            {filtered.map((row) => (
              <tr
                key={row.id}
                className={cn(
                  "group transition-colors",
                  row.status === "critical" &&
                    "bg-destructive/[0.04] hover:bg-destructive/[0.07]",
                  row.status === "out_of_stock" &&
                    "bg-destructive/[0.07] hover:bg-destructive/[0.10]",
                  row.status === "low" &&
                    "bg-amber-500/[0.04] hover:bg-amber-500/[0.07]",
                  row.status === "ok" && "hover:bg-muted/30",
                )}
              >
                {/* Model + color */}
                <td className="py-3 pr-3 pl-0.5">
                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        "size-2.5 rounded-full shrink-0",
                        row.colorConfig.bg,
                      )}
                    />
                    <div className="min-w-0">
                      <p className="font-medium text-foreground leading-tight">
                        {row.model}
                      </p>
                      <p className="text-muted-foreground leading-tight mt-0.5">
                        {row.colorConfig.label}
                      </p>
                    </div>
                  </div>
                </td>

                {/* Department */}
                <td className="py-3 pr-3 text-muted-foreground hidden sm:table-cell">
                  {row.department?.name ?? "—"}
                </td>

                {/* Quantity */}
                <td className="py-3 pr-3 text-center">
                  <span
                    className={cn(
                      "font-mono font-semibold",
                      row.status === "critical" || row.status === "out_of_stock"
                        ? "text-destructive"
                        : row.status === "low"
                          ? "text-amber-500"
                          : "text-foreground",
                    )}
                  >
                    {row.quantity}
                  </span>
                </td>

                {/* Stock bar */}
                <td className="py-3 pr-3 hidden md:table-cell">
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-20 rounded-full bg-muted/50 overflow-hidden">
                      <div
                        className={cn(
                          "h-full rounded-full transition-all",
                          row.status === "critical" ||
                            row.status === "out_of_stock"
                            ? "bg-destructive"
                            : row.status === "low"
                              ? "bg-amber-500"
                              : "bg-emerald-500/70",
                        )}
                        style={{
                          width: `${Math.min(100, (row.quantity / MAX_STOCK_DISPLAY) * 100)}%`,
                        }}
                      />
                    </div>
                    <span className="text-[10px] text-muted-foreground tabular-nums shrink-0">
                      mín {row.min_alert_level}
                    </span>
                  </div>
                </td>

                {/* Supplier */}
                <td className="py-3 pr-3 text-muted-foreground hidden lg:table-cell">
                  {row.supplier}
                </td>

                {/* Status badge */}
                <td className="py-3">
                  <TonerStatusBadge status={row.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <div className="py-8 text-center text-xs text-muted-foreground">
            Nenhum toner encontrado para &ldquo;{search}&rdquo;
          </div>
        )}
      </div>

      {/* Footer count */}
      <p className="text-[10px] text-muted-foreground text-right">
        {filtered.length} de {rows.length} modelos
      </p>
    </div>
  );
}
