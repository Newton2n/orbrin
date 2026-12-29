import { KeyRound, ShieldCheck, UserPlus } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { OrbrinHeroOrbital } from "@/components/brand/orbrin-illustrations";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import Logo from "../../components/shared/logo";
import { ThemeToggle } from "../../components/theme-toggle";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="orbrin-ambient-auth grid min-h-svh lg:grid-cols-[0.44fr_0.56fr]">
      {/* Left Architectural Dark Chocolate & Caramel Rail */}
      <aside className="relative hidden flex-col justify-between overflow-hidden border-r border-border bg-gradient-to-br from-[#4B2E2B] via-[#3A221F] to-[#8C5A3C]/85 p-10 text-[#FFF8F0] lg:flex xl:p-14">
        <div className="relative z-10 flex items-center justify-between">
          <Link
            href="/"
            aria-label="Orbrin home"
            className="flex items-center gap-2.5"
          >
            <Logo variant="onDark" className="h-8 w-auto" />
            <span className="font-heading text-base font-bold tracking-tight text-[#FFF8F0]">
              Orbrin
            </span>
          </Link>
          <span className="rounded-full border border-[#C08552]/40 bg-[#C08552]/15 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#FFF8F0]">
            WORKSPACE
          </span>
        </div>

        <div className="relative z-10 my-auto space-y-8 py-10">
          <div>
            <p className="type-eyebrow text-[#C08552]">
              Role-scoped access
            </p>
            <h2 className="type-display mt-3 text-[#FFF8F0]">
              One sign-in. Every project your team is running.
            </h2>
            <p className="mt-3 max-w-md text-sm leading-6 text-[#FFF8F0]/75">
              Your role decides what you see the moment you land — nothing to
              configure, nothing to wait on.
            </p>
          </div>

          <div className="rounded-2xl border border-[#FFF8F0]/18 bg-[#FFF8F0]/8 p-5 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,248,240,0.22)]">
            <div className="flex items-center justify-between border-b border-[#FFF8F0]/12 pb-3">
              <p className="text-sm font-medium text-[#FFF8F0]">
                Northwind Studio
              </p>
              <span className="flex items-center gap-1.5 text-xs text-[#FFF8F0]/90">
                <span className="size-1.5 rounded-full bg-[#C08552]" />
                Live workspace
              </span>
            </div>
            <div className="mt-3 space-y-2.5">
              <PreviewRow initials="AK" name="Amara Kim" roleLabel="Admin" />
              <PreviewRow initials="MR" name="Milo Reyes" roleLabel="Manager" />
              <PreviewRow initials="SB" name="Sara Beck" roleLabel="Member" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 text-xs">
            <FlowPill icon={KeyRound} title="Fast sign-in" />
            <FlowPill icon={UserPlus} title="Invite links" />
            <FlowPill icon={ShieldCheck} title="Role access" />
          </div>
        </div>

        <div className="pointer-events-none absolute -right-24 -bottom-24 w-96 opacity-20">
          <OrbrinHeroOrbital />
        </div>

        <div className="relative z-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#FFF8F0]/15 pt-5 text-xs text-[#FFF8F0]/75">
          <FooterLink href="/login">Sign in</FooterLink>
          <FooterLink href="/register-owner">Create workspace</FooterLink>
          <FooterLink href="/forgot-password">Reset password</FooterLink>
          <FooterLink href="/register-member">Have an invitation?</FooterLink>
        </div>
      </aside>

      {/* Right Open Glass Form Canvas */}
      <section className="orbrin-blueprint-grid flex min-h-svh flex-col px-4 py-6 sm:px-8 lg:px-14">
        <div className="flex items-center justify-between lg:justify-end">
          <Link
            href="/"
            aria-label="Orbrin home"
            className="flex items-center gap-2 lg:hidden"
          >
            <Logo className="h-7 w-auto" />
            <span className="font-heading text-sm font-bold text-foreground">
              Orbrin
            </span>
          </Link>
          <ThemeToggle />
        </div>

        <div className="animate-orbrin-scale my-auto flex w-full justify-center py-8">
          <div className="glass-elevated w-full max-w-md rounded-2xl p-6 sm:p-8">
            {children}
          </div>
        </div>
      </section>
    </main>
  );
}

function PreviewRow({
  initials,
  name,
  roleLabel,
}: {
  initials: string;
  name: string;
  roleLabel: string;
}) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2.5">
        <Avatar className="size-6">
          <AvatarFallback className="bg-[#C08552]/30 text-[10px] font-semibold text-[#FFF8F0]">
            {initials}
          </AvatarFallback>
        </Avatar>
        <span className="text-sm text-[#FFF8F0]">{name}</span>
      </div>
      <Badge className="border-[#C08552]/35 bg-[#C08552]/20 font-normal text-[#FFF8F0]">
        {roleLabel}
      </Badge>
    </div>
  );
}

function FlowPill({
  icon: Icon,
  title,
}: {
  icon: typeof KeyRound;
  title: string;
}) {
  return (
    <div className="flex items-center gap-2 rounded-lg border border-[#FFF8F0]/18 bg-[#FFF8F0]/8 px-3 py-2 text-[#FFF8F0]/90 backdrop-blur-xs">
      <Icon className="size-3.5 shrink-0 text-[#C08552]" strokeWidth={1.75} />
      <span className="truncate font-medium">{title}</span>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="transition-colors hover:text-[#C08552] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C08552]"
    >
      {children}
    </Link>
  );
}
