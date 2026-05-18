import { StatSkeletonGrid, TableSkeleton } from "@/components/shared/loading-skeleton";

export default function Loading() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <div className="h-6 w-48 rounded-md bg-muted/50 animate-pulse" />
        <div className="h-px w-full bg-muted/50" />
      </div>
      <StatSkeletonGrid count={4} columns={4} />
      <TableSkeleton rows={8} columns={7} />
    </div>
  );
}
