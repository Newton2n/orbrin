import { FileQuestion } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function NotFoundState({
  title = "Page not found",
  description = "The requested resource may have been removed or is no longer available.",
  href = "/dashboard",
  label = "Back to dashboard",
}: {
  title?: string;
  description?: string;
  href?: string;
  label?: string;
}) {
  return (
    <main className="grid min-h-[55vh] place-items-center px-6 py-12">
      <div className="flex max-w-md flex-col items-center gap-4 text-center">
        <div className="flex size-12 items-center justify-center rounded-xl border border-border bg-muted/50 text-muted-foreground">
          <FileQuestion className="size-6" aria-hidden="true" />
        </div>
        <div className="space-y-1.5">
          <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
            404
          </p>
          <h1 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
            {title}
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>
        <Button asChild className="mt-1">
          <Link href={href}>{label}</Link>
        </Button>
      </div>
    </main>
  );
}
