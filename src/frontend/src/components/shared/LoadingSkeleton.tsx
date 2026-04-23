import { Skeleton } from "@/components/ui/skeleton";

export function NewsCardSkeleton() {
  return (
    <div className="glass rounded-xl overflow-hidden border border-border/10 flex gap-0 flex-col sm:flex-row animate-pulse">
      <Skeleton className="sm:w-28 h-32 sm:h-auto" />
      <div className="p-4 flex flex-col justify-between flex-1 gap-3">
        <div className="space-y-2">
          <Skeleton className="h-3 w-16 rounded-full" />
          <Skeleton className="h-4 w-full rounded" />
          <Skeleton className="h-4 w-4/5 rounded" />
        </div>
        <Skeleton className="h-3 w-24 rounded" />
      </div>
    </div>
  );
}

export function MatchCardSkeleton() {
  return (
    <div className="glass rounded-xl overflow-hidden border border-border/10 p-4 animate-pulse">
      <div className="flex justify-between mb-3">
        <Skeleton className="h-3 w-24 rounded" />
        <Skeleton className="h-5 w-12 rounded-full" />
      </div>
      <div className="grid grid-cols-3 items-center gap-2">
        <div className="flex flex-col items-center gap-2">
          <Skeleton className="size-10 rounded-full" />
          <Skeleton className="h-4 w-8 rounded" />
        </div>
        <div className="flex justify-center">
          <Skeleton className="h-3 w-6 rounded" />
        </div>
        <div className="flex flex-col items-center gap-2">
          <Skeleton className="size-10 rounded-full" />
          <Skeleton className="h-4 w-8 rounded" />
        </div>
      </div>
      <Skeleton className="h-8 w-full rounded-lg mt-3" />
    </div>
  );
}

export function TableRowSkeleton() {
  return (
    <div className="flex items-center gap-3 px-4 py-3 border-b border-border/10 animate-pulse">
      <Skeleton className="h-4 w-4 rounded" />
      <Skeleton className="h-4 w-32 rounded" />
      <Skeleton className="h-4 w-8 rounded ml-auto" />
      <Skeleton className="h-4 w-8 rounded" />
      <Skeleton className="h-4 w-8 rounded" />
      <Skeleton className="h-4 w-12 rounded" />
    </div>
  );
}
