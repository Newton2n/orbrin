"use client";

import {
  ArrowRight,
  Check,
  Command,
  FolderKanban,
  Menu,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { AuthUser, Role } from "@/features/auth/types/auth.types";
import { cn } from "cn";
import { UserMenu } from "./dashboard/user-menu";
import Logo from "./shared/logo";
import { ThemeOptions, ThemeToggle } from "./theme-toggle";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "./ui/sheet";

const links = [
  { href: "/", label: "Overview" },
  { href: "/features", label: "Platform" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

interface PublicHeaderProps {
  user?: AuthUser | null;
}

function PublicNav({
  isMobile = false,
  closeSheet,
}: {
  isMobile?: boolean;
  closeSheet?: () => void;
}) {
  const pathname = usePathname();

  if (isMobile) {
    return (
      <nav aria-label="Primary navigation" className="mt-4 flex flex-col gap-1">
        {links.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeSheet}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "flex min-h-10 items-center rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground",
              )}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
    );
  }

  return (
    <nav
      aria-label="Primary navigation"
      className="glass-ultra hidden items-center gap-0.5 rounded-full p-1 lg:flex"
    >
      {links.map((link) => {
        const isActive = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-150",
              isActive
                ? "glass-strong text-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function PublicHeader({ user = null }: PublicHeaderProps) {
  const role: Role = user?.memberships[0]?.role ?? "MEMBER";
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="glass-strong sticky top-0 z-40 rounded-none border-x-0 border-t-0">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label="Orbrin home"
          className="flex min-w-0 items-center gap-2.5"
        >
          <Logo className="h-7 w-auto shrink-0" />
          <span className="font-heading text-base font-bold tracking-tight text-foreground">
            Orbrin
          </span>
          <span className="hidden rounded-full border border-border bg-card px-2 py-0.5 font-mono text-[10px] font-medium text-muted-foreground lg:inline-block">
            WORKSPACE
          </span>
        </Link>

        <PublicNav />

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />

          {user ? (
            <UserMenu user={user} role={role} showDashboard />
          ) : (
            <>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/login">Sign in</Link>
              </Button>

              <Button size="sm" asChild>
                <Link href="/register-owner">
                  Get started
                  <ArrowRight className="size-3.5" />
                </Link>
              </Button>
            </>
          )}
        </div>

        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                aria-label="Open navigation"
              />
            }
          >
            <Menu className="size-5" aria-hidden="true" />
          </SheetTrigger>

          <SheetContent className="flex w-full flex-col justify-between overflow-y-auto p-0 sm:max-w-sm">
            <div className="px-5 pt-5 pb-6">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <SheetTitle>Orbrin</SheetTitle>
              </div>

              <PublicNav isMobile closeSheet={() => setMobileOpen(false)} />

              <Separator className="my-5" />

              <div className="flex flex-col gap-2">
                {user ? (
                  <UserMenu
                    user={user}
                    role={role}
                    showDashboard
                    variant="labeled"
                  />
                ) : (
                  <>
                    <Button variant="outline" asChild className="w-full">
                      <Link
                        href="/login"
                        onClick={() => setMobileOpen(false)}
                      >
                        Sign in
                      </Link>
                    </Button>

                    <Button asChild className="w-full">
                      <Link
                        href="/register-owner"
                        onClick={() => setMobileOpen(false)}
                      >
                        Get started
                        <ArrowRight className="size-4" />
                      </Link>
                    </Button>
                  </>
                )}
              </div>
            </div>

            <div className="border-t border-border px-5 py-5">
              <p className="mb-3 text-xs font-medium tracking-wider text-muted-foreground uppercase">
                Appearance
              </p>

              <div className="flex justify-center">
                <ThemeOptions />
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

export function PublicFooter() {
  return (
    <footer className="glass-ultra rounded-none border-x-0 border-b-0">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-border pb-10 lg:flex-row lg:items-end">
          <div className="max-w-md">
            <Link
              href="/"
              aria-label="Orbrin home"
              className="inline-flex items-center gap-2.5 font-heading text-lg font-bold tracking-tight text-foreground"
            >
              <Logo className="h-7 w-auto" />
              <span>Orbrin</span>
            </Link>
            <p className="mt-3 font-display text-xl font-medium tracking-tight text-foreground">
              Calm, accountable software delivery for modern organizations.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button variant="outline" asChild>
              <Link href="/features">Explore platform</Link>
            </Button>
            <Button asChild>
              <Link href="/register-owner">
                Create workspace
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="mt-10 grid gap-8 sm:grid-cols-3 lg:grid-cols-4">
          <div>
            <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              Platform
            </p>
            <div className="mt-4 flex flex-col gap-2.5">
              <Link
                href="/features"
                className="text-sm text-foreground/80 transition-colors hover:text-primary"
              >
                Features
              </Link>
              <Link
                href="/pricing"
                className="text-sm text-foreground/80 transition-colors hover:text-primary"
              >
                Pricing
              </Link>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              Company
            </p>
            <div className="mt-4 flex flex-col gap-2.5">
              <Link
                href="/about"
                className="text-sm text-foreground/80 transition-colors hover:text-primary"
              >
                About Orbrin
              </Link>
              <Link
                href="/contact"
                className="text-sm text-foreground/80 transition-colors hover:text-primary"
              >
                Contact
              </Link>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              Access
            </p>
            <div className="mt-4 flex flex-col gap-2.5">
              <Link
                href="/login"
                className="text-sm text-foreground/80 transition-colors hover:text-primary"
              >
                Sign in
              </Link>
              <Link
                href="/register-owner"
                className="text-sm text-foreground/80 transition-colors hover:text-primary"
              >
                Create workspace
              </Link>
            </div>
          </div>

          <div className="sm:col-span-3 lg:col-span-1">
            <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              Architecture
            </p>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              Role-scoped workspaces for Admins, Managers, and Contributors.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Orbrin. All rights reserved.</span>
          <span>Built with clarity and precision.</span>
        </div>
      </div>
    </footer>
  );
}

export function ProductPreview() {
  return (
    <div className="glass-elevated overflow-hidden rounded-2xl text-left">
      <div className="flex items-center justify-between border-b border-(--glass-border) bg-(--glass-ultra-bg) px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-brand-caramel" />
          <span className="size-2.5 rounded-full bg-brand-copper" />
          <span className="size-2.5 rounded-full bg-brand-chocolate" />
        </div>
        <span className="font-mono text-[11px] text-muted-foreground">
          app.orbrin.io / workspace
        </span>
        <span className="w-10" aria-hidden="true" />
      </div>

      <div className="grid min-h-72 sm:grid-cols-[180px_1fr]">
        <div className="hidden border-r border-border bg-sidebar p-4 text-sidebar-foreground sm:block">
          <div className="mb-6 flex items-center gap-2 text-xs font-semibold">
            <Logo className="h-5 w-auto shrink-0" />
            <span>Orbrin</span>
          </div>

          <div className="flex flex-col gap-1 text-xs">
            <span className="rounded-md bg-sidebar-accent px-2.5 py-1.5 font-semibold text-sidebar-accent-foreground">
              Overview
            </span>
            <span className="px-2.5 py-1.5 text-muted-foreground">Projects</span>
            <span className="px-2.5 py-1.5 text-muted-foreground">Sprints</span>
            <span className="px-2.5 py-1.5 text-muted-foreground">Tasks</span>
            <span className="px-2.5 py-1.5 text-muted-foreground">Teams</span>
          </div>
        </div>

        <div className="bg-transparent p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold tracking-wider text-secondary uppercase">
                Live command
              </p>
              <h3 className="type-subsection mt-1 text-foreground">
                Delivery rhythm at a glance
              </h3>
            </div>
            <span className="rounded-full border border-primary/30 bg-primary/15 px-2.5 py-1 text-[11px] font-semibold text-primary">
              Sprint 14
            </span>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {[
              { label: "Active projects", value: "12", accent: "bg-primary" },
              { label: "Open tasks", value: "48", accent: "bg-secondary" },
              { label: "Team members", value: "16", accent: "bg-accent" },
            ].map((item) => (
              <div
                key={item.label}
                className="glass-ultra rounded-xl p-3.5"
              >
                <div className="flex items-center justify-between">
                  <p className="text-xs text-muted-foreground">{item.label}</p>
                  <span className={cn("size-2 rounded-full", item.accent)} />
                </div>
                <p className="type-numeric mt-2 text-2xl text-foreground">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          <div className="glass-ultra mt-4 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-foreground">
                Cycle throughput
              </span>
              <span className="text-xs text-muted-foreground">
                Last 8 sprints
              </span>
            </div>

            <div className="mt-4 flex items-end gap-1.5">
              {[35, 52, 44, 68, 61, 82, 74, 90].map((height, idx) => (
                <span
                  key={height}
                  className={cn(
                    "flex-1 rounded-t-sm transition-all",
                    idx % 3 === 0
                      ? "bg-primary"
                      : idx % 3 === 1
                        ? "bg-secondary"
                        : "bg-accent",
                  )}
                  style={{ height: `${height / 2}px` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export const featureCards = [
  {
    icon: FolderKanban,
    title: "Projects",
    body: "Keep initiatives, documents, teams, and delivery context together.",
  },
  {
    icon: Check,
    title: "Tasks",
    body: "Turn plans into clear next actions with ownership and priority.",
  },
  {
    icon: Zap,
    title: "Sprints",
    body: "Create a steady operating rhythm around focused delivery windows.",
  },
  {
    icon: Users,
    title: "Teams",
    body: "Make responsibilities and collaboration visible across the organization.",
  },
  {
    icon: ShieldCheck,
    title: "Organization control",
    body: "Manage members, roles, and workspace settings with confidence.",
  },
  {
    icon: Command,
    title: "One workspace",
    body: "Give every team a shared source of truth without extra ceremony.",
  },
];

export function FeatureGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-12">
      {featureCards.map(({ icon: Icon, title, body }, idx) => {
        const isWide = idx === 0 || idx === 3;
        return (
          <div
            key={title}
            className={cn(
              "glass-surface group rounded-2xl p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-(--glass-border-strong)",
              isWide ? "md:col-span-6" : "md:col-span-3",
            )}
          >
            <div className="flex items-center justify-between">
              <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <span className="font-mono text-[11px] text-muted-foreground">
                0{idx + 1}
              </span>
            </div>

            <h3 className="mt-5 font-heading text-base font-semibold text-foreground">
              {title}
            </h3>

            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {body}
            </p>
          </div>
        );
      })}
    </div>
  );
}

export function SectionIntro({
  eyebrow,
  title,
  body,
  as: Heading = "h2",
}: {
  eyebrow: string;
  title: string;
  body: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className="max-w-2xl">
      <p className="type-eyebrow text-primary">
        {eyebrow}
      </p>

      <Heading className="type-display mt-2.5 text-foreground">
        {title}
      </Heading>

      <p className="type-body-lg mt-3.5 text-muted-foreground">
        {body}
      </p>
    </div>
  );
}

export function PublicLayoutClient({
  children,
  user = null,
}: {
  children: React.ReactNode;
  user?: AuthUser | null;
}) {
  return (
    <div className="orbrin-ambient-public flex min-h-svh flex-col text-foreground">
      <PublicHeader user={user} />
      <div className="flex-1">{children}</div>
      <PublicFooter />
    </div>
  );
}

export function WorkflowSteps() {
  return (
    <div className="relative grid gap-4 md:grid-cols-4">
      {[
        {
          n: "01",
          title: "Plan",
          body: "Shape the work and define the outcome.",
        },
        {
          n: "02",
          title: "Organize",
          body: "Connect projects, teams, and ownership.",
        },
        {
          n: "03",
          title: "Execute",
          body: "Move tasks forward with shared context.",
        },
        {
          n: "04",
          title: "Deliver",
          body: "Review progress and keep momentum.",
        },
      ].map((step) => (
        <div
          key={step.n}
          className="glass-surface relative rounded-2xl p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-(--glass-border-strong)"
        >
          <span className="inline-flex items-center rounded-md bg-primary/10 px-2.5 py-1 font-mono text-xs font-semibold text-primary">
            {step.n}
          </span>

          <h3 className="mt-4 font-heading text-base font-semibold text-foreground">
            {step.title}
          </h3>

          <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
            {step.body}
          </p>
        </div>
      ))}
    </div>
  );
}

export function HeroIcon() {
  return <Sparkles className="size-4" aria-hidden="true" />;
}
