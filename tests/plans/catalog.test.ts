import { describe, expect, it } from "vitest";
import {
  SYNTHETIC_PLAN_KEYS,
  assertSyntheticPlanKey,
  isSyntheticPlanKey,
} from "../../lib/plans/catalog";

describe("F5 — catálogo sintético de planos do tenant", () => {
  it("contém somente a chave sintética SYNTHETIC_PILOT", () => {
    expect([...SYNTHETIC_PLAN_KEYS]).toEqual(["SYNTHETIC_PILOT"]);
  });

  it("aceita a chave da allowlist e rejeita valores fora dela", () => {
    expect(isSyntheticPlanKey("SYNTHETIC_PILOT")).toBe(true);
    expect(assertSyntheticPlanKey("SYNTHETIC_PILOT")).toBe("SYNTHETIC_PILOT");

    for (const invalid of [undefined, null, "", "PILOT", "MGH", 1, {}]) {
      expect(isSyntheticPlanKey(invalid)).toBe(false);
      expect(() => assertSyntheticPlanKey(invalid)).toThrow(
        "UNSUPPORTED_SYNTHETIC_PLAN_KEY",
      );
    }
  });

  it("rejeita explicitamente chaves com termos de cobrança", () => {
    const billingKeys = [
      "SYNTHETIC_PILOT_PRICE",
      "SYNTHETIC_PILOT_PAYMENT",
      "SYNTHETIC_PILOT_BILLING",
      "SYNTHETIC_PILOT_SUBSCRIPTION",
      "SYNTHETIC_PILOT_INVOICE",
      "SYNTHETIC_PILOT_PRECO",
      "SYNTHETIC_PILOT_PAGAMENTO",
      "SYNTHETIC_PILOT_COBRANCA",
    ];
    for (const key of billingKeys) {
      expect(isSyntheticPlanKey(key)).toBe(false);
      expect(() => assertSyntheticPlanKey(key)).toThrow(
        "UNSUPPORTED_SYNTHETIC_PLAN_KEY",
      );
    }
  });
});
