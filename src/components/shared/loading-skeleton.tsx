import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";

// ─── Stat Cards Skeleton ──────────────────────────────────────────────────────

interface StatSkeletonGridProps {
  count?: number;
  columns?: 2 | 3 | 4;
}

export function StatSkeletonGrid({ count = 4, columns = 4 }: StatSkeletonGridProps) {
  return (
    <div
      className={cn("grid gap-4", {
        "grid-cols-1 sm:grid-cols-2": columns === 2,
        "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3": columns === 3,
        "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4": columns === 4,
      })}
    >
      {Array.from({ length: count }).map((_, i) => (
        <Card key={i}>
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
      ))}
    </div>
  );
}

// ─── Table Skeleton ───────────────────────────────────────────────────────────

interface TableSkeletonProps {
  rows?: number;
  columns?: number;
  showHeader?: boolean;
  className?: string;
}

export function TableSkeleton({
  rows = 5,
  columns = 5,
  showHeader = true,
  className,
}: TableSkeletonProps) {
  return (
    <Card className={className}>
      <CardContent className="p-0">
        <div className="overflow-hidden rounded-md">
          {showHeader && (
            <div className="flex items-center gap-4 border-b border-border/50 px-4 py-3 bg-muted/30">
              {Array.from({ length: columns }).map((_, i) => (
                <Skeleton key={i} className="h-3 flex-1" />
              ))}
            </div>
          )}
          <div className="divide-y divide-border/30">
            {Array.from({ length: rows }).map((_, rowIndex) => (
              <div key={rowIndex} className="flex items-center gap-4 px-4 py-3.5">
                {Array.from({ length: columns }).map((_, colIndex) => (
                  <Skeleton
                    key={colIndex}
                    className="h-4 flex-1"
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// ─── Chart Skeleton ───────────────────────────────────────────────────────────

interface ChartSkeletonProps {
  height?: number;
  className?: string;
}

export function ChartSkeleton({ height = 300, className }: ChartSkeletonProps) {
  return (
    <Card className={className}>
      <CardHeader className="pb-3">
        <Skeleton className="h-4 w-36" />
        <Skeleton className="h-3 w-52 mt-1" />
      </CardHeader>
      <CardContent>
        <div
          className="w-full relative overflow-hidden rounded-md bg-muted/30 border border-border/30"
          style={{ height }}
        >
          {/* Simulated bar chart bars */}
          <div className="absolute bottom-0 left-0 right-0 flex items-end justify-around gap-3 px-6 pb-4">
            {[0.6, 0.85, 0.45, 0.75, 0.9, 0.55, 0.7].map((h, i) => (
              <Skeleton
                key={i}
                className="flex-1 rounded-sm"
                style={{ height: `${h * (height - 40)}px` }}
              />
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// ─── Page Skeleton ────────────────────────────────────────────────────────────

export function PageSkeleton() {
  return (
    <div className="flex flex-col gap-6">
      {/* Page header */}
      <div className="flex flex-col gap-3">
        <div className="flex items-start justify-between">
          <div className="flex flex-col gap-2">
            <Skeleton className="h-8 w-56" />
            <Skeleton className="h-4 w-72" />
          </div>
          <Skeleton className="h-9 w-28 rounded-md" />
        </div>
        <Skeleton className="h-px w-full" />
      </div>

      {/* Stats */}
      <StatSkeletonGrid />

      {/* Charts row */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ChartSkeleton />
        <ChartSkeleton />
      </div>

      {/* Table */}
      <TableSkeleton />
    </div>
  );
}

// ─── Card Skeleton ────────────────────────────────────────────────────────────

interface CardSkeletonProps {
  lines?: number;
  className?: string;
}

export function CardSkeleton({ lines = 3, className }: CardSkeletonProps) {
  return (
    <Card className={className}>
      <CardHeader>
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-3 w-48 mt-1" />
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        {Array.from({ length: lines }).map((_, i) => (
          <Skeleton key={i} className={cn("h-4", i === 0 ? "w-full" : i === 1 ? "w-4/5" : "w-3/5")} />
        ))}
      </CardContent>
    </Card>
  );
}
