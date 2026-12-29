"use client";

import { CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { SectionIntro } from "@/components/public-site";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <main className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
      <SectionIntro
        eyebrow="Contact"
        title="Let’s talk about your workspace."
        body="Have a question about Orbrin or want to understand how it could fit your team? Send a note and we’ll be ready for the next step."
      />
      <Card>
        <CardHeader>
          <CardTitle>
            {submitted ? "Message ready" : "Send a message"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {submitted ? (
            <div className="flex items-start gap-3 rounded-xl border border-success/30 bg-success/10 p-5 text-sm leading-6 text-foreground">
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success" />
              <div>
                <p className="font-medium">Thanks for reaching out.</p>
                <p className="mt-1 text-muted-foreground">
                  This form is ready for the contact API connection.
                </p>
              </div>
            </div>
          ) : (
            <form
              className="flex flex-col gap-5"
              onSubmit={(event) => {
                event.preventDefault();
                setSubmitted(true);
              }}
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" placeholder="Jane Doe" required />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="jane@company.com"
                    required
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="subject">Subject</Label>
                <Input
                  id="subject"
                  placeholder="How can we help?"
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  className="min-h-32"
                  placeholder="Tell us about your team and goals..."
                  required
                />
              </div>
              <Button type="submit" size="lg" className="w-full sm:w-auto">
                Send message
              </Button>
            </form>
          )}
        </CardContent>
      </Card>
    </main>
  );
}
