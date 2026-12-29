import { Badge } from "@/components/ui/badge";
import { cn } from "cn";

type BadgeVariant =
  | "default"
  | "secondary"
  | "destructive"
  | "success"
  | "warning"
  | "info"
  | "outline";

const variantMap: Record<string, BadgeVariant> = {
  ACTIVE: "success",
  COMPLETED: "success",
  DONE: "success",
  IN_PROGRESS: "info",
  TRIALING: "info",
  REVIEW: "default",
  PENDING: "warning",
  PLANNING: "secondary",
  TODO: "secondary",
  INACTIVE: "secondary",
  CANCELED: "secondary",
  REFUNDED: "secondary",
  SUSPENDED: "destructive",
  PAST_DUE: "destructive",
  FAILED: "destructive",
  OVERDUE: "destructive",
};

const dotMap: Record<BadgeVariant, string> = {
  default: "bg-primary",
  secondary: "bg-muted-foreground/60",
  destructive: "bg-destructive",
  success: "bg-success",
  warning: "bg-warning",
  info: "bg-info",
  outline: "bg-foreground/60",
};

export function StatusBadge({ value }: { value?: string | null }) {
  const key = value?.toUpperCase().replace(/\s+/g, "_") ?? "";
  const variant = variantMap[key] ?? "secondary";
  const label = key
    ? key
        .toLowerCase()
        .replaceAll("_", " ")
        .replace(/\b\w/g, (c) => c.toUpperCase())
    : "Unknown";

  return (
    <Badge variant={variant} className="gap-1.5">
      <span
        className={cn("size-1.5 shrink-0 rounded-full", dotMap[variant])}
        aria-hidden="true"
      />
      <span>{label}</span>
    </Badge>
  );
}
