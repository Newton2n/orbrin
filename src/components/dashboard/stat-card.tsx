import type { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "cn";

export function StatCard({
  label,
  value,
  detail,
  icon: Icon,
  tone = "default",
}: {
  label: string;
  value: string;
  detail: string;
  icon: LucideIcon;
  tone?: "default" | "warning" | "success" | "info";
}) {
  return (
    <Card variant="elevated" className="transition-all duration-200 hover:-translate-y-0.5">
      <CardContent className="pt-1">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="type-label text-muted-foreground">{label}</p>
            <p className="type-numeric mt-2 text-3xl text-foreground">
              {value}
            </p>
          </div>
          <div
            className={cn(
              "grid size-9 shrink-0 place-items-center rounded-lg",
              tone === "warning"
                ? "bg-warning/15 text-warning-foreground dark:text-warning"
                : tone === "success"
                  ? "bg-success/12 text-success"
                  : tone === "info"
                    ? "bg-info/12 text-info"
                    : "bg-primary/10 text-primary",
            )}
          >
            <Icon className="size-4" aria-hidden="true" />
          </div>
        </div>
        <p className="type-meta mt-3 text-muted-foreground">{detail}</p>
      </CardContent>
    </Card>
  );
}
