import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn, formatCompactNumber } from "@/lib/utils";
import type { TrendDirection, TrendData } from "@/types";

interface StatCardProps {
  label: string;
  value: string | number;
  description?: string;
  icon: React.ComponentType<{ className?: string }>;
  trend?: TrendData;
  iconClassName?: string;
  valueClassName?: string;
  className?: string;
  loading?: boolean;
}

const trendConfig: Record<
  TrendDirection,
  { icon: React.ComponentType<{ className?: string }>; className: string; label: string }
> = {
  up: { icon: TrendingUp, className: "text-emerald-500", label: "+" },
  down: { icon: TrendingDown, className: "text-destructive", label: "" },
  neutral: { icon: Minus, className: "text-muted-foreground", label: "" },
};

export function StatCard({
  label,
  value,
  description,
  icon: Icon,
  trend,
  iconClassName,
  valueClassName,
  className,
  loading = false,
}: StatCardProps) {
  if (loading) {
    return <StatCardSkeleton />;
  }

  const TrendIcon = trend ? trendConfig[trend.direction].icon : null;
  const trendCfg = trend ? trendConfig[trend.direction] : null;

  return (
    <Card className={cn("relative overflow-hidden transition-all duration-200 ease-out hover:shadow-md hover:border-border/80", className)}>
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-1 min-w-0 flex-1">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide truncate">
              {label}
            </p>

            <p
              className={cn(
                "text-2xl font-semibold tracking-tight tabular-nums leading-tight",
                valueClassName,
              )}
            >
              {typeof value === "number" ? formatCompactNumber(value) : value}
            </p>

            {(trend || description) && (
              <div className="flex items-center gap-1.5 mt-0.5">
                {trend && TrendIcon && trendCfg && (
                  <span
                    className={cn(
                      "flex items-center gap-0.5 text-xs font-medium",
                      trendCfg.className,
                    )}
                  >
                    <TrendIcon className="size-3" />
                    {trendCfg.label}
                    {Math.abs(trend.value).toFixed(1)}%
                  </span>
                )}
                {trend && description && (
                  <span className="text-muted-foreground/50 text-xs">·</span>
                )}
                {description && (
                  <span className="text-xs text-muted-foreground truncate">{description}</span>
                )}
              </div>
            )}
          </div>

          <div
            className={cn(
              "flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10",
              iconClassName,
            )}
          >
            <Icon className="size-5 text-primary" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function StatCardSkeleton() {
  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-2 flex-1">
            <Skeleton className="h-3 w-24" />
            <Skeleton className="h-7 w-20" />
            <Skeleton className="h-3 w-32" />
          </div>
          <Skeleton className="size-10 rounded-lg shrink-0" />
        </div>
      </CardContent>
    </Card>
  );
}

interface StatCardGridProps {
  children: React.ReactNode;
  columns?: 2 | 3 | 4;
}

export function StatCardGrid({ children, columns = 4 }: StatCardGridProps) {
  return (
    <div
      className={cn("grid gap-4", {
        "grid-cols-1 sm:grid-cols-2": columns === 2,
        "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3": columns === 3,
        "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4": columns === 4,
      })}
    >
      {children}
    </div>
  );
}
