"use client";

import * as React from "react";
import { Popover as BUIPopover } from "@base-ui/react";
import { cn } from "@/lib/utils";

type BaseUIProps = {
  className?: string;
} & Record<string, unknown>;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const PopoverRoot = BUIPopover as any;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const PopoverTriggerPrimitive = (BUIPopover as any).Trigger;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const PopoverContentPrimitive = (BUIPopover as any).Content;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const PopoverAnchorPrimitive = (BUIPopover as any).Anchor;

export function PopoverComponent({ className, ...props }: BaseUIProps) {
  return <PopoverRoot className={cn(className)} {...props} />;
}

export function PopoverTrigger({ className, ...props }: BaseUIProps) {
  return <PopoverTriggerPrimitive className={cn(className)} {...props} />;
}

export function PopoverContent({ className, ...props }: BaseUIProps) {
  return (
    <PopoverContentPrimitive
      className={cn(
        "z-50 min-w-[8rem] overflow-hidden rounded-card border border-border-subtle bg-surface-raised p-4 shadow-medium data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
        className
      )}
      {...props}
    />
  );
}

export function PopoverAnchor({ className, ...props }: BaseUIProps) {
  return <PopoverAnchorPrimitive className={cn(className)} {...props} />;
}
