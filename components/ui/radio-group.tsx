"use client";

import * as React from "react";
import { RadioGroup } from "@base-ui/react/radio-group";
import { Radio } from "@base-ui/react/radio";
import { cn } from "@/lib/utils";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const RadioRoot = Radio.Root as any;

export type RadioGroupProps = Omit<
  React.ComponentPropsWithoutRef<typeof RadioGroup>,
  "className"
> & { className?: string };

export function RadioGroupComponent({
  className,
  ...props
}: RadioGroupProps) {
  return (
    <RadioGroup className={cn("flex flex-col gap-2", className)} {...props} />
  );
}

export type RadioGroupItemProps = Omit<
  React.ComponentPropsWithoutRef<typeof RadioRoot>,
  "className"
> & { className?: string };

export function RadioGroupItem({
  className,
  ...props
}: RadioGroupItemProps) {
  return (
    <RadioRoot
      className={cn(
        "inline-flex h-5 w-5 shrink-0 rounded-full border border-input bg-surface text-text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
}
