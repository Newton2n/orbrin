import { PublicLayoutClient } from "../components/public-site";
import { Skeleton } from "../components/ui/skeleton";

export default function HomeLoading() {
  return (
    <PublicLayoutClient>
      <main className="overflow-hidden" aria-busy="true">
        <section className="orbrin-blueprint-grid border-b border-border">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pt-14 pb-20 sm:px-6 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-24">
            <div className="space-y-6">
              <Skeleton className="h-7 w-48 rounded-full" />
              <div className="space-y-3">
                <Skeleton className="h-12 w-full max-w-lg" />
                <Skeleton className="h-12 w-4/5 max-w-md" />
              </div>
              <div className="space-y-2">
                <Skeleton className="h-4 w-full max-w-xl" />
                <Skeleton className="h-4 w-3/4 max-w-lg" />
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Skeleton className="h-10 w-44 rounded-lg" />
                <Skeleton className="h-10 w-44 rounded-lg" />
              </div>
            </div>
            <Skeleton className="h-72 w-full rounded-2xl sm:h-96" />
          </div>
          <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
            <Skeleton className="h-80 w-full rounded-2xl sm:h-[420px]" />
          </div>
        </section>

        <section className="border-b border-border bg-secondary/50 py-10">
          <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
            <Skeleton className="mx-auto h-4 w-60" />
            <div className="mt-6 flex flex-wrap items-center justify-center gap-8 sm:gap-12 md:gap-16">
              {[1, 2, 3, 4, 5].map((i) => (
                <Skeleton key={i} className="h-6 w-24" />
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-border bg-background py-20 lg:py-24">
          <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-xl space-y-3">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-4 w-full" />
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Skeleton key={i} className="h-44 rounded-xl" />
              ))}
            </div>
          </div>
        </section>
      </main>
    </PublicLayoutClient>
  );
}
