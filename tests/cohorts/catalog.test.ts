import { describe, expect, it } from "vitest";
import {
  SYNTHETIC_COHORT_KEYS,
  assertSyntheticCohortKey,
  isSyntheticCohortKey,
} from "../../lib/cohorts/catalog";

describe("F5 — catálogo sintético de coortes", () => {
  it("contém somente as duas chaves sintéticas", () => {
    expect([...SYNTHETIC_COHORT_KEYS]).toEqual([
      "SYNTHETIC_COHORT_A",
      "SYNTHETIC_COHORT_B",
    ]);
  });

  it("aceita as chaves da allowlist e rejeita valores fora dela", () => {
    for (const key of SYNTHETIC_COHORT_KEYS) {
      expect(isSyntheticCohortKey(key)).toBe(true);
      expect(assertSyntheticCohortKey(key)).toBe(key);
    }

    for (const invalid of [undefined, null, "", "COHORT_A", "MGH", 1, {}]) {
      expect(isSyntheticCohortKey(invalid)).toBe(false);
      expect(() => assertSyntheticCohortKey(invalid)).toThrow(
        "UNSUPPORTED_SYNTHETIC_COHORT_KEY",
      );
    }
  });
});
