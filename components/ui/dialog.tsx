"use client";

import * as React from "react";
import { Dialog as BUIDialog } from "@base-ui/react";
import { cn } from "@/lib/utils";

type BaseUIProps = {
  className?: string;
} & Record<string, unknown>;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const DialogRoot = BUIDialog as any;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const DialogTriggerPrimitive = (BUIDialog as any).Trigger;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const DialogContentPrimitive = (BUIDialog as any).Content;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const DialogDescriptionPrimitive = (BUIDialog as any).Description;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const DialogFooterPrimitive = (BUIDialog as any).Footer;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const DialogHeaderPrimitive = (BUIDialog as any).Header;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const DialogTitlePrimitive = (BUIDialog as any).Title;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const DialogClosePrimitive = (BUIDialog as any).Close;

export function DialogComponent({ className, ...props }: BaseUIProps) {
  return <DialogRoot className={cn(className)} {...props} />;
}

export function DialogTrigger({ className, ...props }: BaseUIProps) {
  return (
    <DialogTriggerPrimitive className={cn(className)} {...props} />
  );
}

export function DialogContent({ className, ...props }: BaseUIProps) {
  return (
    <DialogContentPrimitive
      className={cn(
        "fixed z-50 grid w-full max-w-lg gap-4 border-border-subtle bg-surface-raised p-6 shadow-medium sm:rounded-lg",
        className
      )}
      {...props}
    />
  );
}

export function DialogHeader({ className, ...props }: BaseUIProps) {
  return (
    <DialogHeaderPrimitive
      className={cn("grid gap-1.5 text-center sm:text-left", className)}
      {...props}
    />
  );
}

export function DialogFooter({ className, ...props }: BaseUIProps) {
  return (
    <DialogFooterPrimitive
      className={cn(
        "flex flex-col-reverse sm:flex-row sm:justify-end sm:gap-2",
        className
      )}
      {...props}
    />
  );
}

export function DialogTitle({ className, ...props }: BaseUIProps) {
  return (
    <DialogTitlePrimitive
      className={cn("text-font-h1 font-weight-bold leading-tight", className)}
      {...props}
    />
  );
}

export function DialogDescription({ className, ...props }: BaseUIProps) {
  return (
    <DialogDescriptionPrimitive
      className={cn("text-sm text-text-muted", className)}
      {...props}
    />
  );
}

export function DialogClose({ className, ...props }: BaseUIProps) {
  return (
    <DialogClosePrimitive
      className={cn(
        "absolute right-2 top-2 rounded-card p-1 text-text-muted opacity-50 transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
        className
      )}
      {...props}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M18 6L6 18" />
        <path d="M6 6l12 12" />
      </svg>
    </DialogClosePrimitive>
  );
}
