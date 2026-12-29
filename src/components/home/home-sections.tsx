import {
  ArrowRight,
  Check,
  CheckCircle2,
  FileText,
  FolderKanban,
  GitBranch,
  Layers,
  ListTodo,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Target,
  UserPlus,
  Users,
  XCircle,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  OrbrinHierarchyDiagram,
  OrbrinSprintWave,
} from "@/components/brand/orbrin-illustrations";
import { ScrollReveal } from "@/components/home/scroll-reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function ArchitectureStrip() {
  const pillars = [
    {
      icon: Layers,
      title: "Organizations",
      detail: "Workspace settings & billing",
    },
    {
      icon: Users,
      title: "Teams",
      detail: "Squads assigned to projects",
    },
    {
      icon: Target,
      title: "Sprints",
      detail: "Planning, Active & Completed",
    },
    {
      icon: ListTodo,
      title: "Tasks",
      detail: "Status, priority & comments",
    },
  ];

  return (
    <section className="relative z-10 border-b border-border/70 bg-card/55 py-7 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-4 flex items-center justify-between gap-4">
          <p className="type-eyebrow text-primary">
            One connected architecture
          </p>
          <span className="hidden font-mono text-[11px] text-muted-foreground sm:block">
            Org → Team → Project → Sprint → Task
          </span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map(({ icon: Icon, title, detail }) => (
            <div
              key={title}
              className="glass-ultra flex items-center gap-3.5 rounded-2xl px-4 py-3.5 transition-colors hover:border-primary/35"
            >
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-border/70 bg-background/70 text-primary">
                <Icon className="size-4" />
              </div>
              <div>
                <p className="type-label font-semibold text-foreground">
                  {title}
                </p>
                <p className="type-meta text-muted-foreground">{detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProblemSolutionSection() {
  return (
    <section className="orbrin-section-warm relative overflow-hidden border-b border-border/70 py-20 lg:py-28">
      <div
        aria-hidden="true"
        className="orbrin-dot-pattern pointer-events-none absolute inset-y-0 right-0 w-1/3 opacity-50 [mask-image:linear-gradient(to_left,black,transparent)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
          <ScrollReveal>
            <div>
              <p className="type-eyebrow text-primary">Why Orbrin</p>
              <h2 className="type-display mt-2.5 text-foreground">
                Work slows down when{" "}
                <span className="italic text-primary">
                  context is scattered.
                </span>
              </h2>
              <p className="type-body-lg mt-3.5 max-w-xl text-muted-foreground">
                Teams lose momentum switching between disconnected task lists,
                spreadsheets, and chat threads without clear ownership.
              </p>

              <div className="mt-7 grid max-w-md grid-cols-3 gap-3">
                {[
                  { value: "5", label: "linked layers" },
                  { value: "3", label: "role views" },
                  { value: "1", label: "source of truth" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="glass-ultra rounded-2xl px-3 py-3.5 text-center"
                  >
                    <p className="type-numeric text-2xl text-foreground">
                      {stat.value}
                    </p>
                    <p className="mt-0.5 text-[11px] leading-tight text-muted-foreground">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Custom SVG architectural hierarchy diagram */}
          <ScrollReveal delay={100} direction="right">
            <figure className="relative">
              <div className="glass-elevated relative overflow-hidden rounded-[1.75rem] p-4 sm:p-6">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 right-0 size-56 rounded-full bg-[radial-gradient(circle,rgba(192,133,82,0.3),transparent_68%)]"
                />
                <div className="relative flex items-center justify-between gap-3 pb-3">
                  <div>
                    <p className="type-eyebrow text-primary">
                      Traceable hierarchy
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-foreground">
                      Every layer stays connected
                    </p>
                  </div>
                  <Badge variant="outline" className="rounded-full text-[10px]">
                    Live structure
                  </Badge>
                </div>
                <div className="relative rounded-2xl border border-border/50 bg-background/45 p-2 sm:p-4">
                  <OrbrinHierarchyDiagram className="min-h-[180px]" />
                </div>
                <figcaption className="relative mt-3 flex flex-wrap gap-1.5 text-[11px] text-muted-foreground">
                  {[
                    { label: "Organization", dot: "bg-[#8C5A3C]" },
                    { label: "Teams & Roles", dot: "bg-[#C08552]" },
                    { label: "Projects & Sprints", dot: "bg-[#C08552]" },
                    { label: "Delivered Tasks", dot: "bg-[#4B2E2B] dark:bg-[#FFF8F0]" },
                  ].map((item) => (
                    <span
                      key={item.label}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-background/60 px-2.5 py-0.5"
                    >
                      <span className={`size-1.5 rounded-full ${item.dot}`} />
                      {item.label}
                    </span>
                  ))}
                </figcaption>
              </div>
            </figure>
          </ScrollReveal>
        </div>

        {/* Editorial studio photograph composition + before/after contrast */}
        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-12">
          <ScrollReveal direction="left" className="h-full lg:col-span-7">
            <div className="relative h-full min-h-[360px] overflow-hidden rounded-[2rem] border border-border/70 bg-[#1A0F0E] shadow-[0_32px_70px_-32px_rgba(75,46,43,0.55)] sm:min-h-[440px]">
              <Image
                src="/images/studio-collaboration.jpg"
                alt="Two product designers collaborating calmly over a laptop at a sunlit oak studio table"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-[58%_42%] transition-transform duration-[1400ms] ease-out hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#160c0b]/92 via-[#160c0b]/20 to-transparent"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#160c0b]/40 via-transparent to-[#C08552]/20"
              />

              <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full border border-[#FFF8F0]/20 bg-[#1A0F0E]/55 px-3 py-1.5 text-[11px] font-medium text-[#FFF8F0] backdrop-blur-md">
                <Users className="size-3.5 text-[#E7B98D]" />
                Studio collaboration · Shared context
              </div>

              <div className="absolute right-4 bottom-4 left-4 sm:left-5 sm:max-w-md">
                <div className="rounded-2xl border border-[#FFF8F0]/15 bg-[#1A0F0E]/65 p-4 text-[#FFF8F0] shadow-2xl backdrop-blur-xl sm:p-5">
                  <p className="type-eyebrow text-[#E0A36C]">One shared truth</p>
                  <p className="mt-1.5 font-display text-xl leading-snug sm:text-2xl">
                    Managers and contributors look at the same live plan.
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {["Admin", "Manager", "Member"].map((role) => (
                      <span
                        key={role}
                        className="rounded-full border border-[#FFF8F0]/15 bg-[#FFF8F0]/10 px-2.5 py-1 text-[11px] text-[#FFF8F0]/85"
                      >
                        {role}
                      </span>
                    ))}
                    <span className="ml-auto inline-flex items-center gap-1.5 text-[11px] text-[#E7B98D]">
                      <span className="size-1.5 rounded-full bg-[#E0A36C]" />
                      Synced
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <div className="grid gap-6 lg:col-span-5">
            <ScrollReveal delay={80} className="h-full">
              <div className="flex h-full flex-col rounded-[1.75rem] border border-border/70 bg-card/55 p-6 sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <Badge
                    variant="outline"
                    className="w-fit rounded-full text-muted-foreground"
                  >
                    Without structure
                  </Badge>
                  <XCircle className="size-4 text-destructive/70" />
                </div>
                <h3 className="type-subsection mt-4 text-foreground">
                  Fragmented tools & unclear boundaries
                </h3>
                <ul className="mt-5 space-y-4">
                  {[
                    "Projects, sprint goals, and task comments live in separate apps.",
                    "Everyone sees the same cluttered interface regardless of role.",
                    "Managers chase status updates instead of reviewing delivery.",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-muted-foreground"
                    >
                      <XCircle className="mt-0.5 size-4 shrink-0 text-destructive/80" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={160} className="h-full">
              <div className="glass-elevated flex h-full flex-col rounded-[1.75rem] p-6 sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <Badge variant="solid" className="w-fit rounded-full">
                    With Orbrin
                  </Badge>
                  <CheckCircle2 className="size-4 text-success" />
                </div>
                <h3 className="type-subsection mt-4 text-foreground">
                  One traceable hierarchy from org to task
                </h3>
                <ul className="mt-5 space-y-4">
                  {[
                    "Organizations, teams, projects, sprints, and tasks stay linked.",
                    "Admins, Managers, and Members each get a tailored workspace.",
                    "Task statuses, priorities, documents, and threads live together.",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-foreground"
                    >
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HowItWorksTimeline() {
  const steps = [
    {
      num: "01",
      title: "Create your organization",
      body: "Register as an owner to set up your organization name, workspace URL, and admin controls.",
      href: "/register-owner",
      cta: "Create workspace",
    },
    {
      num: "02",
      title: "Invite members & form teams",
      body: "Send invitation links to your team and group contributors into focused squads with clear roles.",
      href: "/features",
      cta: "See team controls",
    },
    {
      num: "03",
      title: "Launch projects & sprints",
      body: "Attach project documents, assign teams, and organize delivery into Planning and Active sprints.",
      href: "/features",
      cta: "Explore sprints",
    },
    {
      num: "04",
      title: "Execute & review tasks",
      body: "Move tasks from To Do through Review to Done with priority levels and inline comment threads.",
      href: "/login",
      cta: "Try demo accounts",
    },
  ];

  return (
    <section className="relative overflow-hidden border-b border-border/70 py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_50%_60%_at_50%_0%,rgba(192,133,82,0.18),transparent_72%)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="type-eyebrow text-primary">How Orbrin works</p>
              <h2 className="type-display mt-2.5 text-foreground">
                From workspace setup to{" "}
                <span className="italic text-primary">steady delivery.</span>
              </h2>
            </div>
            <p className="type-body max-w-sm text-muted-foreground">
              A calm four-step rollout that connects organization structure to
              the sprint cadence your team already understands.
            </p>
          </div>
        </ScrollReveal>

        {/* Animated sprint cadence wave, visible on both mobile and desktop */}
        <ScrollReveal delay={80} className="mt-8">
          <div className="relative overflow-hidden rounded-[1.75rem] border border-border/70 bg-card/45 px-4 py-4 backdrop-blur-md sm:px-8 sm:py-6">
            <div
              aria-hidden="true"
              className="orbrin-dot-pattern absolute inset-0 opacity-30"
            />
            <div className="relative">
              <div className="flex items-center justify-between gap-3 pb-2">
                <span className="type-eyebrow text-primary">
                  Sprint cadence
                </span>
                <span className="hidden font-mono text-[11px] text-muted-foreground sm:inline">
                  Planning → Active → Review → Done
                </span>
              </div>
              <OrbrinSprintWave />
              <div className="mt-1 hidden grid-cols-4 gap-2 text-center font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase sm:grid">
                {["Plan", "Sprint", "Review", "Ship"].map((label) => (
                  <span key={label}>{label}</span>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>

        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, idx) => (
            <ScrollReveal key={step.num} delay={idx * 70} className="h-full">
              <div className="glass-surface relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-6 transition-all duration-200 hover:-translate-y-0.5">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-primary via-secondary to-transparent opacity-70"
                />
                <div>
                  <span className="inline-flex items-center rounded-lg bg-primary/15 px-2.5 py-1 font-mono text-xs font-semibold text-primary">
                    {step.num}
                  </span>
                  <h3 className="type-card-title mt-4 text-foreground">
                    {step.title}
                  </h3>
                  <p className="type-body mt-2 text-muted-foreground">
                    {step.body}
                  </p>
                </div>

                <Link
                  href={step.href}
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                >
                  {step.cta}
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FeatureDeepDives() {
  return (
    <section className="border-b border-border/70 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl space-y-24 px-4 sm:px-6 lg:px-8">
        {/* Deep Dive 1: Governance */}
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-border/70 bg-card/40 p-6 sm:p-10 lg:p-12">
            <div
              aria-hidden="true"
              className="orbrin-dot-pattern absolute inset-0 opacity-25 [mask-image:linear-gradient(to_bottom,black,transparent)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -left-20 size-72 rounded-full bg-[radial-gradient(circle,rgba(192,133,82,0.26),transparent_68%)]"
            />

            <div className="relative grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div>
                <div className="inline-flex size-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <UserPlus className="size-5" />
                </div>
                <h2 className="type-display mt-4 text-foreground">
                  Built-in governance for{" "}
                  <span className="italic text-primary">every role.</span>
                </h2>
                <p className="type-body-lg mt-4 text-muted-foreground">
                  Keep organization settings, member statuses, and billing
                  separate from day-to-day sprint execution. Invite members via
                  link and sign in with email or Google OAuth.
                </p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-border/60 bg-background/55 p-4 backdrop-blur-sm">
                    <p className="type-label font-semibold text-foreground">
                      Role-based routing
                    </p>
                    <p className="type-meta mt-1 text-muted-foreground">
                      Dedicated routes for Admin, Manager, and Member.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-border/60 bg-background/55 p-4 backdrop-blur-sm">
                    <p className="type-label font-semibold text-foreground">
                      Date-range reports
                    </p>
                    <p className="type-meta mt-1 text-muted-foreground">
                      Filter organization stats by 7d, 30d, Month, or custom
                      dates.
                    </p>
                  </div>
                </div>
              </div>

              <div className="glass-elevated relative rounded-3xl p-6 sm:p-8">
                <div className="flex items-center justify-between border-b border-border/60 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex size-9 items-center justify-center rounded-xl bg-primary text-xs font-bold text-primary-foreground">
                      ORG
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        Organization Members
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Role & status management
                      </p>
                    </div>
                  </div>
                  <Badge variant="outline" className="rounded-full">
                    RBAC
                  </Badge>
                </div>
                <div className="mt-4 space-y-2.5">
                  {[
                    {
                      name: "Organization Owner",
                      role: "ADMIN",
                      status: "Active",
                      initials: "OO",
                    },
                    {
                      name: "Delivery Lead",
                      role: "MANAGER",
                      status: "Active",
                      initials: "DL",
                    },
                    {
                      name: "Product Contributor",
                      role: "MEMBER",
                      status: "Active",
                      initials: "PC",
                    },
                  ].map((member) => (
                    <div
                      key={member.role}
                      className="flex items-center justify-between rounded-2xl border border-border/60 bg-background/70 px-4 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex size-8 items-center justify-center rounded-full bg-primary/15 font-mono text-[10px] font-semibold text-primary">
                          {member.initials}
                        </span>
                        <div>
                          <p className="text-xs font-semibold text-foreground">
                            {member.name}
                          </p>
                          <p className="font-mono text-[10px] text-muted-foreground">
                            {member.role}
                          </p>
                        </div>
                      </div>
                      <Badge
                        variant="success"
                        className="rounded-full text-[10px]"
                      >
                        {member.status}
                      </Badge>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between rounded-2xl border border-dashed border-border/70 px-4 py-2.5 text-[11px] text-muted-foreground">
                  <span>Invite link active</span>
                  <span className="font-mono text-primary">orbrin / join</span>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Deep Dive 2: Large craft photograph + layered task thread interface */}
        <ScrollReveal>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="relative lg:col-span-7">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-border/70 shadow-[0_32px_70px_-32px_rgba(75,46,43,0.55)] sm:aspect-[5/4] lg:aspect-[6/5]">
                <Image
                  src="/images/craft-workspace.jpg"
                  alt="Warm luxury desk with caramel leather folio and copper pen on ivory linen"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover object-center transition-transform duration-[1400ms] ease-out hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#1A0F0E]/72 via-[#1A0F0E]/5 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-br from-[#C08552]/20 via-transparent to-transparent"
                />

                <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full border border-[#FFF8F0]/25 bg-[#1A0F0E]/40 px-3 py-1.5 text-[11px] font-medium text-[#FFF8F0] backdrop-blur-md">
                  <Sparkles className="size-3.5 text-[#E7B98D]" />
                  Crafted for focus
                </div>
              </div>

              <div className="glass-strong animate-orbrin-float relative z-10 mx-3 -mt-24 space-y-3 rounded-2xl p-5 sm:mx-6 lg:absolute lg:bottom-6 lg:left-6 lg:mx-0 lg:mt-0 lg:w-[330px]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FolderKanban className="size-4 text-primary" />
                    <span className="text-xs font-semibold text-foreground">
                      Project · Sprint · Task
                    </span>
                  </div>
                  <Badge variant="solid" className="rounded-full text-[10px]">
                    In Review
                  </Badge>
                </div>

                <p className="text-sm font-semibold text-foreground">
                  Finalize sprint deliverables & documentation
                </p>

                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full border border-border/60 bg-background/80 px-2.5 py-0.5 text-[11px] text-foreground">
                    <GitBranch className="size-3 text-primary" /> Active Sprint
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-border/60 bg-background/80 px-2.5 py-0.5 text-[11px] text-foreground">
                    <FileText className="size-3 text-primary" /> Attached PDF
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-border/60 bg-background/80 px-2.5 py-0.5 text-[11px] text-foreground">
                    <MessageSquare className="size-3 text-primary" /> Comment
                    thread
                  </span>
                </div>

                <div className="flex items-center justify-between border-t border-border/50 pt-3">
                  <div className="flex -space-x-1.5">
                    {["AL", "MK", "RS"].map((initials) => (
                      <span
                        key={initials}
                        className="flex size-6 items-center justify-center rounded-full border border-background bg-primary font-mono text-[9px] font-semibold text-primary-foreground"
                      >
                        {initials}
                      </span>
                    ))}
                  </div>
                  <span className="text-[11px] text-muted-foreground">
                    2 comments · PDF attached
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 lg:pl-4">
              <div className="inline-flex size-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
                <Target className="size-5" />
              </div>
              <h2 className="type-display mt-4 text-foreground">
                Projects, sprints, and{" "}
                <span className="italic text-primary">task threads</span> in
                sync.
              </h2>
              <p className="type-body-lg mt-4 text-muted-foreground">
                Upload supporting project documents, assign teams, break work
                into time-boxed sprints, and keep every task discussion directly
                on the task card.
              </p>

              <ul className="mt-6 space-y-3">
                {[
                  "Time-boxed sprints from Planning to Completed",
                  "Project documents attached where work happens",
                  "Inline task threads with ownership and priority",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-foreground"
                  >
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Button variant="outline" className="mt-6" asChild>
                <Link href="/features">
                  Explore all capabilities
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

export function ClosingCtaSection({
  isAuthenticated,
}: {
  isAuthenticated: boolean;
}) {
  return (
    <section className="relative isolate overflow-hidden border-b border-border/70">
      <div
        aria-hidden="true"
        className="orbrin-closing-photo pointer-events-none absolute inset-0 -z-20"
        style={{
          backgroundImage: "url('/images/warm-studio-dusk.jpg')",
        }}
      />
      <div
        aria-hidden="true"
        className="orbrin-closing-scrim pointer-events-none absolute inset-0 -z-10"
      />
      <div
        aria-hidden="true"
        className="orbrin-blueprint-grid pointer-events-none absolute inset-0 -z-10 opacity-15 mix-blend-screen"
      />

      <div className="relative mx-auto flex min-h-[560px] max-w-7xl items-center px-4 py-20 sm:px-6 lg:min-h-[640px] lg:px-8 lg:py-28">
        <ScrollReveal direction="scale" className="w-full">
          <div className="max-w-2xl text-[#FFF8F0]">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FFF8F0]/20 bg-[#1A0F0E]/40 px-3.5 py-1.5 backdrop-blur-md">
              <Layers className="size-3.5 text-[#E0A36C]" />
              <span className="type-eyebrow text-[#E7B98D]">
                Product philosophy
              </span>
            </div>

            <h2 className="font-display mt-5 text-4xl leading-[1.08] tracking-[-0.02em] text-[#FFF8F0] sm:text-5xl lg:text-6xl">
              Software delivery should feel{" "}
              <span className="italic text-[#E7B98D]">
                calm, deliberate, and humane.
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-base leading-7 text-[#FFF8F0]/80 sm:text-lg">
              Orbrin strips away noisy badges, cluttered menus, and rigid
              ceremony—giving every team a clear, tactile workspace built around
              real ownership.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" asChild>
                <Link href={isAuthenticated ? "/dashboard" : "/register-owner"}>
                  {isAuthenticated
                    ? "Open Dashboard"
                    : "Create your workspace"}
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-[#FFF8F0]/30 bg-[#FFF8F0]/10 text-[#FFF8F0] hover:bg-[#FFF8F0]/20 hover:text-[#FFF8F0]"
                asChild
              >
                <Link href="/about">Read our story</Link>
              </Button>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#FFF8F0]/70">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="size-3.5 text-[#E0A36C]" />
                Role-scoped from day one
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="size-3.5 text-[#E0A36C]" />
                Live demo accounts at login
              </span>
            </div>
          </div>
        </ScrollReveal>
      </div>

      <div className="absolute right-6 bottom-6 hidden items-center gap-2 rounded-full border border-[#FFF8F0]/20 bg-[#1A0F0E]/50 px-3.5 py-2 text-[11px] font-medium text-[#FFF8F0] backdrop-blur-md lg:inline-flex">
        <span className="size-1.5 rounded-full bg-[#E0A36C]" />
        Warm studio · Dusk
      </div>
    </section>
  );
}

export function PricingPreviewSection({
  isAuthenticated,
}: {
  isAuthenticated: boolean;
}) {
  return (
    <section className="border-b border-border/70 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="scale">
          <div className="relative isolate overflow-hidden rounded-[2rem] border border-[#C08552]/25 bg-[#231311] px-6 py-12 text-[#FFF8F0] shadow-[0_40px_80px_-40px_rgba(26,15,14,0.8)] sm:px-10 lg:px-14 lg:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_55%_70%_at_85%_10%,rgba(192,133,82,0.3),transparent_68%),radial-gradient(ellipse_45%_55%_at_8%_92%,rgba(140,90,60,0.38),transparent_70%)]"
            />
            <div
              aria-hidden="true"
              className="orbrin-blueprint-grid pointer-events-none absolute inset-0 -z-10 opacity-25 [mask-image:linear-gradient(to_bottom_right,black,transparent_75%)]"
            />

            <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr]">
              <div>
                <p className="type-eyebrow text-[#E0A36C]">Simple pricing</p>
                <h2 className="font-display mt-3 text-4xl leading-[1.08] tracking-[-0.02em] text-[#FFF8F0] sm:text-5xl">
                  One transparent plan for{" "}
                  <span className="italic text-[#E7B98D]">
                    your whole team.
                  </span>
                </h2>
                <p className="mt-4 max-w-xl text-base leading-7 text-[#FFF8F0]/72">
                  No per-seat surprises or locked-away roles. Get full access to
                  organizations, teams, projects, sprints, tasks, and
                  reporting.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Button asChild>
                    <Link
                      href={isAuthenticated ? "/dashboard" : "/register-owner"}
                    >
                      {isAuthenticated
                        ? "Open Dashboard"
                        : "Get started with Pro"}
                      <ArrowRight className="size-4" />
                    </Link>
                  </Button>
                  <Button
                    variant="outline"
                    className="border-[#FFF8F0]/25 bg-[#FFF8F0]/5 text-[#FFF8F0] hover:bg-[#FFF8F0]/15 hover:text-[#FFF8F0]"
                    asChild
                  >
                    <Link href="/pricing">View pricing details</Link>
                  </Button>
                </div>
              </div>

              <div className="rounded-[1.75rem] border border-[#FFF8F0]/15 bg-[#FFF8F0]/10 p-7 shadow-2xl backdrop-blur-xl sm:p-8">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-base font-semibold text-[#FFF8F0]">
                      Pro Workspace
                    </p>
                    <p className="mt-0.5 text-xs text-[#FFF8F0]/60">
                      Billed monthly · Cancel anytime
                    </p>
                  </div>
                  <Badge
                    variant="outline"
                    className="gap-1 rounded-full border-[#FFF8F0]/20 bg-[#FFF8F0]/10 text-[#FFF8F0]"
                  >
                    <Sparkles className="size-3" /> All-in-one
                  </Badge>
                </div>

                <div className="mt-5 flex items-baseline gap-1 border-b border-[#FFF8F0]/15 pb-5">
                  <span className="type-numeric text-4xl text-[#FFF8F0]">
                    $20
                  </span>
                  <span className="text-xs text-[#FFF8F0]/60">/ month</span>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {[
                    "Unlimited team members",
                    "Advanced sprint analytics & timelines",
                    "Real-time organization synchronization",
                    "Role-based permission controls",
                    "Priority 24/7 feature support",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-[#FFF8F0]/90"
                    >
                      <Check className="size-4 shrink-0 text-[#E0A36C]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
