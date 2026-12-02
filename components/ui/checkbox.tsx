"use client";

import * as React from "react";
import { Checkbox } from "@base-ui/react/checkbox";
import { cn } from "@/lib/utils";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const CheckboxRoot = Checkbox.Root as any;

export type CheckboxProps = Omit<
  React.ComponentPropsWithoutRef<typeof CheckboxRoot>,
  "className"
> & { className?: string };

export function CheckboxComponent({
  className,
  ...props
}: CheckboxProps) {
  return (
    <CheckboxRoot
      className={cn(
        "inline-flex h-5 w-5 shrink-0 rounded-control border border-input bg-surface text-text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
}
