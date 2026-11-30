import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const seed = readFileSync(
  resolve(process.cwd(), "prisma/seed-f5.mjs"),
  "utf8",
);
const packageJson = JSON.parse(
  readFileSync(resolve(process.cwd(), "package.json"), "utf8"),
) as { scripts: Record<string, string> };

describe("F5 — seed sintético de plano e coorte", () => {
  it("exige DIRECT_URL e AUTH_SEED_TENANT_ID fora do Git", () => {
    expect(seed).toContain("process.env.DIRECT_URL");
    expect(seed).toContain("process.env.AUTH_SEED_TENANT_ID");
    expect(seed).toContain("F5_SEED_ENV_REQUIRED");
  });

  it("não lê nem escreve senha, token ou dado real", () => {
    expect(seed).not.toMatch(
      /process\.env\.[A-Z_]*(PASSWORD|TOKEN|SECRET|API_KEY)/i,
    );
    expect(seed).not.toMatch(/scrypt\$/);
    expect(seed).not.toMatch(/@(?!example\.test)[a-z0-9.-]+\.[a-z]{2,}/i);
  });

  it("usa apenas chaves sintéticas permitidas", () => {
    expect(seed).toContain('"SYNTHETIC_PILOT"');
    expect(seed).toContain('"SYNTHETIC_COHORT_A"');
    expect(seed).toContain('"SYNTHETIC_COHORT_B"');
    expect(seed).not.toMatch(/SYNTHETIC_[A-Z0-9_]*(PRICE|PAYMENT|BILLING)/);
  });

  it("é idempotente por upsert e configura o tenant na transação", () => {
    expect(seed).toContain("set_config('app.current_tenant_id'");
    for (const delegate of ["tenantPlan.upsert", "cohort.upsert", "cohortMember.upsert"]) {
      expect(seed).toContain(delegate);
    }
    expect(seed).not.toContain(".delete(");
  });

  it("registra o script db:seed:f5 sem --env-file", () => {
    expect(packageJson.scripts["db:seed:f5"]).toBe("node prisma/seed-f5.mjs");
  });
});
