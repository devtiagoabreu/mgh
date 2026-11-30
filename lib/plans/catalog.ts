/**
 * Catálogo técnico de planos do tenant — allowlist sintética da F5.
 *
 * Não é um catálogo comercial: não há preço, assinatura paga, pagamento, moeda
 * ou fatura. Cobrança permanece no Parking Lot (PROD-TEN-001 §6). A única chave
 * aceita é fixture não canônica, usada apenas no seed sintético.
 */

import { isSafeSyntheticKey } from "../catalog/f5-key";

export const SYNTHETIC_PLAN_KEYS = ["SYNTHETIC_PILOT"] as const;

export type SyntheticPlanKey = (typeof SYNTHETIC_PLAN_KEYS)[number];

export function isSyntheticPlanKey(value: unknown): value is SyntheticPlanKey {
  return isSafeSyntheticKey(value, SYNTHETIC_PLAN_KEYS);
}

export function assertSyntheticPlanKey(value: unknown): SyntheticPlanKey {
  if (!isSyntheticPlanKey(value)) {
    throw new Error("UNSUPPORTED_SYNTHETIC_PLAN_KEY");
  }
  return value;
}
