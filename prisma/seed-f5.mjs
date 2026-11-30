import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";

/**
 * Seed idempotente da frente F5 — plano e coortes SINTÉTICOS.
 *
 * Nenhuma senha, token, e-mail real ou dado de participante é lido aqui.
 * Variáveis exigidas (fora do Git): DIRECT_URL e AUTH_SEED_TENANT_ID.
 * As chaves abaixo são fixtures não canônicas, validadas também pelas
 * allowlist em lib/plans/catalog.ts e lib/cohorts/catalog.ts.
 */
const directUrl = process.env.DIRECT_URL;
const tenantId = process.env.AUTH_SEED_TENANT_ID;

if (!directUrl || !tenantId) {
  throw new Error("F5_SEED_ENV_REQUIRED");
}
if (!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(tenantId)) {
  throw new Error("F5_SEED_TENANT_ID_INVALID");
}

const planKey = "SYNTHETIC_PILOT";
const cohortKeys = ["SYNTHETIC_COHORT_A", "SYNTHETIC_COHORT_B"];
const allowedPlanKeys = [planKey];
const allowedCohortKeys = cohortKeys;

if (!allowedPlanKeys.includes(planKey) || !cohortKeys.every((key) => allowedCohortKeys.includes(key))) {
  throw new Error("F5_SEED_KEY_NOT_ALLOWED");
}

// IDs sintéticos fixos: tornam o seed idempotente e verificável em qualquer banco.
const ids = {
  plan: "aaaa1111-1111-4111-8111-111111111111",
  cohortA: "aaaa2222-2222-4222-8222-222222222222",
  cohortB: "aaaa3333-3333-4333-8333-333333333333",
  member: "aaaa4444-4444-4444-8444-444444444444",
};

// Mesmos usuários sintéticos do seed-auth; nenhum papel é alterado aqui.
const menteeUserId = "cccccccc-cccc-4ccc-8ccc-cccccccccccc";

const adapter = new PrismaPg({ connectionString: directUrl });
const prisma = new PrismaClient({ adapter });

try {
  // RLS FORCE: toda escrita tenant-scoped precisa do setting na transação.
  await prisma.$transaction(async (tx) => {
    await tx.$queryRaw`SELECT set_config('app.current_tenant_id', ${tenantId}, true)`;

    await tx.tenantPlan.upsert({
      where: { tenantId_planKey: { tenantId, planKey } },
      create: { id: ids.plan, tenantId, planKey, active: true },
      update: { active: true },
    });

    await tx.cohort.upsert({
      where: { tenantId_cohortKey: { tenantId, cohortKey: cohortKeys[0] } },
      create: { id: ids.cohortA, tenantId, cohortKey: cohortKeys[0], active: true },
      update: { active: true },
    });

    await tx.cohort.upsert({
      where: { tenantId_cohortKey: { tenantId, cohortKey: cohortKeys[1] } },
      create: { id: ids.cohortB, tenantId, cohortKey: cohortKeys[1], active: true },
      update: { active: true },
    });

    // SYNTHETIC_COHORT_B permanece vazio: exercita o estado vazio na leitura.
    await tx.cohortMember.upsert({
      where: {
        tenantId_cohortId_userId: {
          tenantId,
          cohortId: ids.cohortA,
          userId: menteeUserId,
        },
      },
      create: {
        id: ids.member,
        tenantId,
        cohortId: ids.cohortA,
        userId: menteeUserId,
      },
      update: {},
    });
  });

  console.log("F5 seed: ok (1 plano, 2 coortes, 1 vínculo sintético)");
} finally {
  await prisma.$disconnect();
}
