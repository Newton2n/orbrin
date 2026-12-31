"use client";

import { Menu, Plus, Search } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@/components/ui/command";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { OPEN_CREATE_PROJECT_EVENT } from "@/components/projects/project-events";
import type { AuthUser, Role } from "@/features/auth/types/auth.types";
import { cn } from "cn";
import Logo from "../shared/logo";
import { NavLinks } from "./nav-links";
import { dashboardNavigation } from "./shared/dashboard-content";
import { UserMenu } from "./user-menu";

export function DashboardHeader({
  user,
  role,
}: {
  user: AuthUser;
  role: Role;
  organization: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [commandOpen, setCommandOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = dashboardNavigation[role];
  const quickTabs = navItems.slice(0, 3);
  const projectsPath = `/dashboard/${role.toLowerCase()}/projects`;
  const primaryActionHref =
    role === "MEMBER"
      ? "/dashboard/member/tasks"
      : `${projectsPath}?new=1`;
  const primaryActionLabel = role === "MEMBER" ? "My Tasks" : "New Project";
  const isProjectsPage = role !== "MEMBER" && pathname === projectsPath;

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen(true);
      }
    };

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  return (
    <header className="sticky top-0 z-40 shrink-0 px-4 pt-3 sm:px-6">
      <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between gap-3 rounded-2xl border border-border/70 bg-card/90 px-3 shadow-xs backdrop-blur-md sm:px-4">
        {/* Left: Mobile Drawer + Pill Navigation Tabs + Circular Search */}
        <div className="flex min-w-0 items-center gap-2">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon-sm"
                  className="shrink-0 rounded-full md:hidden"
                  aria-label="Open navigation"
                />
              }
            >
              <Menu className="size-4" />
            </SheetTrigger>

            <SheetContent side="left" className="flex w-[280px] flex-col p-0">
              <SheetTitle className="sr-only">Workspace navigation</SheetTitle>
              <div className="flex h-16 shrink-0 items-center gap-2.5 border-b border-border px-5">
                <Logo className="h-7 w-auto shrink-0" />
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="font-heading text-base font-semibold tracking-tight"
                >
                  Orbrin
                </Link>
              </div>
              <div className="min-h-0 flex-1 overflow-y-auto">
                <NavLinks
                  role={role}
                  onNavigate={() => setMobileOpen(false)}
                />
              </div>
            </SheetContent>
          </Sheet>

          <nav
            aria-label="Quick navigation"
            className="hidden items-center gap-1.5 md:flex"
          >
            {quickTabs.map(({ href, label, icon: Icon }) => {
              const active =
                pathname === href ||
                (href !== `/dashboard/${role.toLowerCase()}` &&
                  pathname.startsWith(`${href}/`));

              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "inline-flex h-9 items-center gap-2 rounded-full border px-3.5 text-xs font-medium transition-all",
                    active
                      ? "border-border bg-background text-foreground shadow-2xs"
                      : "border-transparent text-muted-foreground hover:border-border/60 hover:bg-background/60 hover:text-foreground",
                  )}
                >
                  <Icon className="size-3.5" strokeWidth={1.75} />
                  <span>{label}</span>
                </Link>
              );
            })}
          </nav>

          <Button
            variant="outline"
            size="icon-sm"
            className="size-9 rounded-full border-border/70 bg-background/80 text-muted-foreground hover:text-foreground"
            onClick={() => setCommandOpen(true)}
            aria-label="Search workspace (⌘K)"
          >
            <Search className="size-3.5" />
          </Button>
        </div>

        {/* Right: Quick Action Pill + Theme + Profile */}
        <div className="flex shrink-0 items-center gap-2">
          {isProjectsPage ? (
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="hidden h-9 rounded-full border-border/70 bg-background/90 px-3.5 text-xs font-medium sm:inline-flex"
              onClick={() => {
                window.dispatchEvent(new Event(OPEN_CREATE_PROJECT_EVENT));
              }}
            >
              <Plus className="size-3.5" />
              <span>{primaryActionLabel}</span>
            </Button>
          ) : (
            <Button
              variant="outline"
              size="sm"
              className="hidden h-9 rounded-full border-border/70 bg-background/90 px-3.5 text-xs font-medium sm:inline-flex"
              asChild
            >
              <Link href={primaryActionHref}>
                <Plus className="size-3.5" />
                <span>{primaryActionLabel}</span>
              </Link>
            </Button>
          )}

          <ThemeToggle />

          <UserMenu user={user} role={role} />
        </div>
      </div>

      <CommandDialog
        open={commandOpen}
        onOpenChange={setCommandOpen}
        title="Search workspace"
        description="Navigate across your workspace"
      >
        <Command className="rounded-xl border-0">
          <CommandInput placeholder="Jump to page..." />
          <CommandList>
            <CommandEmpty>No matching pages found.</CommandEmpty>
            <CommandGroup heading="Navigate">
              {navItems.map(({ href, label, icon: Icon }) => (
                <CommandItem
                  key={href}
                  onSelect={() => {
                    setCommandOpen(false);
                    router.push(href);
                  }}
                >
                  <Icon />
                  <span>{label}</span>
                  <CommandShortcut>↵</CommandShortcut>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </header>
  );
}
