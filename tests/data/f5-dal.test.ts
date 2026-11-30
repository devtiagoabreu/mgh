import { describe, expect, it } from "vitest";
import { createTenantContextFromVerifiedClaims } from "../../lib/auth/tenant";
import {
  findActiveCohort,
  findUserCohortKeys,
  listActiveCohorts,
  listCohortMembers,
} from "../../lib/db/cohorts";
import { findActiveTenantPlan } from "../../lib/db/plans";
import { createFakeClient, type CallLog } from "./fakes";

const tenantA = "22222222-2222-4222-8222-222222222222";
const tenantB = "44444444-4444-4444-8444-444444444444";
const userId = "11111111-1111-4111-8111-111111111111";
const sessionId = "33333333-3333-4333-8333-333333333333";
const cohortId = "55555555-5555-4555-8555-555555555555";

function ctxA() {
  return createTenantContextFromVerifiedClaims({
    userId,
    tenantId: tenantA,
    role: "MENTOR_OWNER",
    sessionId,
  });
}

function assertReadOnlyTenantScoped(
  calls: CallLog[],
  readDelegates: readonly string[],
): void {
  expect(calls[0]?.kind).toBe("$transaction.begin");
  expect(calls.at(-1)?.kind).toBe("$transaction.commit");

  const raw = calls.find((call) => call.kind === "$queryRaw");
  expect(raw).toBeDefined();
  const rawArgs = raw?.args as { values: unknown[] };
  expect(rawArgs.values).toEqual([tenantA]);

  const finds = calls.filter((call) =>
    readDelegates.some((name) => call.kind.startsWith(`${name}.find`)),
  );
  expect(finds.length).toBeGreaterThan(0);
  for (const find of finds) {
    const args = find.args as { where: Record<string, unknown> };
    expect(args.where.tenantId).toBe(tenantA);
  }

  const forbidden = calls.filter((call) =>
    /\.(create|upsert|update|updateMany|delete|deleteMany)$/.test(call.kind),
  );
  expect(forbidden).toEqual([]);
  expect(JSON.stringify(calls)).not.toContain(tenantB);
}

describe("F5 — DAL somente leitura de plano e coorte", () => {
  it("findActiveTenantPlan usa transação tenant-scoped e allowlist", async () => {
    const { client, calls } = createFakeClient();
    await findActiveTenantPlan(client, ctxA(), "SYNTHETIC_PILOT");
    assertReadOnlyTenantScoped(calls, ["tenantPlan"]);
    const find = calls.find((call) => call.kind === "tenantPlan.findFirst");
    const args = find?.args as { where: Record<string, unknown> };
    expect(args.where).toMatchObject({
      tenantId: tenantA,
      planKey: "SYNTHETIC_PILOT",
      active: true,
    });
  });

  it("findActiveTenantPlan rejeita chave de cobrança sem tocar no banco", async () => {
    const { client, calls } = createFakeClient();
    await expect(
      findActiveTenantPlan(
        client,
        ctxA(),
        "SYNTHETIC_PILOT_PRICE" as "SYNTHETIC_PILOT",
      ),
    ).rejects.toThrow("UNSUPPORTED_SYNTHETIC_PLAN_KEY");
    expect(calls).toEqual([]);
  });

  it("findActiveCohort e listActiveCohorts são tenant-scoped", async () => {
    const first = createFakeClient();
    await findActiveCohort(first.client, ctxA(), "SYNTHETIC_COHORT_A");
    assertReadOnlyTenantScoped(first.calls, ["cohort"]);

    const second = createFakeClient();
    await listActiveCohorts(second.client, ctxA());
    assertReadOnlyTenantScoped(second.calls, ["cohort"]);
    const list = second.calls.find((call) => call.kind === "cohort.findMany");
    const args = list?.args as { where: Record<string, unknown> };
    expect(args.where).toMatchObject({ tenantId: tenantA, active: true });
  });

  it("findActiveCohort rejeita coorte fora da allowlist antes da query", async () => {
    const { client, calls } = createFakeClient();
    await expect(
      findActiveCohort(
        client,
        ctxA(),
        "SYNTHETIC_COHORT_C" as "SYNTHETIC_COHORT_A",
      ),
    ).rejects.toThrow("UNSUPPORTED_SYNTHETIC_COHORT_KEY");
    expect(calls).toEqual([]);
  });

  it("listCohortMembers resolve a coorte e filtra membros no mesmo tenant", async () => {
    const { client, calls } = createFakeClient({
      delegates: {
        cohort: {
          findFirst: async () => ({ id: cohortId }),
        },
      },
    });
    await listCohortMembers(client, ctxA(), "SYNTHETIC_COHORT_A");
    assertReadOnlyTenantScoped(calls, ["cohort", "cohortMember"]);
    const members = calls.find(
      (call) => call.kind === "cohortMember.findMany",
    );
    const args = members?.args as { where: Record<string, unknown> };
    expect(args.where).toMatchObject({ tenantId: tenantA, cohortId });
  });

  it("listCohortMembers devolve lista vazia quando a coorte não existe", async () => {
    const { client, calls } = createFakeClient();
    await expect(
      listCohortMembers(client, ctxA(), "SYNTHETIC_COHORT_B"),
    ).resolves.toEqual([]);
    expect(
      calls.some((call) => call.kind === "cohortMember.findMany"),
    ).toBe(false);
  });

  it("findUserCohortKeys cruza vínculos no tenant e filtra chaves desconhecidas", async () => {
    const { client, calls } = createFakeClient({
      delegates: {
        cohortMember: {
          findMany: async () => [{ cohortId }],
        },
        cohort: {
          findMany: async () => [
            { cohortKey: "SYNTHETIC_COHORT_A" },
            { cohortKey: "UNKNOWN" },
          ],
        },
      },
    });
    await expect(findUserCohortKeys(client, ctxA(), userId)).resolves.toEqual([
      "SYNTHETIC_COHORT_A",
    ]);
    assertReadOnlyTenantScoped(calls, ["cohort", "cohortMember"]);
  });

  it("findUserCohortKeys devolve lista vazia sem vínculos", async () => {
    const { client, calls } = createFakeClient();
    await expect(findUserCohortKeys(client, ctxA(), userId)).resolves.toEqual(
      [],
    );
    expect(calls.some((call) => call.kind === "cohort.findMany")).toBe(false);
  });
});
