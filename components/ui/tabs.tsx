"use client";

import * as React from "react";
import { Tabs as BUITabs } from "@base-ui/react";
import { cn } from "@/lib/utils";

type BaseUIProps = {
  className?: string;
} & Record<string, unknown>;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const TabsRoot = BUITabs as any;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const TabsListPrimitive = (BUITabs as any).List;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const TabsTabPrimitive = (BUITabs as any).Tab;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const TabsPanelPrimitive = (BUITabs as any).Panel;

export type TabsProps = BaseUIProps;

export function TabsComponent({ className, ...props }: TabsProps) {
  return <TabsRoot className={cn(className)} {...props} />;
}

export function TabsList({ className, ...props }: BaseUIProps) {
  return (
    <TabsListPrimitive
      className={cn(
        "inline-flex h-10 items-center justify-center rounded-card border border-border-subtle bg-background p-1 text-sm",
        className
      )}
      {...props}
    />
  );
}

export function TabsTrigger({ className, ...props }: BaseUIProps) {
  return (
    <TabsTabPrimitive
      className={cn(
        "inline-flex items-center justify-center rounded-md px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 data-[state=active]:bg-surface-raised data-[state=active]:text-text data-[state=active]:shadow-rest",
        className
      )}
      {...props}
    />
  );
}

export function TabsContent({ className, ...props }: BaseUIProps) {
  return (
    <TabsPanelPrimitive
      className={cn("mt-2 text-sm text-text", className)}
      {...props}
    />
  );
}
