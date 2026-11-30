/**
 * Catálogo técnico de coortes — allowlist sintética da F5.
 *
 * Não é um cadastro de participantes reais: as chaves são fixtures não
 * canônicas, usadas apenas no seed. Nenhum convite, consentimento ou dado de
 * participante real é criado por aqui.
 */

import { isSafeSyntheticKey } from "../catalog/f5-key";

export const SYNTHETIC_COHORT_KEYS = [
  "SYNTHETIC_COHORT_A",
  "SYNTHETIC_COHORT_B",
] as const;

export type SyntheticCohortKey = (typeof SYNTHETIC_COHORT_KEYS)[number];

export function isSyntheticCohortKey(
  value: unknown,
): value is SyntheticCohortKey {
  return isSafeSyntheticKey(value, SYNTHETIC_COHORT_KEYS);
}

export function assertSyntheticCohortKey(value: unknown): SyntheticCohortKey {
  if (!isSyntheticCohortKey(value)) {
    throw new Error("UNSUPPORTED_SYNTHETIC_COHORT_KEY");
  }
  return value;
}
