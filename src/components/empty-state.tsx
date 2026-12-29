import Link from "next/link";
import type { ReactNode } from "react";
import { OrbrinEmptyIllustration } from "@/components/brand/orbrin-illustrations";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function EmptyState({
  title = "Nothing here yet",
  description,
  icon,
  actionLabel,
  href,
  onAction,
}: {
  title?: string;
  description?: string;
  icon?: ReactNode;
  actionLabel?: string;
  href?: string;
  onAction?: () => void;
}) {
  return (
    <Card className="border-dashed bg-card/70">
      <CardContent className="flex flex-col items-center justify-center gap-3 py-12 text-center animate-orbrin-enter">
        {icon ? (
          <div className="flex size-12 items-center justify-center rounded-xl border border-border bg-background text-primary shadow-2xs">
            {icon}
          </div>
        ) : (
          <OrbrinEmptyIllustration />
        )}
        <div className="space-y-1">
          <p className="font-heading text-base font-semibold text-foreground">
            {title}
          </p>
          {description && (
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              {description}
            </p>
          )}
        </div>
        {actionLabel && href ? (
          <Button size="sm" asChild className="mt-1">
            <Link href={href}>{actionLabel}</Link>
          </Button>
        ) : actionLabel && onAction ? (
          <Button size="sm" onClick={onAction} className="mt-1">
            {actionLabel}
          </Button>
        ) : null}
      </CardContent>
    </Card>
  );
}
