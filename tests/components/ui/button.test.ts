import { describe, it, expect } from "vitest";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

describe("cn()", () => {
  it("mescla classes corretamente", () => {
    expect(cn("px-2 py-2", "py-4")).toBe("px-2 py-4");
  });

  it("resolve classes conflitantes pela última", () => {
    expect(cn("px-2 px-4", "px-6")).toBe("px-6");
  });

  it("ignora valores falsy", () => {
    expect(cn("a", false && "b", null, undefined, "c")).toBe("a c");
  });
});

describe("buttonVariants", () => {
  it("gera classes base para variante default", () => {
    const classes = buttonVariants({ variant: "default", size: "default" });
    expect(classes).toContain("inline-flex");
    expect(classes).toContain("items-center");
    expect(classes).toContain("justify-center");
    expect(classes).toContain("bg-primary");
    expect(classes).toContain("text-primary-fg");
    expect(classes).toContain("hover:bg-primary-hover");
    expect(classes).toContain("shadow-rest");
    expect(classes).toContain("h-10");
    expect(classes).toContain("px-4");
    expect(classes).toContain("py-2");
  });

  it("aplica variante destructive", () => {
    const classes = buttonVariants({ variant: "destructive" });
    expect(classes).toContain("bg-danger-bg");
    expect(classes).toContain("text-danger-fg");
    expect(classes).not.toContain("bg-primary");
  });

  it("aplica variante outline", () => {
    const classes = buttonVariants({ variant: "outline" });
    expect(classes).toContain("border-input");
    expect(classes).toContain("bg-background");
    expect(classes).not.toContain("bg-primary");
  });

  it("applica tamanho sm", () => {
    const classes = buttonVariants({ size: "sm" });
    expect(classes).toContain("h-9");
    expect(classes).toContain("px-3");
    expect(classes).not.toContain("h-10");
  });

  it("aplica tamanho lg", () => {
    const classes = buttonVariants({ size: "lg" });
    expect(classes).toContain("h-11");
    expect(classes).toContain("px-8");
  });

  it("aplica tamanho icon", () => {
    const classes = buttonVariants({ size: "icon" });
    expect(classes).toContain("h-10");
    expect(classes).toContain("w-10");
    expect(classes).not.toContain("px-4");
  });

  it("mescla className extra", () => {
    const classes = buttonVariants({ className: "meu-extra" });
    expect(classes).toContain("meu-extra");
  });

  it("sobrescreve classe de tamanho com className", () => {
    const classes = buttonVariants({ size: "default", className: "h-12" });
    expect(classes).toContain("h-12");
    expect(classes).not.toContain("h-10");
  });
});
