import { ArrowRight, MessageSquare } from "lucide-react";
import Link from "next/link";
import { getCurrentUser } from "../actions/auth.action";
import { FaqAccordion } from "../components/home/faq-accordion";
import {
  ArchitectureStrip,
  ClosingCtaSection,
  FeatureDeepDives,
  HowItWorksTimeline,
  PricingPreviewSection,
  ProblemSolutionSection,
} from "../components/home/home-sections";
import { HeroSection } from "../components/home/hero-section";
import { InteractiveWorkspaceShowcase } from "../components/home/interactive-workspace-showcase";
import { ScrollReveal } from "../components/home/scroll-reveal";
import { PublicLayout } from "../components/public-layout";
import { SectionIntro } from "../components/public-site";

export default async function Home() {
  const result = await getCurrentUser();
  const user = result.success ? result.data : null;
  const isAuthenticated = Boolean(user);

  return (
    <PublicLayout user={user}>
      <main className="overflow-hidden">
        {/* 1. Editorial Hero with studio photography, orbital art & product stage */}
        <HeroSection isAuthenticated={isAuthenticated} />

        {/* 2. Architectural Trust & Product Structure Strip */}
        <ArchitectureStrip />

        {/* 3. Problem & Solution Contrast + Studio Collaboration Photo + SVG Hierarchy */}
        <ProblemSolutionSection />

        {/* 4. Interactive Role-Scoped Product Experience Showcase */}
        <section className="orbrin-section-stage relative overflow-hidden border-b border-border/70 py-20 lg:py-24">
          <div
            aria-hidden="true"
            className="orbrin-dot-pattern pointer-events-none absolute inset-x-0 top-0 h-72 opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent)]"
          />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ScrollReveal>
              <SectionIntro
                eyebrow="Product experience"
                title="One system. Three tailored workspaces."
                body="Switch between Admin, Manager, and Member views to see how Orbrin adapts navigation, metrics, and task pipelines to each responsibility."
              />
            </ScrollReveal>
            <ScrollReveal delay={100} className="mt-10">
              <InteractiveWorkspaceShowcase />
            </ScrollReveal>
          </div>
        </section>

        {/* 5. How Orbrin Works Timeline + Animated Sprint Wave */}
        <HowItWorksTimeline />

        {/* 6. Feature Deep Dives + Governance Panel + Craft Photography */}
        <FeatureDeepDives />

        {/* 7. Pricing Preview on Deep Brand Panel */}
        <PricingPreviewSection isAuthenticated={isAuthenticated} />

        {/* 8. FAQ Accordion */}
        <section className="orbrin-section-warm relative overflow-hidden border-b border-border/70 py-20 lg:py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -bottom-24 size-80 rounded-full bg-[radial-gradient(circle,rgba(192,133,82,0.18),transparent_68%)]"
          />
          <div className="relative mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
            <ScrollReveal>
              <div>
                <SectionIntro
                  eyebrow="FAQ"
                  title="Common questions, clear answers."
                  body="Everything you need to know about how Orbrin structures organizations, roles, sprints, and billing."
                />
                <div className="glass-surface mt-8 hidden max-w-sm rounded-2xl p-5 lg:block">
                  <div className="flex items-center gap-2 text-primary">
                    <MessageSquare className="size-4" />
                    <span className="type-eyebrow">Talk to the team</span>
                  </div>
                  <p className="type-body mt-2 text-muted-foreground">
                    Still weighing how Orbrin fits your organization? We usually
                    reply within one business day.
                  </p>
                  <Link
                    href="/contact"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                  >
                    Ask a question
                    <ArrowRight className="size-3.5" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={80}>
              <FaqAccordion />
            </ScrollReveal>
          </div>
        </section>

        {/* 9. Closing Photographic CTA Band on warm-studio-dusk */}
        <ClosingCtaSection isAuthenticated={isAuthenticated} />
      </main>
    </PublicLayout>
  );
}
