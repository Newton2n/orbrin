import { Badge } from "@/components/ui/badge";

type BadgeVariant =
  | "default"
  | "secondary"
  | "destructive"
  | "success"
  | "warning"
  | "info"
  | "outline";

const variantMap: Record<string, BadgeVariant> = {
  URGENT: "destructive",
  HIGH: "warning",
  MEDIUM: "info",
  LOW: "success",
};

export function PriorityBadge({ value }: { value?: string | null }) {
  const key = value?.toUpperCase() ?? "";
  const variant = variantMap[key] ?? "secondary";
  const label = key
    ? key.charAt(0) + key.slice(1).toLowerCase()
    : "Unknown";

  return <Badge variant={variant}>{label}</Badge>;
}
