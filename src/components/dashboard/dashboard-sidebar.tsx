"use client";

import { Settings } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { Role } from "@/features/auth/types/auth.types";
import { cn } from "@/utils/utils";
import Logo from "../shared/logo";
import { dashboardNavigation } from "./shared/dashboard-content";

export function DashboardSidebar({
  role,
  organization,
}: {
  role: Role;
  organization: string;
}) {
  const pathname = usePathname();
  const items = dashboardNavigation[role];
  const mainItems = items.filter(
    (item) => item.label !== "User Profile" && item.label !== "Organization",
  );
  const settingsItem =
    items.find((item) => item.label === "Organization") ??
    items.find((item) => item.label === "User Profile");

  return (
    <TooltipProvider delay={150}>
      <aside
        className="sticky top-0 hidden h-svh w-[72px] shrink-0 flex-col items-center justify-between border-r border-border/60 bg-card/80 py-5 backdrop-blur-md md:flex"
        aria-label="Workspace navigation"
      >
        {/* Top Brand Mark */}
        <div className="shrink-0">
          <Tooltip>
            <TooltipTrigger
              render={
                <Link
                  href="/"
                  aria-label={`${organization} — Orbrin Home`}
                  className="flex size-10 items-center justify-center rounded-xl transition-transform hover:scale-105"
                />
              }
            >
              <Logo className="h-7 w-auto" />
            </TooltipTrigger>
            <TooltipContent side="right">
              <p className="font-medium">{organization}</p>
            </TooltipContent>
          </Tooltip>
        </div>

        {/* Center Circular Icon Navigation */}
        <nav
          className="flex flex-col items-center gap-2.5"
          aria-label="Primary"
        >
          {mainItems.map(({ href, label, icon: Icon }) => {
            const active =
              pathname === href ||
              (href !== `/dashboard/${role.toLowerCase()}` &&
                pathname.startsWith(`${href}/`));

            return (
              <Tooltip key={href}>
                <TooltipTrigger
                  render={
                    <Link
                      href={href}
                      aria-label={label}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex size-10 items-center justify-center rounded-full border transition-all duration-150",
                        active
                          ? "border-border bg-background text-foreground shadow-sm"
                          : "border-transparent text-muted-foreground hover:border-border/60 hover:bg-background/60 hover:text-foreground",
                      )}
                    />
                  }
                >
                  <Icon className="size-[18px]" strokeWidth={1.75} />
                </TooltipTrigger>
                <TooltipContent side="right">{label}</TooltipContent>
              </Tooltip>
            );
          })}
        </nav>

        {/* Bottom Settings Icon */}
        <div className="shrink-0">
          {settingsItem ? (
            <Tooltip>
              <TooltipTrigger
                render={
                  <Link
                    href={settingsItem.href}
                    aria-label={settingsItem.label}
                    className={cn(
                      "flex size-10 items-center justify-center rounded-full border transition-all duration-150",
                      pathname.startsWith(settingsItem.href)
                        ? "border-border bg-background text-foreground shadow-sm"
                        : "border-transparent text-muted-foreground hover:border-border/60 hover:bg-background/60 hover:text-foreground",
                    )}
                  />
                }
              >
                <Settings className="size-[18px]" strokeWidth={1.75} />
              </TooltipTrigger>
              <TooltipContent side="right">{settingsItem.label}</TooltipContent>
            </Tooltip>
          ) : (
            <span className="size-10" aria-hidden="true" />
          )}
        </div>
      </aside>
    </TooltipProvider>
  );
}
