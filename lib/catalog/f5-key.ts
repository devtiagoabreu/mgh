/**
 * Validação compartilhada das chaves sintéticas da F5.
 *
 * Todas as chaves criadas nesta frente começam com `SYNTHETIC_` e são apenas
 * fixtures não canônicas. Nenhuma dela define produto, metodologia, preço ou
 * regra de score. A rejeição explícita de termos de cobrança registra em código
 * que pagamentos permanecem no Parking Lot (PROD-TEN-001 §6).
 */

const BILLING_TERMS = [
  "price",
  "pricing",
  "payment",
  "billing",
  "invoice",
  "subscription",
  "charge",
  "paid",
  "currency",
  "preco",
  "preço",
  "pagamento",
  "cobranca",
  "cobrança",
  "fatura",
  "assinatura",
  "pago",
  "moeda",
] as const;

export function isSafeSyntheticKey(
  value: unknown,
  allowed: readonly string[],
): boolean {
  if (typeof value !== "string" || value.length === 0) return false;
  if (!value.startsWith("SYNTHETIC_")) return false;
  const lower = value.toLowerCase();
  if (BILLING_TERMS.some((term) => lower.includes(term))) return false;
  return (allowed as readonly string[]).includes(value);
}
