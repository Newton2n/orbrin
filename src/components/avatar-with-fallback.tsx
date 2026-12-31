"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { cn } from "@/utils/utils";

export function AvatarWithFallback({
  name,
  imageUrl,
  size = "default",
  className,
  fallbackClassName,
}: {
  name?: string | null;
  imageUrl?: string | null;
  size?: "sm" | "default" | "lg";
  className?: string;
  fallbackClassName?: string;
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [imageUrl]);

  const label = name?.trim() || "User";
  const initials =
    label
      .split(/\s+/)
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "U";
  const showImage = Boolean(imageUrl) && !failed;

  return (
    <span
      data-slot="avatar"
      className={cn(
        "relative inline-flex size-8 shrink-0 overflow-hidden rounded-full select-none after:absolute after:inset-0 after:rounded-full after:border after:border-border",
        size === "sm" && "size-6",
        size === "lg" && "size-10",
        className,
      )}
    >
      {showImage ? (
        <Image
          src={imageUrl ?? ""}
          alt={`${label} avatar`}
          fill
          sizes="128px"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="rounded-full object-cover"
        />
      ) : (
        <span
          className={cn(
            "flex size-full items-center justify-center rounded-full bg-muted text-sm text-muted-foreground",
            size === "sm" && "text-xs",
            fallbackClassName,
          )}
        >
          {initials}
        </span>
      )}
    </span>
  );
}
