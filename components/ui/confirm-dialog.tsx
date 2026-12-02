"use client";

import * as React from "react";
import { Dialog as BUIDialog } from "@base-ui/react";
import { cn } from "@/lib/utils";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const DialogRoot = BUIDialog as any;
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

type ConfirmVariant = "default" | "danger" | "warning";

const variantColors: Record<ConfirmVariant, string> = {
  default: "bg-primary text-primary-fg hover:bg-primary-hover",
  danger: "bg-danger-bg text-danger-fg hover:bg-danger-bg/80 border-danger-border",
  warning: "bg-caution-fg text-text border-border-subtle hover:bg-caution-fg/90",
};

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  actionLabel,
  cancelLabel = "Cancelar",
  variant = "default",
  pending,
  onConfirm,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => boolean | void;
  title: string;
  description?: string;
  actionLabel: string;
  cancelLabel?: string;
  variant?: ConfirmVariant;
  pending?: boolean;
  onConfirm?: () => void;
  children?: React.ReactNode;
}) {
  const handleConfirm = () => {
    if (pending) return;
    onConfirm?.();
    onOpenChange(false);
  };

  return (
    <DialogRoot open={open} onOpenChange={onOpenChange}>
      <DialogContentPrimitive
        className={cn(
          "fixed z-50 grid w-full max-w-sm gap-4 border-border-subtle bg-surface-raised p-6 shadow-medium sm:rounded-lg",
          variant === "danger" ? "border-danger-border" : "",
          variant === "warning" ? "border-border-subtle" : ""
        )}
      >
        <DialogHeaderPrimitive className="grid gap-1.5 text-center sm:text-left">
          <DialogTitlePrimitive className="text-font-h1 font-weight-bold leading-tight">
            {title}
          </DialogTitlePrimitive>
          {description && (
            <DialogDescriptionPrimitive className="text-sm text-text-muted">
              {description}
            </DialogDescriptionPrimitive>
          )}
        </DialogHeaderPrimitive>
        {children}
        <DialogFooterPrimitive className="flex flex-col-reverse sm:flex-row sm:justify-end sm:gap-2 mt-4">
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            disabled={pending}
            className={cn(
              "inline-flex items-center justify-center rounded-control border border-input bg-surface px-4 py-2 text-sm font-medium shadow-sm hover:bg-surface-sunken disabled:opacity-50 disabled:pointer-events-none",
              pending ? "opacity-70" : ""
            )}
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={pending}
            className={cn(
              "inline-flex items-center justify-center rounded-control border-transparent font-medium px-4 py-2 text-sm shadow-sm transition-colors disabled:opacity-50 disabled:pointer-events-none",
              variantColors[variant],
              pending ? "opacity-60" : ""
            )}
          >
            {pending ? "Processando…" : actionLabel}
          </button>
        </DialogFooterPrimitive>
      </DialogContentPrimitive>
    </DialogRoot>
  );
}
