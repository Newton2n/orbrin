"use client";

import { cn } from "cn";
import { Check, FileText, GitBranch, MessageSquare } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Logo from "@/components/shared/logo";
import { Button } from "@/components/ui/button";

const roles = {
  Admin: {
    title: "Delivery overview",
    note: "Govern organizations, teams and projects.",
    widths: [42, 74, 52, 86],
  },
  Manager: {
    title: "Sprint delivery",
    note: "Coordinate sprints and review work.",
    widths: [56, 82, 68, 48],
  },
  Member: {
    title: "My assigned work",
    note: "Focus on the tasks assigned to you.",
    widths: [34, 50, 28, 72],
  },
} as const;

type Role = keyof typeof roles;

const stages = [
  { label: "To Do Queue", tone: "bg-[#8C5A3C]" },
  { label: "In Progress", tone: "bg-primary" },
  { label: "In Review", tone: "bg-[#D9A463]" },
  { label: "Completed", tone: "bg-[#5F826C]" },
];

const benefits = [
  "Three role-scoped workspaces",
  "Email or Google sign-in",
  "Invite links for teams",
];

const chips = [
  { icon: GitBranch, label: "Active sprint" },
  { icon: FileText, label: "Project doc" },
  { icon: MessageSquare, label: "Comments" },
];

function Workspace() {
  const [role, setRole] = useState<Role>("Admin");
  const view = roles[role];

  return (
    <div className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-[0_32px_64px_-40px_rgba(75,46,43,0.55)] sm:rounded-3xl">
      <div className="flex flex-col gap-3 border-b border-border px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <Logo className="h-5 w-auto self-start sm:self-auto" />
        <fieldset
          aria-label="Preview a role"
          className="m-0 grid min-w-0 grid-cols-3 rounded-full border-0 bg-muted p-1"
        >
          {(Object.keys(roles) as Role[]).map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={role === name}
              onClick={() => setRole(name)}
              className={cn(
                "rounded-full px-4 py-1.5 text-xs font-semibold text-muted-foreground transition-colors focus-visible:outline-2 focus-visible:outline-primary",
                role === name && "bg-[#4B2E2B] text-[#FFF8F0]",
              )}
            >
              {name}
            </button>
          ))}
        </fieldset>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-6">
        <p className="font-heading text-lg font-semibold sm:text-xl">
          {view.title}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">{view.note}</p>

        <ul className="mt-5 flex flex-1 flex-col justify-between gap-4">
          {stages.map((stage, i) => (
            <li
              key={stage.label}
              className="grid gap-1.5 sm:grid-cols-[8rem_minmax(0,1fr)] sm:items-center sm:gap-4"
            >
              <span className="text-sm font-medium">{stage.label}</span>
              <span className="h-7 rounded-lg bg-muted p-1 sm:h-9">
                <span
                  className={cn(
                    "block h-full rounded-md transition-[width] duration-500 motion-reduce:transition-none",
                    stage.tone,
                  )}
                  style={{ width: `${view.widths[i]}%` }}
                />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function HeroSection({
  isAuthenticated,
}: {
  isAuthenticated: boolean;
}) {
  return (
    <section className="relative isolate overflow-hidden border-b border-border bg-background">
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-16">
          <h1 className="font-heading text-[clamp(2.5rem,7vw,5rem)] leading-[0.98] font-semibold tracking-[-0.04em] text-balance text-foreground">
            One workspace. Every role in focus.
          </h1>

          <div>
            <p className="max-w-[34rem] text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              Orbrin connects organizations, teams, projects, sprints, and task
              threads, so Admins govern, Managers coordinate delivery, and
              Members focus on their assigned work.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button
                size="lg"
                asChild
                className="h-12 rounded-full bg-[#4B2E2B] px-7 font-semibold text-[#FFF8F0] hover:bg-[#3A2220] dark:bg-[#C08552] dark:text-[#1A0F0E] dark:hover:bg-[#D09A6C]"
              >
                <Link href={isAuthenticated ? "/dashboard" : "/register-owner"}>
                  {isAuthenticated
                    ? "Open your dashboard"
                    : "Create your workspace"}
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="h-12 rounded-full px-7 font-semibold"
              >
                <Link href={isAuthenticated ? "/features" : "/login"}>
                  {isAuthenticated
                    ? "Explore the platform"
                    : "Try a demo workspace"}
                </Link>
              </Button>
            </div>

            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-1.5">
                  <Check className="size-3.5 text-primary" />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:mt-14 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-5">
          <Workspace />

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1 lg:gap-5">
            <div className="relative min-h-56 overflow-hidden rounded-2xl sm:min-h-64 sm:rounded-3xl">
              <Image
                src="/images/studio-collaboration.jpg"
                alt="Two teammates reviewing work together on a laptop in a warm sunlit studio"
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 767px) 92vw, (max-width: 1023px) 46vw, 420px"
                className="object-cover"
              />
            </div>

            <div className="rounded-2xl bg-[#4B2E2B] p-5 text-[#FFF8F0] sm:rounded-3xl sm:p-6">
              <p className="text-xs font-semibold text-[#EBC28C]">In Review</p>
              <p className="mt-2 font-heading text-lg leading-snug font-semibold">
                Finalize sprint deliverables &amp; project documentation
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {chips.map(({ icon: Icon, label }) => (
                  <li
                    key={label}
                    className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs"
                  >
                    <Icon className="size-3" />
                    {label}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}