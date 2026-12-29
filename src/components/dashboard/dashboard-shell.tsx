"use client";

import {
  AlertTriangle,
  ArrowUpRight,
  Clock,
  MailWarning,
  X,
} from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { useState } from "react";
import type { AuthUser, Role } from "@/features/auth/types/auth.types";
import { cn } from "cn";
import { DashboardHeader } from "./dashboard-header";
import { DashboardSidebar } from "./dashboard-sidebar";

function roleForUser(user: AuthUser): Role {
  return user.memberships[0]?.role ?? "MEMBER";
}

function WorkspaceBanner({
  type,
  title,
  description,
  href,
  linkLabel,
  onDismiss,
}: {
  type: "email" | "subscription" | "expired";
  title: string;
  description: string;
  href?: string;
  linkLabel?: string;
  onDismiss?: () => void;
}) {
  const Icon =
    type === "email"
      ? MailWarning
      : type === "expired"
        ? Clock
        : AlertTriangle;

  const toneClasses =
    type === "email"
      ? "border-info/30 bg-info/8 text-foreground"
      : type === "expired"
        ? "border-destructive/30 bg-destructive/8 text-foreground"
        : "border-warning/35 bg-warning/10 text-foreground";

  const iconClasses =
    type === "email"
      ? "bg-info/15 text-info"
      : type === "expired"
        ? "bg-destructive/15 text-destructive"
        : "bg-warning/20 text-warning-foreground dark:text-warning";

  return (
    <output
      className={cn(
        "flex flex-col justify-between gap-3 rounded-xl border px-4 py-3 sm:flex-row sm:items-center",
        toneClasses,
      )}
    >
      <div className="flex min-w-0 items-start gap-3 sm:items-center">
        <div
          className={cn(
            "flex size-8 shrink-0 items-center justify-center rounded-lg",
            iconClasses,
          )}
        >
          <Icon className="size-4" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold">{title}</p>
          <p className="text-xs leading-5 text-muted-foreground">
            {description}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 self-end sm:self-center">
        {href && linkLabel ? (
          <Link
            href={href}
            className="inline-flex items-center gap-1 rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground shadow-2xs transition-colors hover:bg-accent"
          >
            {linkLabel}
            <ArrowUpRight className="size-3.5" />
          </Link>
        ) : null}
        {onDismiss ? (
          <button
            type="button"
            onClick={onDismiss}
            aria-label={`Dismiss ${title}`}
            className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-background/60 hover:text-foreground"
          >
            <X className="size-4" />
          </button>
        ) : null}
      </div>
    </output>
  );
}

export function DashboardShell({
  children,
  user,
  showSubscriptionWarning,
  subscriptionExpired,
}: {
  children: ReactNode;
  user: AuthUser;
  showSubscriptionWarning: boolean;
  subscriptionExpired: boolean;
}) {
  const role = roleForUser(user);
  const [dismissedBanners, setDismissedBanners] = useState<string[]>([]);

  const organization =
    user.memberships[0]?.organization?.name || "Orbrin workspace";

  const emailUnverified = !user.emailVerified;
  const showExpiredWarning = subscriptionExpired && !showSubscriptionWarning;

  const dismiss = (key: string) => {
    setDismissedBanners((prev) => [...prev, key]);
  };

  const hasVisibleBanner =
    (emailUnverified && !dismissedBanners.includes("email")) ||
    (showSubscriptionWarning && !dismissedBanners.includes("subscription")) ||
    (showExpiredWarning && !dismissedBanners.includes("expired"));

  return (
    <div className="flex min-h-svh bg-muted/45">
      <DashboardSidebar
        role={role}
        organization={organization}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardHeader
          user={user}
          role={role}
          organization={organization}
        />

        <main className="flex-1 overflow-auto">
          <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-5 p-4 sm:p-6">
            {hasVisibleBanner && (
              <div className="flex flex-col gap-2.5">
                {emailUnverified && !dismissedBanners.includes("email") ? (
                  <WorkspaceBanner
                    type="email"
                    title="Verify your email"
                    description={`Your email address (${user.email}) is not verified. Verify it to access all workspace features.`}
                    href="/dashboard/profile"
                    linkLabel="Verify email"
                    onDismiss={() => dismiss("email")}
                  />
                ) : null}

                {showSubscriptionWarning &&
                !dismissedBanners.includes("subscription") ? (
                  <WorkspaceBanner
                    type="subscription"
                    title="Subscription required"
                    description="Your organization does not have an active subscription. Some features may be restricted."
                    href={
                      role === "ADMIN"
                        ? "/dashboard/admin/subscription"
                        : undefined
                    }
                    linkLabel={role === "ADMIN" ? "Subscribe now" : undefined}
                    onDismiss={() => dismiss("subscription")}
                  />
                ) : null}

                {showExpiredWarning && !dismissedBanners.includes("expired") ? (
                  <WorkspaceBanner
                    type="expired"
                    title="Subscription expired"
                    description="Your organization subscription has expired. Renew it to restore full access."
                    href={
                      role === "ADMIN"
                        ? "/dashboard/admin/subscription"
                        : undefined
                    }
                    linkLabel={
                      role === "ADMIN" ? "Renew subscription" : undefined
                    }
                    onDismiss={() => dismiss("expired")}
                  />
                ) : null}
              </div>
            )}

            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
