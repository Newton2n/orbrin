"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { cn } from "cn";

const FAQ_ITEMS = [
  {
    q: "What does Orbrin do?",
    a: "Orbrin is a multi-role team delivery workspace that connects your organization structure, teams, projects, time-boxed sprints, and task threads in one place.",
  },
  {
    q: "Who is Orbrin designed for?",
    a: "Orbrin is built for product, engineering, and operations teams that want clear role boundaries—Admins manage organization governance and billing, Managers plan sprints and projects, and Members focus on assigned tasks.",
  },
  {
    q: "How do I get started?",
    a: "Create an organization workspace through Owner Registration in under two minutes, or sign in instantly using one of the built-in Demo Accounts (Admin, Manager, or Member) on the login page.",
  },
  {
    q: "How do team invitations and roles work?",
    a: "Admins invite new members directly from the dashboard using an organization invitation link. Each member receives role-scoped access (Admin, Manager, or Member) tailored to their responsibilities.",
  },
  {
    q: "What is included in Orbrin pricing?",
    a: "Orbrin offers one straightforward Pro Plan at $20/month (billed monthly, cancel anytime) with unlimited team members, sprint analytics, organization synchronization, and role-based permission controls.",
  },
  {
    q: "Does Orbrin support Google sign-in?",
    a: "Yes. You can sign in with email and password or continue with Google OAuth on both the login and member registration flows.",
  },
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-border/70 rounded-3xl border border-border/70 bg-card/70 px-6 backdrop-blur-md">
      {FAQ_ITEMS.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={item.q} className="py-5">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="flex w-full items-center justify-between gap-4 text-left"
            >
              <span className="type-card-title text-foreground">{item.q}</span>
              <ChevronDown
                className={cn(
                  "size-4 shrink-0 text-muted-foreground transition-transform duration-200",
                  isOpen && "rotate-180 text-primary",
                )}
              />
            </button>

            <div
              className={cn(
                "grid transition-[grid-template-rows,opacity] duration-200 ease-out",
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="overflow-hidden">
                <p className="type-body pt-3 pr-8 text-muted-foreground">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
