import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface ChartWrapperProps {
  title: string;
  description?: string;
  children: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
  contentClassName?: string;
  height?: number | string;
}

export function ChartWrapper({
  title,
  description,
  children,
  action,
  className,
  contentClassName,
  height = 300,
}: ChartWrapperProps) {
  return (
    <Card className={cn("flex flex-col overflow-hidden", className)}>
      <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0 pb-4">
        <div className="flex flex-col gap-0.5">
          <CardTitle className="text-sm font-semibold">{title}</CardTitle>
          {description && (
            <CardDescription className="text-xs">{description}</CardDescription>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </CardHeader>

      <CardContent className={cn("flex-1 p-0 pb-4 px-4", contentClassName)}>
        <div style={{ height }} className="w-full min-h-[180px]">
          {children}
        </div>
      </CardContent>
    </Card>
  );
}

// ─── Recharts responsive wrapper ─────────────────────────────────────────────

// Thin wrapper that simply sizes children to 100% — Recharts
// components inside should use width="100%" height="100%".
export function ChartContainer({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("h-full w-full", className)}>
      {children}
    </div>
  );
}
