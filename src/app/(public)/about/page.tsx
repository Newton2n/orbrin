import { PublicLayout } from "@/components/public-layout";
import { SectionIntro } from "@/components/public-site";
import { Card, CardContent } from "@/components/ui/card";

export default function AboutPage() {
  return (
    <PublicLayout>
      <main className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 animate-orbrin-enter">
        <SectionIntro
          as="h1"
          eyebrow="About Orbrin"
          title="A more thoughtful way to operate."
          body="Orbrin is a product-focused workspace for organizations that care about clarity, ownership, and steady progress."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {[
            {
              n: "01",
              title: "Clarity",
              body: "Make the shape of the work understandable at a glance.",
            },
            {
              n: "02",
              title: "Context",
              body: "Keep decisions, people, and delivery connected.",
            },
            {
              n: "03",
              title: "Momentum",
              body: "Create a rhythm teams can sustain.",
            },
          ].map((item) => (
            <Card key={item.title}>
              <CardContent className="pt-1">
                <span className="font-mono text-xs font-semibold text-primary">
                  {item.n}
                </span>
                <h2 className="type-subsection mt-3 text-foreground">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {item.body}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </PublicLayout>
  );
}
