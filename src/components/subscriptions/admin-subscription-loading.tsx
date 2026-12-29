import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function AdminSubscriptionPageLoading() {
  return (
    <div className="space-y-6" aria-busy="true">
      <div className="space-y-2">
        <Skeleton className="h-3 w-16" />
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-4 w-72" />
      </div>

      <Card>
        <CardHeader className="flex flex-row items-start justify-between gap-4">
          <div className="w-1/2 space-y-2">
            <Skeleton className="h-5 w-36" />
            <Skeleton className="h-4 w-64" />
          </div>
          <Skeleton className="h-6 w-20 shrink-0 rounded-full" />
        </CardHeader>

        <CardContent className="space-y-5">
          <div className="rounded-xl border border-border bg-muted/20 p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="w-1/2 space-y-2">
                <Skeleton className="h-4 w-12" />
                <Skeleton className="h-6 w-32" />
                <Skeleton className="h-4 w-24" />
              </div>
              <Skeleton className="size-11 shrink-0 rounded-lg" />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <Skeleton className="h-16 rounded-lg" />
            <Skeleton className="h-16 rounded-lg" />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
            <div className="w-1/2 space-y-1.5">
              <Skeleton className="h-4 w-40" />
              <Skeleton className="h-3 w-56" />
            </div>
            <Skeleton className="h-9 w-28 rounded-lg" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="gap-4">
          <div className="flex items-center justify-between gap-4">
            <div className="w-1/2 space-y-2">
              <Skeleton className="h-5 w-36" />
              <Skeleton className="h-4 w-60" />
            </div>
            <Skeleton className="size-5 shrink-0 rounded" />
          </div>
          <Skeleton className="h-9 w-full rounded-lg" />
        </CardHeader>

        <CardContent>
          <div className="space-y-3 py-2">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="flex items-center justify-between border-b border-border py-3 last:border-0"
              >
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-16" />
                <Skeleton className="h-5 w-16 rounded-full" />
                <Skeleton className="hidden h-4 w-32 sm:block" />
                <Skeleton className="h-4 w-10" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
