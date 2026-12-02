"use client";

import * as React from "react";
import { Select as BUISelect } from "@base-ui/react";
import { cn } from "@/lib/utils";

type BaseUIProps = {
  className?: string;
} & Record<string, unknown>;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const SelectRoot = BUISelect as any;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const SelectTriggerPrimitive = (BUISelect as any).Trigger;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const SelectContentPrimitive = (BUISelect as any).Content;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const SelectItemPrimitive = (BUISelect as any).Item;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const SelectGroupPrimitive = (BUISelect as any).Group;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const SelectSeparatorPrimitive = (BUISelect as any).Separator;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const SelectScrollDownArrowPrimitive = (BUISelect as any).ScrollDownArrow;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const SelectScrollUpArrowPrimitive = (BUISelect as any).ScrollUpArrow;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const SelectValuePrimitive = (BUISelect as any).Value;

export type SelectProps = BaseUIProps & {
  children?: React.ReactNode;
};

export function SelectComponent({ className, children, ...props }: SelectProps) {
  return (
    <SelectRoot className={cn("flex items-center w-full", className)} {...props}>
      <SelectValuePrimitive className="flex-1" />
      {children}
    </SelectRoot>
  );
}

export function SelectTrigger({
  className,
  children,
  ...props
}: BaseUIProps & { children?: React.ReactNode }) {
  return (
    <SelectTriggerPrimitive
      className={cn(
        "inline-flex h-10 w-full items-center justify-between rounded-control border border-input bg-surface px-3 py-2 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    >
      {children}
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-text-muted opacity-50 shrink-0"
      >
        <polyline points="6 9 12 15 18 9" />
      </svg>
    </SelectTriggerPrimitive>
  );
}

export function SelectContent({
  className,
  children,
  ...props
}: BaseUIProps & { children?: React.ReactNode }) {
  return (
    <SelectContentPrimitive
      className={cn(
        "relative z-50 max-h-72 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-card border border-border-subtle bg-surface-raised text-text shadow-medium state-open:animate-in state-open:fade-in-0 state-open:slide-in-from-top-2",
        className
      )}
      {...props}
    >
      {children}
    </SelectContentPrimitive>
  );
}

export function SelectItem({
  className,
  children,
  ...props
}: BaseUIProps & { children?: React.ReactNode }) {
  return (
    <SelectItemPrimitive
      className={cn(
        "relative flex w-full cursor-pointer select-none items-center rounded-card px-3 py-1.5 text-sm outline-none focus:bg-surface-sunken focus:text-text data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        className
      )}
      {...props}
    >
      {children}
    </SelectItemPrimitive>
  );
}

export function SelectGroup({
  className,
  children,
  ...props
}: BaseUIProps & { children?: React.ReactNode }) {
  return (
    <SelectGroupPrimitive
      className={cn("px-2 py-1", className)}
      {...props}
    >
      {children}
    </SelectGroupPrimitive>
  );
}

export function SelectSeparator({ className, ...props }: BaseUIProps) {
  return (
    <SelectSeparatorPrimitive
      className={cn("-mx-1 h-px bg-border-subtle", className)}
      {...props}
    />
  );
}

export function SelectScrollDownButton({
  className,
  children,
  ...props
}: BaseUIProps & { children?: React.ReactNode }) {
  return (
    <SelectScrollDownArrowPrimitive
      className={cn(
        "flex cursor-pointer items-center justify-center px-1 py-1 text-text-muted",
        className
      )}
      {...props}
    >
      {children}
    </SelectScrollDownArrowPrimitive>
  );
}

export function SelectScrollUpButton({
  className,
  children,
  ...props
}: BaseUIProps & { children?: React.ReactNode }) {
  return (
    <SelectScrollUpArrowPrimitive
      className={cn(
        "flex cursor-pointer items-center justify-center px-1 py-1 text-text-muted",
        className
      )}
      {...props}
    >
      {children}
    </SelectScrollUpArrowPrimitive>
  );
}

export function SelectValue({ className, ...props }: BaseUIProps) {
  return (
    <SelectValuePrimitive className={cn("flex-1", className)} {...props} />
  );
}
