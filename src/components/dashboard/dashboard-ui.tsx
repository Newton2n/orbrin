import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { EmptyState as SharedEmptyState } from "@/components/empty-state";
import { PriorityBadge } from "@/components/badge-priority";
import { StatusBadge } from "@/components/badge-status";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Progress } from "../ui/progress";

export function DashboardPageHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        {eyebrow ? (
          <p className="type-eyebrow text-primary">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="type-page mt-1.5 text-foreground">
          {title}
        </h1>
        <p className="type-body mt-1.5 text-muted-foreground">{description}</p>
      </div>
      {action}
    </div>
  );
}

export function MetricCard({
  label,
  value,
  detail,
  tone = "default",
}: {
  label: string;
  value: string;
  detail: string;
  tone?: "default" | "warning" | "success";
}) {
  return (
    <Card>
      <CardContent className="pt-1">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-muted-foreground">{label}</p>
            <p className="mt-2 font-heading text-3xl font-semibold tracking-tight tabular-nums">
              {value}
            </p>
          </div>
          <div
            className={[
              "grid size-9 place-items-center rounded-lg",
              tone === "warning"
                ? "bg-warning/15 text-warning-foreground dark:text-warning"
                : tone === "success"
                  ? "bg-success/12 text-success"
                  : "bg-primary/10 text-primary",
            ].join(" ")}
          >
            <span className="text-xs font-semibold">{value[0] ?? "•"}</span>
          </div>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">{detail}</p>
      </CardContent>
    </Card>
  );
}

export function SectionCard({
  title,
  action,
  children,
  className,
}: {
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Card className={className}>
      <CardHeader className="flex-row items-center justify-between gap-4">
        <CardTitle>{title}</CardTitle>
        {action}
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

export { StatusBadge, PriorityBadge };

export function ProgressBar({ value }: { value: number }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>Progress</span>
        <span className="tabular-nums">{value}%</span>
      </div>
      <Progress value={value} className="h-1.5" />
    </div>
  );
}

export function EmptyState({
  title,
  description,
  actionLabel,
  href,
}: {
  title: string;
  description: string;
  actionLabel?: string;
  href?: string;
}) {
  return (
    <SharedEmptyState
      title={title}
      description={description}
      actionLabel={actionLabel}
      href={href}
    />
  );
}

export function QuickLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
    >
      {label}
      <ArrowUpRight className="size-3.5" />
    </Link>
  );
}
