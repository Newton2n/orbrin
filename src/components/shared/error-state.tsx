"use client";

import { AlertTriangle } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getReadableErrorMessage } from "@/lib/client/error-message";

export function ErrorState({
  title = "Something went wrong",
  description,
  error,
  onRetry,
  retryLabel = "Try again",
  action,
  compact = false,
  className = "",
}: {
  title?: string;
  description?: string;
  error?: unknown;
  onRetry?: () => void;
  retryLabel?: string;
  action?: ReactNode;
  compact?: boolean;
  className?: string;
}) {
  const message =
    description ??
    getReadableErrorMessage(
      error,
      "We couldn’t load this information. Please try again.",
    );

  const content = (
    <div
      className={`flex flex-col items-center justify-center gap-3 text-center ${compact ? "p-5" : "min-h-40 p-8"} ${className}`}
      role="alert"
    >
      <div className="flex size-10 items-center justify-center rounded-xl bg-destructive/10 text-destructive">
        <AlertTriangle className="size-5" aria-hidden="true" />
      </div>
      <div className="space-y-1">
        <h3 className="font-heading text-sm font-semibold text-foreground">
          {title}
        </h3>
        <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
          {message}
        </p>
      </div>
      {(onRetry || action) && (
        <div className="mt-1 flex flex-wrap justify-center gap-2">
          {onRetry && (
            <Button variant="outline" size="sm" onClick={onRetry}>
              {retryLabel}
            </Button>
          )}
          {action}
        </div>
      )}
    </div>
  );

  return compact ? (
    content
  ) : (
    <Card className="border-destructive/25 bg-destructive/5">
      <CardContent className="p-0">{content}</CardContent>
    </Card>
  );
}
