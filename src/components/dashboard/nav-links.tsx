"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Role } from "@/features/auth/types/auth.types";
import { cn } from "@/utils/utils";
import { dashboardNavigation } from "./shared/dashboard-content";

const GROUP_LABELS: Record<string, string> = {
  Overview: "Workspace",
  Activity: "Workspace",
  Projects: "Delivery",
  Sprints: "Delivery",
  Tasks: "Delivery",
  Teams: "Organization",
  Members: "Organization",
  Organization: "Organization",
  Subscription: "Billing",
  Profile: "Account",
};

export function NavLinks({
  role,
  collapsed = false,
  onNavigate,
}: {
  role: Role;
  collapsed?: boolean;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const items = dashboardNavigation[role];

  const grouped = items.reduce<Record<string, Array<(typeof items)[number]>>>(
    (acc, item) => {
      const group = GROUP_LABELS[item.label] ?? "Workspace";
      if (!acc[group]) acc[group] = [];
      acc[group].push(item);
      return acc;
    },
    {},
  );

  return (
    <nav className="flex flex-1 flex-col gap-4 p-3" aria-label="Primary">
      {Object.entries(grouped).map(([groupName, groupItems]) => (
        <div key={groupName} className="space-y-1">
          {!collapsed && (
            <p className="px-3 pb-1 text-[10px] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
              {groupName}
            </p>
          )}
          {groupItems.map(({ href, label, icon: Icon }) => {
            const active =
              pathname === href ||
              (href !== `/dashboard/${role.toLowerCase()}` &&
                pathname.startsWith(`${href}/`));

            return (
              <Link
                key={href}
                href={href}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                title={collapsed ? label : undefined}
                className={cn(
                  "relative flex h-9 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-all duration-150",
                  active
                    ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-2xs ring-1 ring-sidebar-border"
                    : "text-sidebar-foreground/75 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground",
                  collapsed && "justify-center px-0",
                )}
              >
                {active && !collapsed && (
                  <span
                    className="absolute top-1.5 bottom-1.5 left-0 w-1 rounded-r-full bg-sidebar-primary"
                    aria-hidden="true"
                  />
                )}
                <Icon className="size-4 shrink-0" aria-hidden="true" />
                {!collapsed && <span className="truncate">{label}</span>}
              </Link>
            );
          })}
        </div>
      ))}
    </nav>
  );
}
