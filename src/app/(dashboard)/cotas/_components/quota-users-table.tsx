"use client";

import { useState } from "react";
import { cn, formatNumber, initials } from "@/lib/utils";
import { MOCK_USERS, MOCK_DEPARTMENTS, MOCK_USER_RANKING } from "@/mocks";
import { Badge } from "@/components/ui/badge";
import type { UserRole } from "@/types";

const ROLE_LABELS: Record<UserRole, string> = {
  admin: "Admin",
  it_manager: "Gestor TI",
  user: "Usuário",
};

const rankMap = Object.fromEntries(MOCK_USER_RANKING.map((r) => [r.user_id, r]));
const deptMap = Object.fromEntries(MOCK_DEPARTMENTS.map((d) => [d.id, d]));

const allEmployees = MOCK_USERS.filter((u) => u.monthly_quota > 0)
  .map((u) => {
    const rank = rankMap[u.id];
    const quotaPct = Math.min(100, (u.current_month_pages / u.monthly_quota) * 100);
    const cost = rank?.cost_total ?? u.current_month_pages * 0.1;
    return {
      ...u,
      quotaPct,
      cost,
      deptName: deptMap[u.department_id ?? ""]?.name ?? "—",
    };
  })
  .sort((a, b) => b.quotaPct - a.quotaPct);

export function QuotaUsersTable() {
  const [deptFilter, setDeptFilter] = useState("all");

  const filtered =
    deptFilter === "all"
      ? allEmployees
      : allEmployees.filter((u) => u.department_id === deptFilter);

  const activeDepts = MOCK_DEPARTMENTS.filter((d) =>
    allEmployees.some((u) => u.department_id === d.id),
  );

  return (
    <div className="flex flex-col gap-4">
      {/* Department filter pills */}
      <div className="flex flex-wrap gap-1.5">
        <button
          onClick={() => setDeptFilter("all")}
          className={cn(
            "rounded-full px-3 py-1 text-xs font-medium transition-colors",
            deptFilter === "all"
              ? "bg-primary text-primary-foreground"
              : "bg-muted/40 text-muted-foreground hover:bg-muted hover:text-foreground",
          )}
        >
          Todos ({allEmployees.length})
        </button>
        {activeDepts.map((d) => {
          const count = allEmployees.filter((u) => u.department_id === d.id).length;
          return (
            <button
              key={d.id}
              onClick={() => setDeptFilter(d.id)}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium transition-colors",
                deptFilter === d.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted/40 text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {d.name.split(" ")[0]} ({count})
            </button>
          );
        })}
      </div>

      {/* Table header */}
      <div className="hidden md:grid grid-cols-[1fr_100px_200px_70px_80px] gap-3 px-4 pb-1.5 border-b border-border/30">
        {["Usuário / Setor", "Cota Mensal", "Utilização", "Uso %", "Custo"].map((h, i) => (
          <span
            key={i}
            className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground/60"
          >
            {h}
          </span>
        ))}
      </div>

      {/* Rows */}
      <div className="flex flex-col divide-y divide-border/30">
        {filtered.map((user) => {
          const isNearLimit = user.quotaPct >= 80;
          const isOverLimit = user.quotaPct >= 100;
          return (
            <div
              key={user.id}
              className="flex flex-col gap-2 px-4 py-3 md:grid md:grid-cols-[1fr_100px_200px_70px_80px] md:items-center md:gap-3 hover:bg-muted/20 transition-colors"
            >
              {/* User info */}
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10 text-[11px] font-bold text-primary">
                  {initials(user.name)}
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="text-xs font-medium text-foreground truncate">{user.name}</span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] text-muted-foreground truncate">
                      {user.deptName}
                    </span>
                    <Badge
                      variant="outline"
                      className="text-[9px] h-4 px-1 font-medium hidden md:inline-flex"
                    >
                      {ROLE_LABELS[user.role]}
                    </Badge>
                  </div>
                </div>
                {/* mobile: show pct badge */}
                <span
                  className={cn(
                    "ml-auto shrink-0 text-xs font-semibold tabular-nums md:hidden",
                    isOverLimit
                      ? "text-destructive"
                      : isNearLimit
                        ? "text-amber-500"
                        : "text-foreground",
                  )}
                >
                  {user.quotaPct.toFixed(0)}%
                </span>
              </div>

              {/* Quota */}
              <span className="text-xs text-muted-foreground tabular-nums hidden md:block">
                {formatNumber(user.monthly_quota)} pág.
              </span>

              {/* Progress */}
              <div className="flex items-center gap-2">
                <div className="flex-1 h-1.5 rounded-full bg-muted/50 overflow-hidden">
                  <div
                    className={cn(
                      "h-full rounded-full transition-all",
                      isOverLimit
                        ? "bg-destructive"
                        : isNearLimit
                          ? "bg-amber-500"
                          : "bg-primary/60",
                    )}
                    style={{ width: `${user.quotaPct}%` }}
                  />
                </div>
                <span className="text-[11px] tabular-nums text-muted-foreground shrink-0 w-24 text-right">
                  {formatNumber(user.current_month_pages)}{" "}
                  <span className="text-muted-foreground/50">/ {formatNumber(user.monthly_quota)}</span>
                </span>
              </div>

              {/* Pct */}
              <span
                className={cn(
                  "text-xs font-semibold tabular-nums hidden md:block",
                  isOverLimit
                    ? "text-destructive"
                    : isNearLimit
                      ? "text-amber-500"
                      : "text-foreground",
                )}
              >
                {user.quotaPct.toFixed(1)}%
              </span>

              {/* Cost */}
              <span className="text-xs tabular-nums text-muted-foreground hidden md:block">
                R${user.cost.toFixed(2).replace(".", ",")}
              </span>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <p className="py-8 text-center text-sm text-muted-foreground">
          Nenhum usuário encontrado para este setor.
        </p>
      )}
    </div>
  );
}
