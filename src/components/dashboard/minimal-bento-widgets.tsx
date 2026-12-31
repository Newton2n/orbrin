"use client";

import {
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  FolderKanban,
  ListTodo,
  Send,
  Sparkles,
  Target,
  ContactRound,
  UsersRound,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "cn";

export type TimelineRow = {
  id: string;
  label: string;
  sublabel: string;
  count: number;
  total: number;
  statusText: string;
  tone: "primary" | "success" | "warning" | "muted";
};

export function DeliveryTimelineCard({
  title,
  viewAllHref,
  controls,
  rows,
}: {
  title: string;
  viewAllHref: string;
  controls?: React.ReactNode;
  rows: TimelineRow[];
}) {
  return (
    <Card variant="solid" className="rounded-3xl border-border/70 bg-card shadow-xs">
      <CardHeader className="flex flex-col gap-3 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <CardTitle className="type-section text-foreground">{title}</CardTitle>
        <div className="flex flex-wrap items-center gap-2">
          {controls}
          <Button
            variant="outline"
            size="sm"
            className="h-8 shrink-0 rounded-full px-3 text-xs"
            asChild
          >
            <Link href={viewAllHref}>
              <ArrowUpRight className="size-3.5" />
              <span>View all</span>
            </Link>
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        {rows.map((row) => {
          const pct =
            row.total > 0
              ? Math.min(100, Math.round((row.count / row.total) * 100))
              : 0;
          const barWidth = row.count > 0 ? Math.max(4, pct) : 0;

          const barClass =
            row.tone === "success"
              ? "bg-success"
              : row.tone === "warning"
                ? "bg-warning"
                : row.tone === "primary"
                  ? "bg-primary"
                  : "bg-muted-foreground/45";

          const badgeClass =
            row.tone === "success"
              ? "border-success/25 bg-success/10 text-success"
              : row.tone === "warning"
                ? "border-warning/30 bg-warning/12 text-warning-foreground dark:text-warning"
                : row.tone === "primary"
                  ? "border-primary/25 bg-primary/10 text-primary"
                  : "border-border/60 bg-muted/60 text-muted-foreground";

          return (
            <div
              key={row.id}
              className="rounded-2xl border border-border/50 bg-background/60 p-3.5 transition-colors hover:border-border/80 sm:px-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-foreground">
                    {row.label}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    {row.sublabel}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center justify-end gap-2">
                  <span className="text-xs font-semibold text-foreground tabular-nums">
                    {row.count} {row.count === 1 ? "item" : "items"}
                  </span>
                  <span
                    className={cn(
                      "inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold whitespace-nowrap",
                      badgeClass,
                    )}
                  >
                    • {row.statusText}
                  </span>
                </div>
              </div>

              <div className="mt-3 flex items-center gap-3">
                <div className="relative h-2.5 min-w-0 flex-1 overflow-hidden rounded-full bg-muted/70">
                  {row.count > 0 ? (
                    <div
                      className={cn(
                        "h-full rounded-full transition-all duration-500",
                        barClass,
                      )}
                      style={{ width: `${barWidth}%` }}
                    />
                  ) : null}
                </div>
                <span className="w-10 shrink-0 text-right text-[11px] font-medium text-muted-foreground tabular-nums">
                  {row.count > 0 && pct === 0 ? "<1%" : `${pct}%`}
                </span>
              </div>

              {row.count === 0 ? (
                <p className="mt-2 text-[11px] text-muted-foreground">
                  No active items
                </p>
              ) : null}
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}

export type HighlightItem = {
  id: string;
  title: string;
  subtitle: string;
  metaLeft: string;
  metaRight: string;
  badgeText?: string;
  featured?: boolean;
};

export function PriorityHighlightsCard({
  title,
  viewAllHref,
  items,
}: {
  title: string;
  viewAllHref: string;
  items: HighlightItem[];
}) {
  return (
    <Card variant="solid" className="flex flex-col rounded-3xl border-border/70 bg-card shadow-xs">
      <CardHeader className="flex flex-row items-center justify-between gap-2 pb-3">
        <CardTitle className="type-card-title">{title}</CardTitle>
        <Button
          variant="outline"
          size="xs"
          className="h-7 rounded-full px-2.5 text-xs"
          asChild
        >
          <Link href={viewAllHref}>
            <ArrowUpRight className="size-3" />
            <span>View all</span>
          </Link>
        </Button>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-3">
        {items.map((item) => (
          <div
            key={item.id}
            className={cn(
              "rounded-2xl border p-3.5 transition-colors",
              item.featured
                ? "border-primary/30 bg-primary/12"
                : "border-border/60 bg-background/60",
            )}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-foreground">
                  {item.title}
                </p>
                <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">
                  {item.subtitle}
                </p>
              </div>
              {item.badgeText ? (
                <Badge
                  variant="outline"
                  className="shrink-0 rounded-full bg-background/85 text-[10px]"
                >
                  • {item.badgeText}
                </Badge>
              ) : null}
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-border/60 bg-background/80 px-2.5 py-1 text-[11px] font-medium text-foreground tabular-nums">
                <Clock3 className="size-3 text-muted-foreground" />
                {item.metaLeft}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-border/60 bg-background/80 px-2.5 py-1 text-[11px] font-medium text-foreground tabular-nums">
                <CalendarDays className="size-3 text-muted-foreground" />
                {item.metaRight}
              </span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

export type MetricTile = {
  id: string;
  title: string;
  subtitle: string;
  pillText: string;
  icon: "teams" | "projects" | "members" | "tasks" | "sprints" | "comments";
};

const tileIcons = {
  teams: UsersRound,
  projects: FolderKanban,
  members: ContactRound,
  tasks: CheckCircle2,
  sprints: Target,
  comments: ListTodo,
};

export function WorkspaceMetricsGrid({
  title,
  viewAllHref,
  tiles,
}: {
  title: string;
  viewAllHref: string;
  tiles: MetricTile[];
}) {
  return (
    <Card variant="solid" className="flex flex-col rounded-3xl border-border/70 bg-card shadow-xs">
      <CardHeader className="flex flex-row items-center justify-between gap-2 pb-3">
        <CardTitle className="type-card-title">{title}</CardTitle>
        <Button
          variant="outline"
          size="xs"
          className="h-7 rounded-full px-2.5 text-xs"
          asChild
        >
          <Link href={viewAllHref}>
            <ArrowUpRight className="size-3" />
            <span>View all</span>
          </Link>
        </Button>
      </CardHeader>

      <CardContent className="grid flex-1 grid-cols-2 gap-3">
        {tiles.map((tile) => {
          const Icon = tileIcons[tile.icon];
          return (
            <div
              key={tile.id}
              className="flex flex-col items-center justify-between rounded-2xl border border-border/60 bg-background/60 p-3.5 text-center"
            >
              <div className="flex size-10 items-center justify-center rounded-full bg-primary/12 text-primary">
                <Icon className="size-4" />
              </div>

              <div className="mt-2.5 min-w-0">
                <p className="truncate text-sm font-semibold text-foreground">
                  {tile.title}
                </p>
                <p className="truncate text-[11px] text-muted-foreground">
                  {tile.subtitle}
                </p>
              </div>

              <span className="mt-3 inline-flex items-center gap-1 rounded-full border border-border/60 bg-card px-2.5 py-1 text-[11px] font-medium text-foreground tabular-nums">
                <CheckCircle2 className="size-3 text-muted-foreground" />
                {tile.pillText}
              </span>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}

export function WelcomeCommandCard({
  firstName,
  actions,
}: {
  firstName: string;
  actions: Array<{ label: string; href: string }>;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const target = query.trim().toLowerCase();
    if (!target) return;

    const match = actions.find((a) =>
      a.label.toLowerCase().includes(target),
    );
    router.push(match ? match.href : actions[0]?.href ?? "/dashboard");
    setQuery("");
  }

  return (
    <Card variant="solid" className="flex flex-col justify-between rounded-3xl border-border/70 bg-card shadow-xs">
      <CardContent className="flex flex-1 flex-col items-center justify-between pt-6 text-center">
        {/* Soft Glowing Orb */}
        <div className="relative flex size-20 items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-primary/25 blur-xl" />
          <div className="relative flex size-16 items-center justify-center rounded-full border border-primary/30 bg-gradient-to-br from-primary/30 via-primary/15 to-background shadow-inner">
            <Sparkles className="size-6 text-primary" />
          </div>
        </div>

        <div className="mt-4 space-y-1">
          <h3 className="type-subsection text-foreground">
            Welcome, {firstName}
          </h3>
          <p className="text-sm text-muted-foreground">
            What can I help with today?
          </p>
        </div>

        <div className="mt-4 flex flex-wrap justify-center gap-1.5">
          {actions.map((action) => (
            <Button
              key={action.href}
              variant="outline"
              size="xs"
              className="h-7 rounded-full px-2.5 text-[11px]"
              asChild
            >
              <Link href={action.href}>{action.label}</Link>
            </Button>
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-5 flex w-full items-center gap-2 rounded-2xl border border-border/70 bg-background/80 p-2"
        >
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to projects, tasks, teams..."
            aria-label="Quick workspace jump"
            className="min-w-0 flex-1 bg-transparent px-2 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          <Button
            type="submit"
            variant="ghost"
            size="icon-xs"
            aria-label="Go"
            className="rounded-full"
          >
            <Send className="size-3.5" />
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
