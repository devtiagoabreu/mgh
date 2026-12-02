"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export type BadgeProps = React.HTMLAttributes<HTMLDivElement> & {
  variant?: "default" | "secondary" | "destructive" | "outline";
};

export const badgeVariants = (
  props: { variant?: BadgeProps["variant"]; className?: string },
) => {
  const base =
    "inline-flex items-center rounded-full border px-2.5 py-0.5 text-font-caption font-weight-medium transition-colors";
  const variants = {
    default: "border-border-subtle bg-background text-text-muted",
    secondary: "border-border-subtle bg-surface-sunken text-text-muted",
    destructive: "border-danger-border bg-danger-bg text-danger-fg",
    outline: "border-border-subtle bg-transparent text-text",
  };
  return cn(base, variants[props.variant ?? "default"], props.className);
};

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div
      className={badgeVariants({ variant, className })}
      {...props}
    />
  );
}
