import {
  ArrowRight,
  CheckCircle,
  Kanban,
  MessageSquare,
  Users,
} from "lucide-react";
import Link from "next/link";
import { getCurrentUser } from "../../../actions/auth.action";
import { PublicLayout } from "../../../components/public-layout";
import {
  FeatureGrid,
  SectionIntro,
  WorkflowSteps,
} from "../../../components/public-site";
import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/button";
import { Card, CardContent } from "../../../components/ui/card";

export default async function FeaturesPage() {
  const result = await getCurrentUser();
  const user = result.success ? result.data : null;
  const isAuthenticated = Boolean(user);

  return (
    <PublicLayout user={user}>
      <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-3xl text-center animate-orbrin-enter">
          <Badge variant="secondary" className="px-3.5 py-1 text-primary">
            The Complete Workspace System
          </Badge>
          <h1 className="type-hero mt-5 text-foreground">
            Everything your team needs to{" "}
            <span className="italic text-primary">keep work moving.</span>
          </h1>
          <p className="type-body-lg mt-4 text-muted-foreground">
            Orbrin connects team organization, dynamic project lifecycles, and
            agile execution without adding heavy process.
          </p>
        </div>

        <div className="mt-20">
          <SectionIntro
            eyebrow="Architectural Capabilities"
            title="Engineered for high clarity and execution speed."
            body="Explore the foundational modules built directly into your Orbrin workspace."
          />
          <div className="mt-10">
            <FeatureGrid />
          </div>
        </div>

        <div className="mt-24 space-y-20">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <div className="inline-flex size-10 items-center justify-center rounded-lg bg-primary/15 text-primary">
                <Users className="size-5" />
              </div>
              <h2 className="type-section mt-5 text-foreground">
                Create teams and orchestrate projects effortlessly.
              </h2>
              <p className="mt-4 text-sm leading-6 text-muted-foreground sm:text-base">
                Group members into specialized squads, assign multi-layered
                projects directly to teams, and maintain crystal-clear
                boundaries of ownership across your entire organization.
              </p>
              <ul className="mt-6 flex flex-col gap-3 text-sm text-foreground">
                <li className="flex items-center gap-3">
                  <CheckCircle className="size-4 shrink-0 text-success" />
                  <span>Granular team permission and role assignments</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="size-4 shrink-0 text-success" />
                  <span>One-click assignment of complex projects to teams</span>
                </li>
              </ul>
            </div>

            <Card className="bg-secondary/50">
              <CardContent className="pt-1">
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <div className="flex items-center gap-3">
                    <div className="grid size-9 place-items-center rounded-lg bg-primary text-xs font-semibold text-primary-foreground">
                      EN
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        Engineering Squad
                      </p>
                      <p className="text-xs text-muted-foreground">
                        4 active projects assigned
                      </p>
                    </div>
                  </div>
                  <Badge variant="success">Active</Badge>
                </div>
                <div className="mt-4 space-y-3">
                  <div className="rounded-lg border border-border bg-card p-3">
                    <p className="text-xs font-semibold text-foreground">
                      Core Architecture Migration
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Assigned to Lead Platform Team • Due Q3
                    </p>
                  </div>
                  <div className="rounded-lg border border-border bg-card p-3">
                    <p className="text-xs font-semibold text-foreground">
                      Design System Tokens
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Assigned to UI/UX Product Guild • In progress
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <Card className="order-2 bg-secondary/50 lg:order-1">
              <CardContent className="space-y-4 pt-1">
                <div className="flex items-center justify-between">
                  <Badge variant="secondary">TASK-849</Badge>
                  <Badge variant="default">In Review</Badge>
                </div>
                <h4 className="text-sm font-semibold text-foreground">
                  Implement secure OAuth token rotation
                </h4>
                <div className="flex items-center gap-2 border-t border-border pt-3 text-xs text-muted-foreground">
                  <MessageSquare className="size-3.5" />
                  <span>3 comments on task thread</span>
                </div>
                <div className="rounded-lg border border-border bg-card p-3 text-xs text-muted-foreground">
                  &quot;Updated the refresh token logic. Ready for final
                  security review.&quot;
                </div>
              </CardContent>
            </Card>

            <div className="order-1 lg:order-2">
              <div className="inline-flex size-10 items-center justify-center rounded-lg bg-primary/15 text-primary">
                <CheckCircle className="size-5" />
              </div>
              <h2 className="type-section mt-5 text-foreground">
                Precision task assignments and contextual collaboration.
              </h2>
              <p className="mt-4 text-sm leading-6 text-muted-foreground sm:text-base">
                Break projects into manageable tasks, delegate ownership
                instantly to team members, and keep all relevant engineering or
                design comments right inside the task stream.
              </p>
              <ul className="mt-6 flex flex-col gap-3 text-sm text-foreground">
                <li className="flex items-center gap-3">
                  <CheckCircle className="size-4 shrink-0 text-success" />
                  <span>Direct member assignment with priority levels</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="size-4 shrink-0 text-success" />
                  <span>
                    Rich inline discussions and contextual thread comments
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <div className="inline-flex size-10 items-center justify-center rounded-lg bg-primary/15 text-primary">
                <Kanban className="size-5" />
              </div>
              <h2 className="type-section mt-5 text-foreground">
                Sprints and Kanban boards built for continuous momentum.
              </h2>
              <p className="mt-4 text-sm leading-6 text-muted-foreground sm:text-base">
                Create structured sprints for your projects, track progress
                visually across task statuses, and never lose sight of a
                delivery milestone.
              </p>
              <ul className="mt-6 flex flex-col gap-3 text-sm text-foreground">
                <li className="flex items-center gap-3">
                  <CheckCircle className="size-4 shrink-0 text-success" />
                  <span>
                    Time-boxed sprint creation tied directly to project goals
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="size-4 shrink-0 text-success" />
                  <span>Interactive Kanban board status tracking</span>
                </li>
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-3 rounded-xl border border-border bg-secondary/50 p-5">
              <div className="rounded-lg border border-border bg-card p-3.5">
                <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                  To Do
                </p>
                <div className="mt-3 space-y-2">
                  <div className="rounded-md border border-border bg-background p-2.5 text-xs">
                    <p className="font-medium text-foreground">
                      API rate limiting
                    </p>
                    <span className="text-[11px] text-muted-foreground">
                      High Priority
                    </span>
                  </div>
                </div>
              </div>
              <div className="rounded-lg border border-border bg-card p-3.5">
                <p className="text-xs font-semibold tracking-wider text-success uppercase">
                  Completed
                </p>
                <div className="mt-3 space-y-2">
                  <div className="rounded-md border border-success/25 bg-success/5 p-2.5 text-xs">
                    <p className="font-medium text-foreground">
                      Database indexing
                    </p>
                    <span className="text-[11px] text-success">Done</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-24">
          <SectionIntro
            eyebrow="Operating Rhythm"
            title="A clear path through the work."
            body="Keep your operating rhythm visible from planning through delivery."
          />
          <div className="mt-10">
            <WorkflowSteps />
          </div>
        </div>

        <div className="glass-elevated mt-24 rounded-2xl px-8 py-14 text-center">
          <h2 className="type-display text-foreground">
            Ready to bring absolute clarity to your team?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-muted-foreground sm:text-base">
            Set up your organization, invite team members, and launch your first
            sprint in under two minutes.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button size="lg" asChild>
              <Link href={isAuthenticated ? "/dashboard" : "/register-owner"}>
                {isAuthenticated ? "Go to Dashboard" : "Get started now"}
                <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </main>
    </PublicLayout>
  );
}
