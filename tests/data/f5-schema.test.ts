import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const schema = readFileSync(
  resolve(process.cwd(), "prisma/schema.prisma"),
  "utf8",
);
const migration = readFileSync(
  resolve(
    process.cwd(),
    "prisma/migrations/20261130000000_f5_synthetic_catalog/migration.sql",
  ),
  "utf8",
);

interface ParsedModel {
  readonly name: string;
  readonly body: string;
}

function models(): ParsedModel[] {
  const result: ParsedModel[] = [];
  for (const match of schema.matchAll(/model\s+(\w+)\s*\{([\s\S]*?)\n\}/g)) {
    result.push({ name: match[1], body: match[2] });
  }
  return result;
}

function modelBody(name: string): string {
  const found = models().find((model) => model.name === name);
  if (!found) throw new Error(`model ${name} ausente`);
  return found.body;
}

const F5_MODELS = ["TenantPlan", "Cohort", "CohortMember"] as const;
const F5_TABLES = ["tenant_plans", "cohorts", "cohort_members"] as const;

describe("F5 — modelo tenant-scoped de plano e coorte", () => {
  it.each(F5_MODELS)("%s é tenant-scoped com @@schema(public)", (name) => {
    const body = modelBody(name);
    expect(body).toMatch(/tenantId\s+String\s+@map\("tenant_id"\)/);
    expect(body).toContain("@@unique([tenantId, id])");
    expect(body).toMatch(/deletedAt\s+DateTime\?/);
    expect(body).toContain('@@schema("public")');
  });

  it("TenantPlan não contém campo de cobrança", () => {
    const body = modelBody("TenantPlan");
    const billingTerms = [
      "price",
      "amount",
      "payment",
      "billing",
      "invoice",
      "subscription",
      "currency",
      "preco",
      "pagamento",
      "cobranca",
      "fatura",
    ];
    for (const term of billingTerms) {
      expect(body.toLowerCase()).not.toContain(term);
    }
  });

  it("CohortMember vincula usuário e coorte dentro do tenant", () => {
    const body = modelBody("CohortMember");
    expect(body).toMatch(/cohort\s+Cohort\s+@relation\(fields: \[tenantId, cohortId\]/);
    expect(body).toMatch(/user\s+User\s+@relation\(fields: \[tenantId, userId\]/);
    expect(body).toContain("@@unique([tenantId, cohortId, userId])");
  });
});

describe("F5 — migration RLS das tabelas sintéticas", () => {
  it.each(F5_TABLES)("%s tem ENABLE, FORCE e 4 policies tenant-scoped", (table) => {
    expect(migration).toContain(
      `ALTER TABLE public."${table}" ENABLE ROW LEVEL SECURITY;`,
    );
    expect(migration).toContain(
      `ALTER TABLE public."${table}" FORCE ROW LEVEL SECURITY;`,
    );
    for (const action of ["select", "insert", "update", "delete"]) {
      const pattern = new RegExp(
        `CREATE POLICY "${table}_tenant_${action}"[\\s\\S]*?;`,
      );
      const block = migration.match(pattern)?.[0] ?? "";
      expect(block).toContain(`ON public."${table}"`);
      expect(block).toContain(
        "current_setting('app.current_tenant_id', true)",
      );
    }
  });

  it("a migration não cria coluna de cobrança", () => {
    expect(migration.toLowerCase()).not.toMatch(
      /"(price|amount|payment|billing|invoice|subscription|currency|preco|pagamento|cobranca|fatura)"/,
    );
  });
});
