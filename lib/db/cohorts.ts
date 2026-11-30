import type { VerifiedTenantContext } from "../auth/tenant";
import { tenantScopedWhere } from "./context";
import { withTenantTransaction } from "./session";
import type { TenantDbClient } from "./types";
import {
  assertSyntheticCohortKey,
  isSyntheticCohortKey,
  type SyntheticCohortKey,
} from "../cohorts/catalog";

/**
 * Leitura tenant-scoped de coortes sintéticas. Nenhuma escrita, convite,
 * consentimento ou dado de participante real é criado por aqui.
 */

export async function findActiveCohort(
  db: TenantDbClient,
  ctx: VerifiedTenantContext,
  cohortKey: SyntheticCohortKey,
): Promise<unknown | null> {
  assertSyntheticCohortKey(cohortKey);
  return withTenantTransaction(db, ctx, (tx) =>
    tx.cohort.findFirst({
      where: tenantScopedWhere(ctx, { cohortKey, active: true }),
    }),
  );
}

export async function listActiveCohorts(
  db: TenantDbClient,
  ctx: VerifiedTenantContext,
): Promise<unknown[]> {
  return withTenantTransaction(db, ctx, (tx) =>
    tx.cohort.findMany({
      where: tenantScopedWhere(ctx, { active: true }),
      orderBy: { cohortKey: "asc" },
    }),
  );
}

export async function listCohortMembers(
  db: TenantDbClient,
  ctx: VerifiedTenantContext,
  cohortKey: SyntheticCohortKey,
): Promise<unknown[]> {
  assertSyntheticCohortKey(cohortKey);
  return withTenantTransaction(db, ctx, async (tx) => {
    const cohort = (await tx.cohort.findFirst({
      where: tenantScopedWhere(ctx, { cohortKey, active: true }),
      select: { id: true },
    })) as { id: string } | null;
    if (!cohort) return [];
    return tx.cohortMember.findMany({
      where: tenantScopedWhere(ctx, { cohortId: cohort.id }),
      orderBy: { createdAt: "asc" },
    });
  });
}

export async function findUserCohortKeys(
  db: TenantDbClient,
  ctx: VerifiedTenantContext,
  userId: string,
): Promise<SyntheticCohortKey[]> {
  return withTenantTransaction(db, ctx, async (tx) => {
    const members = (await tx.cohortMember.findMany({
      where: tenantScopedWhere(ctx, { userId }),
      select: { cohortId: true },
    })) as Array<{ cohortId: string }>;
    const cohortIds = members.map((member) => member.cohortId);
    if (cohortIds.length === 0) return [];
    const cohorts = (await tx.cohort.findMany({
      where: tenantScopedWhere(ctx, { id: { in: cohortIds }, active: true }),
      select: { cohortKey: true },
    })) as Array<{ cohortKey: string }>;
    return cohorts
      .map((cohort) => cohort.cohortKey)
      .filter(isSyntheticCohortKey);
  });
}
