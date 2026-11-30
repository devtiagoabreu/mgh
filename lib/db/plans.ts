import type { VerifiedTenantContext } from "../auth/tenant";
import { tenantScopedWhere } from "./context";
import { withTenantTransaction } from "./session";
import type { TenantDbClient } from "./types";
import {
  assertSyntheticPlanKey,
  type SyntheticPlanKey,
} from "../plans/catalog";

/**
 * Leitura tenant-scoped do plano técnico. Nenhuma chave externa é aceita sem
 * passar pela allowlist, e nenhuma operação de escrita existe neste módulo.
 */
export async function findActiveTenantPlan(
  db: TenantDbClient,
  ctx: VerifiedTenantContext,
  planKey?: SyntheticPlanKey,
): Promise<unknown | null> {
  if (planKey !== undefined) assertSyntheticPlanKey(planKey);
  return withTenantTransaction(db, ctx, (tx) =>
    tx.tenantPlan.findFirst({
      where: tenantScopedWhere(ctx, {
        ...(planKey !== undefined ? { planKey } : {}),
        active: true,
      }),
    }),
  );
}
