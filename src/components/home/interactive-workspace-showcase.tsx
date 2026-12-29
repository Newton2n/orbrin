"use client";

import {
  CheckCircle2,
  FolderKanban,
  ListTodo,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { useState } from "react";
import Logo from "@/components/shared/logo";
import { Badge } from "@/components/ui/badge";
import { cn } from "cn";

type RoleTab = "admin" | "manager" | "member";

const ROLE_DATA: Record<
  RoleTab,
  {
    label: string;
    eyebrow: string;
    headline: string;
    description: string;
    highlights: string[];
    pipeline: Array<{
      name: string;
      sub: string;
      width: string;
      status: string;
      barColor: string;
    }>;
    pulse: Array<{ title: string; value: string }>;
  }
> = {
  admin: {
    label: "Admin",
    eyebrow: "Organization governance",
    headline: "Full visibility across teams, billing, and delivery.",
    description:
      "Admins manage organization settings, invite members, assign roles, monitor date-range reports, and oversee subscription billing.",
    highlights: [
      "Invite & manage organization members and roles",
      "Date-range delivery & billing analytics",
      "Organization logo, settings, and Stripe subscription",
    ],
    pipeline: [
      {
        name: "To Do Queue",
        sub: "Backlog & triage",
        width: "42%",
        status: "Queued",
        barColor: "bg-secondary text-secondary-foreground",
      },
      {
        name: "In Progress",
        sub: "Active sprint work",
        width: "74%",
        status: "Active",
        barColor: "bg-primary text-primary-foreground",
      },
      {
        name: "In Review",
        sub: "Awaiting sign-off",
        width: "36%",
        status: "Pending",
        barColor: "bg-amber-500/90 text-amber-950",
      },
      {
        name: "Completed",
        sub: "Delivered tasks",
        width: "86%",
        status: "Approved",
        barColor: "bg-emerald-600/90 text-white",
      },
    ],
    pulse: [
      { title: "Teams", value: "Org squads" },
      { title: "Projects", value: "Docs & scope" },
      { title: "Members", value: "Role access" },
      { title: "Billing", value: "Pro Plan" },
    ],
  },
  manager: {
    label: "Manager",
    eyebrow: "Execution workspace",
    headline: "Coordinate sprints, projects, and team capacity.",
    description:
      "Managers structure project lifecycles, plan time-boxed sprints, assign tasks with clear priorities, and track team activity.",
    highlights: [
      "Create and manage projects with attached documents",
      "Plan sprints across Planning, Active, and Completed",
      "Assign tasks and monitor team activity streams",
    ],
    pipeline: [
      {
        name: "Sprint Planning",
        sub: "Upcoming cycles",
        width: "48%",
        status: "Planning",
        barColor: "bg-secondary text-secondary-foreground",
      },
      {
        name: "Active Sprints",
        sub: "In-flight delivery",
        width: "82%",
        status: "Active",
        barColor: "bg-primary text-primary-foreground",
      },
      {
        name: "Review Queue",
        sub: "Team feedback",
        width: "54%",
        status: "Pending",
        barColor: "bg-amber-500/90 text-amber-950",
      },
      {
        name: "Closed Sprints",
        sub: "Shipped milestones",
        width: "68%",
        status: "Done",
        barColor: "bg-emerald-600/90 text-white",
      },
    ],
    pulse: [
      { title: "Sprints", value: "Time-boxed" },
      { title: "Priority", value: "4 levels" },
      { title: "Activity", value: "Live feed" },
      { title: "Teams", value: "Assigned" },
    ],
  },
  member: {
    label: "Member",
    eyebrow: "Personal focus",
    headline: "See your assigned tasks without the noise.",
    description:
      "Contributors land directly on their assigned workload, update task statuses, collaborate in comment threads, and browse project docs.",
    highlights: [
      "Dedicated My Tasks queue with status & priority",
      "Inline comment threads on every task",
      "Browse assigned projects and active sprints",
    ],
    pipeline: [
      {
        name: "To Do",
        sub: "Ready to start",
        width: "35%",
        status: "Queued",
        barColor: "bg-secondary text-secondary-foreground",
      },
      {
        name: "In Progress",
        sub: "Currently moving",
        width: "64%",
        status: "Active",
        barColor: "bg-primary text-primary-foreground",
      },
      {
        name: "In Review",
        sub: "Awaiting feedback",
        width: "28%",
        status: "Pending",
        barColor: "bg-amber-500/90 text-amber-950",
      },
      {
        name: "Completed",
        sub: "Closed successfully",
        width: "78%",
        status: "Done",
        barColor: "bg-emerald-600/90 text-white",
      },
    ],
    pulse: [
      { title: "My Tasks", value: "Focused" },
      { title: "Projects", value: "Assigned" },
      { title: "Sprints", value: "Current" },
      { title: "Comments", value: "Threads" },
    ],
  },
};

export function InteractiveWorkspaceShowcase() {
  const [activeRole, setActiveRole] = useState<RoleTab>("admin");
  const current = ROLE_DATA[activeRole];

  return (
    <div className="space-y-8">
      {/* Role Switcher Pills */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Workspace role previews"
          className="glass-ultra inline-flex items-center gap-1 rounded-full p-1.5"
        >
          {(["admin", "manager", "member"] as const).map((role) => {
            const isSelected = activeRole === role;
            return (
              <button
                key={role}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveRole(role)}
                className={cn(
                  "rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-150",
                  isSelected
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {ROLE_DATA[role].label} Workspace
              </button>
            );
          })}
        </div>

        <p className="type-meta text-muted-foreground">
          Role-scoped navigation & permissions built in
        </p>
      </div>

      {/* Interactive Split Showcase */}
      <div
        key={activeRole}
        className="grid animate-orbrin-scale items-stretch gap-6 lg:grid-cols-[0.38fr_0.62fr]"
      >
        <div className="glass-surface flex flex-col justify-between rounded-3xl p-6 sm:p-8">
          <div>
            <p className="type-eyebrow text-primary">{current.eyebrow}</p>
            <h3 className="type-section mt-3 text-foreground">
              {current.headline}
            </h3>
            <p className="type-body mt-3 text-muted-foreground">
              {current.description}
            </p>
          </div>

          <ul className="mt-8 space-y-3 border-t border-border/60 pt-6">
            {current.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-foreground"
              >
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Simulated Minimal Orbrin Dashboard Frame */}
        <div className="glass-elevated overflow-hidden rounded-3xl p-3 sm:p-4">
          <div className="flex overflow-hidden rounded-2xl border border-border/70 bg-background/85">
            {/* Mini Icon Rail */}
            <div className="hidden w-14 shrink-0 flex-col items-center justify-between border-r border-border/60 bg-card/80 py-4 sm:flex">
              <Logo className="h-5 w-auto" />
              <div className="flex flex-col items-center gap-2">
                <span className="flex size-8 items-center justify-center rounded-full border border-border bg-background text-foreground shadow-2xs">
                  <Sparkles className="size-3.5" />
                </span>
                <span className="flex size-8 items-center justify-center rounded-full text-muted-foreground">
                  <FolderKanban className="size-3.5" />
                </span>
                <span className="flex size-8 items-center justify-center rounded-full text-muted-foreground">
                  <ListTodo className="size-3.5" />
                </span>
                <span className="flex size-8 items-center justify-center rounded-full text-muted-foreground">
                  <Users className="size-3.5" />
                </span>
              </div>
              <span className="flex size-8 items-center justify-center rounded-full text-muted-foreground">
                <ShieldCheck className="size-3.5" />
              </span>
            </div>

            {/* Main Preview Canvas */}
            <div className="min-w-0 flex-1 space-y-4 p-4 sm:p-5">
              {/* Pill Header */}
              <div className="flex items-center justify-between gap-2 rounded-2xl border border-border/60 bg-card/90 px-3 py-2">
                <div className="flex items-center gap-1.5">
                  <span className="rounded-full border border-border bg-background px-2.5 py-1 text-[11px] font-medium text-foreground">
                    Overview
                  </span>
                  <span className="hidden rounded-full px-2.5 py-1 text-[11px] text-muted-foreground sm:inline">
                    Projects
                  </span>
                  <span className="hidden rounded-full px-2.5 py-1 text-[11px] text-muted-foreground sm:inline">
                    Tasks
                  </span>
                </div>
                <Badge variant="outline" className="rounded-full text-[10px]">
                  {current.label} view
                </Badge>
              </div>

              {/* Pipeline Rows */}
              <div className="space-y-2 rounded-2xl border border-border/60 bg-card/80 p-3.5">
                <div className="flex items-center justify-between pb-1">
                  <span className="text-xs font-semibold text-foreground">
                    Delivery Pipeline
                  </span>
                  <span className="text-[11px] text-muted-foreground">
                    Live status
                  </span>
                </div>
                {current.pipeline.map((row) => (
                  <div
                    key={row.name}
                    className="grid items-center gap-2 rounded-xl border border-border/50 bg-background/60 px-2.5 py-2 sm:grid-cols-[130px_1fr]"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-xs font-medium text-foreground">
                        {row.name}
                      </p>
                      <p className="truncate text-[10px] text-muted-foreground">
                        {row.sub}
                      </p>
                    </div>
                    <div className="flex h-7 items-center rounded-lg bg-muted/60 px-1">
                      <div
                        className={cn(
                          "flex h-5 items-center justify-between rounded-md px-2 text-[10px] font-medium transition-all duration-500",
                          row.barColor,
                        )}
                        style={{ width: row.width }}
                      >
                        <span className="truncate">{row.status}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom 4 Pulse Tiles */}
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {current.pulse.map((tile) => (
                  <div
                    key={tile.title}
                    className="rounded-xl border border-border/60 bg-card/80 p-2.5 text-center"
                  >
                    <p className="text-[11px] font-semibold text-foreground">
                      {tile.title}
                    </p>
                    <p className="mt-0.5 text-[10px] text-muted-foreground">
                      {tile.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
