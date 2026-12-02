import { describe, it, expect } from "vitest";
import { badgeVariants } from "@/components/ui/badge";

describe("badgeVariants", () => {
  it("gera classes para variante default", () => {
    const classes = badgeVariants({ variant: "default" });
    expect(classes).toContain("inline-flex");
    expect(classes).toContain("items-center");
    expect(classes).toContain("rounded-full");
    expect(classes).toContain("border");
    expect(classes).toContain("border-border-subtle");
    expect(classes).toContain("bg-background");
    expect(classes).toContain("text-text-muted");
    expect(classes).toContain("px-2.5");
    expect(classes).toContain("py-0.5");
  });

  it("aplica variante destructive", () => {
    const classes = badgeVariants({ variant: "destructive" });
    expect(classes).toContain("bg-danger-bg");
    expect(classes).toContain("text-danger-fg");
    expect(classes).toContain("border-danger-border");
    expect(classes).not.toContain("bg-background");
  });

  it("aplica variante secondary", () => {
    const classes = badgeVariants({ variant: "secondary" });
    expect(classes).toContain("bg-surface-sunken");
    expect(classes).toContain("text-text-muted");
  });

  it("aplica variante outline", () => {
    const classes = badgeVariants({ variant: "outline" });
    expect(classes).toContain("bg-transparent");
    expect(classes).toContain("text-text");
  });

  it("mescla className extra", () => {
    const classes = badgeVariants({ className: "meu-extra" });
    expect(classes).toContain("meu-extra");
  });
});
