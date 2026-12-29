"use client";

import { useState } from "react";
import { OrbrinEmptyIllustration } from "@/components/brand/orbrin-illustrations";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type {
  BillingSummary,
  OrganizationSprintStatusBreakdown,
  OrganizationTaskPriorityBreakdown,
  OrganizationTaskStatusBreakdown,
} from "@/hooks/queries/use-dashboard-stats";
import { cn } from "cn";

type Segment = {
  key: string;
  label: string;
  value: number;
  color: string;
};

export function TaskStatusDonutChart({
  title = "Task status distribution",
  status,
}: {
  title?: string;
  status: OrganizationTaskStatusBreakdown;
}) {
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);

  const segments: Segment[] = [
    { key: "DONE", label: "Completed", value: status.DONE ?? 0, color: "#2B7A5B" },
    { key: "IN_PROGRESS", label: "In Progress", value: status.IN_PROGRESS ?? 0, color: "#C08552" },
    { key: "REVIEW", label: "In Review", value: status.REVIEW ?? 0, color: "#8C5A3C" },
    { key: "TODO", label: "To Do", value: status.TODO ?? 0, color: "#4B2E2B" },
  ];

  const total = segments.reduce((sum, s) => sum + s.value, 0);
  const completionRate = total > 0 ? Math.round((status.DONE / total) * 100) : 0;

  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  let offsetAcc = 0;

  const activeSegment = segments.find((s) => s.key === hoveredKey);

  return (
    <Card className="animate-orbrin-enter">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        {total === 0 ? (
          <div className="flex flex-col items-center justify-center py-6 text-center">
            <OrbrinEmptyIllustration className="h-20 w-28" />
            <p className="mt-2 text-xs text-muted-foreground">
              No task status data available yet.
            </p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-6 sm:flex-row">
            <div className="relative flex size-36 shrink-0 items-center justify-center">
              <svg
                viewBox="0 0 144 144"
                className="size-full -rotate-90"
                role="img"
                aria-label={`${title}: ${completionRate}% completed`}
              >
                <circle
                  cx="72"
                  cy="72"
                  r={radius}
                  fill="none"
                  stroke="var(--muted)"
                  strokeWidth="14"
                />
                {segments.map((seg) => {
                  if (seg.value <= 0) return null;
                  const dashLength = (seg.value / total) * circumference;
                  const dashOffset = -offsetAcc;
                  offsetAcc += dashLength;
                  const isHovered = hoveredKey === seg.key;

                  return (
                    <circle
                      key={seg.key}
                      cx="72"
                      cy="72"
                      r={radius}
                      fill="none"
                      stroke={seg.color}
                      strokeWidth={isHovered ? 17 : 14}
                      strokeDasharray={`${dashLength} ${circumference}`}
                      strokeDashoffset={dashOffset}
                      strokeLinecap="butt"
                      className="transition-all duration-200"
                    />
                  );
                })}
              </svg>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="font-heading text-2xl font-bold tracking-tight text-foreground tabular-nums">
                  {activeSegment ? activeSegment.value : `${completionRate}%`}
                </span>
                <span className="text-[11px] font-medium text-muted-foreground">
                  {activeSegment ? activeSegment.label : "Done"}
                </span>
              </div>
            </div>

            <div className="grid w-full flex-1 gap-2.5">
              {segments.map((seg) => {
                const pct = total > 0 ? Math.round((seg.value / total) * 100) : 0;
                return (
                  <button
                    key={seg.key}
                    type="button"
                    onMouseEnter={() => setHoveredKey(seg.key)}
                    onMouseLeave={() => setHoveredKey(null)}
                    className={cn(
                      "flex items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors",
                      hoveredKey === seg.key ? "bg-muted" : "hover:bg-muted/60",
                    )}
                  >
                    <span className="flex items-center gap-2 font-medium text-foreground">
                      <span
                        className="size-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: seg.color }}
                      />
                      {seg.label}
                    </span>
                    <span className="font-mono text-muted-foreground tabular-nums">
                      {seg.value} ({pct}%)
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function PriorityBarChart({
  title = "Priority workload",
  priority,
}: {
  title?: string;
  priority: OrganizationTaskPriorityBreakdown;
}) {
  const rows: Segment[] = [
    { key: "URGENT", label: "Urgent", value: priority.URGENT ?? 0, color: "#B53D37" },
    { key: "HIGH", label: "High", value: priority.HIGH ?? 0, color: "#C08552" },
    { key: "MEDIUM", label: "Medium", value: priority.MEDIUM ?? 0, color: "#8C5A3C" },
    { key: "LOW", label: "Low", value: priority.LOW ?? 0, color: "#4B2E2B" },
  ];

  const total = rows.reduce((sum, r) => sum + r.value, 0);
  const maxVal = Math.max(...rows.map((r) => r.value), 1);

  return (
    <Card className="animate-orbrin-enter-1">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        {total === 0 ? (
          <div className="flex flex-col items-center justify-center py-6 text-center">
            <OrbrinEmptyIllustration className="h-20 w-28" />
            <p className="mt-2 text-xs text-muted-foreground">
              No priority breakdown available yet.
            </p>
          </div>
        ) : (
          <div className="space-y-3.5 pt-1">
            {rows.map((row) => {
              const widthPct = Math.round((row.value / maxVal) * 100);
              return (
                <div key={row.key} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-foreground">
                      {row.label}
                    </span>
                    <span className="font-mono text-muted-foreground tabular-nums">
                      {row.value}
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full transition-all duration-500 ease-out"
                      style={{
                        width: `${widthPct}%`,
                        backgroundColor: row.color,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function SprintCadenceChart({
  sprints,
}: {
  sprints: OrganizationSprintStatusBreakdown;
}) {
  const items: Segment[] = [
    { key: "ACTIVE", label: "Active", value: sprints.ACTIVE ?? 0, color: "#C08552" },
    { key: "PLANNING", label: "Planning", value: sprints.PLANNING ?? 0, color: "#8C5A3C" },
    { key: "COMPLETED", label: "Completed", value: sprints.COMPLETED ?? 0, color: "#4B2E2B" },
  ];

  const total = items.reduce((sum, i) => sum + i.value, 0);

  return (
    <Card className="animate-orbrin-enter-2">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold">Sprint cadence</CardTitle>
      </CardHeader>
      <CardContent>
        {total === 0 ? (
          <div className="flex flex-col items-center justify-center py-6 text-center">
            <OrbrinEmptyIllustration className="h-20 w-28" />
            <p className="mt-2 text-xs text-muted-foreground">
              No sprints created yet.
            </p>
          </div>
        ) : (
          <div className="space-y-4 pt-1">
            <div className="flex h-3.5 w-full overflow-hidden rounded-full bg-muted">
              {items.map((item) => {
                if (item.value <= 0) return null;
                const pct = (item.value / total) * 100;
                return (
                  <div
                    key={item.key}
                    style={{ width: `${pct}%`, backgroundColor: item.color }}
                    title={`${item.label}: ${item.value}`}
                    className="h-full transition-all duration-500"
                  />
                );
              })}
            </div>

            <div className="grid grid-cols-3 gap-2">
              {items.map((item) => (
                <div
                  key={item.key}
                  className="glass-ultra rounded-xl p-2.5"
                >
                  <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                    <span
                      className="size-2 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    {item.label}
                  </div>
                  <p className="mt-1 font-heading text-lg font-semibold text-foreground tabular-nums">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function BillingPulseChart({ billing }: { billing: BillingSummary }) {
  const items: Segment[] = [
    { key: "COMPLETED", label: "Paid", value: billing.completedPayments ?? 0, color: "#2B7A5B" },
    { key: "PENDING", label: "Pending", value: billing.pendingPayments ?? 0, color: "#C08552" },
    { key: "FAILED", label: "Failed", value: billing.failedPayments ?? 0, color: "#B53D37" },
    { key: "REFUNDED", label: "Refunded", value: billing.refundedPayments ?? 0, color: "#8C5A3C" },
  ];

  const total = billing.totalPayments ?? 0;

  return (
    <Card className="animate-orbrin-enter-2">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold">
          Subscription & billing health
        </CardTitle>
      </CardHeader>
      <CardContent>
        {total === 0 ? (
          <div className="flex flex-col items-center justify-center py-6 text-center">
            <OrbrinEmptyIllustration className="h-20 w-28" />
            <p className="mt-2 text-xs text-muted-foreground">
              No payment records yet.
            </p>
          </div>
        ) : (
          <div className="space-y-4 pt-1">
            <div className="flex items-baseline justify-between">
              <span className="text-xs text-muted-foreground">
                Total collected
              </span>
              <span className="font-heading text-xl font-bold text-foreground tabular-nums">
                {billing.totalCompletedAmount.toLocaleString()} {billing.currency}
              </span>
            </div>

            <div className="flex h-3 w-full overflow-hidden rounded-full bg-muted">
              {items.map((item) => {
                if (item.value <= 0) return null;
                const pct = (item.value / total) * 100;
                return (
                  <div
                    key={item.key}
                    style={{ width: `${pct}%`, backgroundColor: item.color }}
                    title={`${item.label}: ${item.value}`}
                    className="h-full transition-all duration-500"
                  />
                );
              })}
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {items.map((item) => (
                <div
                  key={item.key}
                  className="glass-ultra rounded-xl p-2"
                >
                  <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                    <span
                      className="size-2 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    {item.label}
                  </div>
                  <p className="mt-1 font-heading text-base font-semibold text-foreground tabular-nums">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
