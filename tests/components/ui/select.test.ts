import { describe, it, expect } from "vitest";
import { cn } from "@/lib/utils";

describe("select trigger classes", () => {
  it("contém classes de base e foco", () => {
    const classes = cn(
      "inline-flex h-10 w-full items-center justify-between rounded-control border border-input bg-surface px-3 py-2 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
    );
    expect(classes).toContain("inline-flex");
    expect(classes).toContain("h-10");
    expect(classes).toContain("w-full");
    expect(classes).toContain("rounded-control");
    expect(classes).toContain("border-input");
    expect(classes).toContain("focus-visible:ring-2");
    expect(classes).toContain("focus-visible:ring-offset-2");
    expect(classes).toContain("disabled:opacity-50");
  });

  it("mescla className extra sobrescrevendo tamanho", () => {
    const classes = cn("h-10", "h-12");
    expect(classes).toContain("h-12");
    expect(classes).not.toContain("h-10");
  });
});

describe("cn() com classes de componente", () => {
  it("combina classes de card", () => {
    const classes = cn(
      "rounded-card border border-border-subtle bg-surface-raised shadow-rest",
      "p-6",
    );
    expect(classes).toContain("rounded-card");
    expect(classes).toContain("bg-surface-raised");
    expect(classes).toContain("shadow-rest");
    expect(classes).toContain("p-6");
  });

  it("combina classes de input", () => {
    const classes = cn(
      "flex h-10 w-full rounded-control border border-input bg-background px-3 py-2 text-sm shadow-sm",
      "placeholder:text-muted-foreground",
      "focus-visible:ring-2 focus-visible:ring-offset-2",
    );
    expect(classes).toContain("flex");
    expect(classes).toContain("w-full");
    expect(classes).toContain("placeholder:text-muted-foreground");
    expect(classes).toContain("focus-visible:ring-offset-2");
  });
});
