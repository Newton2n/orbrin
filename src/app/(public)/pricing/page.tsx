import { Check, Sparkles } from "lucide-react";
import Link from "next/link";
import { getCurrentUser } from "@/actions/auth.action";
import { PublicLayout } from "@/components/public-layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function PricingPage() {
  const result = await getCurrentUser();
  const user = result.success ? result.data : null;
  const isAuthenticated = Boolean(user);

  return (
    <PublicLayout user={user}>
      <main className="orbrin-blueprint-grid mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-2xl text-center animate-orbrin-enter">
          <p className="type-eyebrow text-primary">
            Orbrin Pricing
          </p>
          <h1 className="type-hero mt-3 text-foreground">
            One plan. <span className="italic text-primary">Everything</span> you need.
          </h1>
          <p className="type-body-lg mt-3 text-muted-foreground">
            No complicated tiers or hidden limits. Full access to our complete
            workspace toolkit.
          </p>
        </div>

        <div className="mx-auto mt-14 max-w-md animate-orbrin-enter-1">
          <Card variant="elevated" className="relative overflow-visible border-primary/35">
            <div className="absolute -top-3.5 left-1/2 z-20 -translate-x-1/2">
              <Badge variant="solid" className="gap-1.5 px-3 py-1 shadow-xs">
                <Sparkles className="size-3" /> Pro Workspace
              </Badge>
            </div>

            <CardHeader className="pt-8 text-center">
              <CardTitle className="type-subsection">Pro Plan</CardTitle>
              <p className="type-body mt-1 text-muted-foreground">
                The complete operating system for modern high-performing teams.
              </p>
            </CardHeader>

            <CardContent className="pb-8">
              <div className="pt-2 text-center">
                <div className="flex items-baseline justify-center gap-1">
                  <span className="type-numeric text-4xl text-foreground">
                    $20
                  </span>
                  <span className="type-meta font-medium text-muted-foreground">
                    / month
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  Billed monthly. Cancel anytime.
                </p>
              </div>

              <ul className="mt-6 flex flex-col gap-3">
                {[
                  "Unlimited team members",
                  "Advanced sprint analytics & timelines",
                  "Real-time organization synchronization",
                  "Role-based permission controls",
                  "Priority 24/7 feature support",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm text-foreground"
                  >
                    <div className="grid size-5 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
                      <Check className="size-3" />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Button size="lg" className="mt-8 w-full" asChild>
                <Link href={isAuthenticated ? "/dashboard" : "/register-owner"}>
                  {isAuthenticated ? "Go to Dashboard" : "Get started with Pro"}
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </PublicLayout>
  );
}
