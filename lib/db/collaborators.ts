import { randomUUID } from "node:crypto";
import { hashPassword } from "../auth/password";
import type { VerifiedTenantContext } from "../auth/tenant";
import { tenantScopedData, tenantScopedWhere } from "./context";
import type { TenantDbClient } from "./types";


export interface CollaboratorRecord {
  readonly id: string;
  readonly email: string;
  readonly role: string;
}

/** Senha temporária gerada no servidor; o texto claro nunca é persistido. */
export function generateTemporaryPassword(): string {
  return randomUUID().replaceAll("-", "") + "Aa7!";
}

/**
 * Cria um OWNER em seu próprio tenant. Chamado pelo MENTOR_OWNER (tenant de
 * plataforma). O novo tenant fica isolado; o OWNER é o único usuário dele.
 * A credencial global é gravada depois, fora da transação tenant.
 */
export async function createOwner(
  db: TenantDbClient,
  ctx: VerifiedTenantContext,
  input: { readonly email: string },
): Promise<{ record: CollaboratorRecord; tenantId: string; temporaryPassword: string }> {
  const temporaryPassword = generateTemporaryPassword();
  const passwordHash = hashPassword(temporaryPassword);
  const tenantId = randomUUID();
  const userId = randomUUID();
  const now = new Date();

  // Cria o tenant do OWNER (fora do escopo RLS do chamador, mas com BYPASSRLS
  // do service role ou com tenant do MENTOR_OWNER definido).
  await db.$transaction(async (tx) => {
    await tx.$queryRaw`SELECT set_config('app.current_tenant_id', ${ctx.tenantId}, true)`;
    await tx.tenant.create({
      data: { id: tenantId, tenantId },
    });
    await tx.user.create({
      data: tenantScopedData(ctx, {
        id: userId,
        createdAt: now,
        updatedAt: now,
        deletedAt: null,
      }),
    });
    await tx.tenantMembership.create({
      data: tenantScopedData(ctx, {
        id: randomUUID(),
        userId,
        role: "OWNER",
        active: true,
        createdAt: now,
        updatedAt: now,
      }),
    });
  });

  // auth_credentials é global: não há RLS e não entra na transação tenant.
  await db.authCredential.create({
    data: {
      id: randomUUID(),
      email: input.email,
      passwordHash,
      userId,
      tenantId,
      active: true,
      mustChangePassword: true,
    },
  });

  return {
    record: { id: userId, email: input.email, role: "OWNER" },
    tenantId,
    temporaryPassword,
  };
}

/**
 * Cria um PROFESSIONAL no tenant do OWNER chamador. Concede MGH ao
 * PROFESSIONAL se `grantMgH` for true.
 */
export async function createProfessional(
  db: TenantDbClient,
  ctx: VerifiedTenantContext,
  input: {
    readonly email: string;
    readonly grantMgH?: boolean;
  },
): Promise<{ record: CollaboratorRecord; temporaryPassword: string }> {
  const temporaryPassword = generateTemporaryPassword();
  const passwordHash = hashPassword(temporaryPassword);
  const userId = randomUUID();
  const now = new Date();

  await db.$transaction(async (tx) => {
    await tx.$queryRaw`SELECT set_config('app.current_tenant_id', ${ctx.tenantId}, true)`;
    await tx.user.create({
      data: tenantScopedData(ctx, {
        id: userId,
        createdAt: now,
        updatedAt: now,
        deletedAt: null,
      }),
    });
    await tx.tenantMembership.create({
      data: tenantScopedData(ctx, {
        id: randomUUID(),
        userId,
        role: "PROFESSIONAL",
        active: true,
        createdAt: now,
        updatedAt: now,
      }),
    });
    if (input.grantMgH) {
      await tx.toolGrant.create({
        data: tenantScopedData(ctx, {
          id: randomUUID(),
          userId,
          toolKey: "MGH",
          active: true,
          createdAt: now,
          updatedAt: now,
        }),
      });
    }
  });

  await db.authCredential.create({
    data: {
      id: randomUUID(),
      email: input.email,
      passwordHash,
      userId,
      tenantId: ctx.tenantId,
      active: true,
      mustChangePassword: true,
    },
  });

  return {
    record: { id: userId, email: input.email, role: "PROFESSIONAL" },
    temporaryPassword,
  };
}

/**
 * Lista usuários de um papel específico no tenant verificado.
 */
export async function listByRole(
  db: TenantDbClient,
  ctx: VerifiedTenantContext,
  role: "OWNER" | "PROFESSIONAL" | "MENTOR_OWNER",
): Promise<CollaboratorRecord[]> {
  const rows = await db.$transaction(async (tx) => {
    await tx.$queryRaw`SELECT set_config('app.current_tenant_id', ${ctx.tenantId}, true)`;
    return tx.tenantMembership.findMany({
      where: {
        ...tenantScopedWhere(ctx),
        active: true,
        role,
      },
      orderBy: { userId: "asc" },
    });
  }) as { userId: string; active: boolean; role: string }[];

  const userIds = rows
    .filter((r) => r.active === true && r.role === role)
    .map((r) => r.userId);
  if (userIds.length === 0) return [];

  const credentials = await db.authCredential.findMany({
    where: {
      userId: { in: userIds },
      tenantId: ctx.tenantId,
      active: true,
    },
    select: { userId: true, email: true },
  });
  const emailByUser = new Map<string, string>();
  for (const credential of credentials) {
    const item = credential as { userId?: unknown; email?: unknown };
    if (typeof item.userId === "string" && typeof item.email === "string") {
      emailByUser.set(item.userId, item.email);
    }
  }
  return userIds.flatMap((userId) => {
    const email = emailByUser.get(userId);
    return email
      ? [{ id: userId, email, role }]
      : [];
  });
}

/** Concede MGH a todos os PROFESSIONALs ativos do tenant verificado. */
export async function grantMgHToProfessionals(
  db: TenantDbClient,
  ctx: VerifiedTenantContext,
): Promise<number> {
  const professionals = await listByRole(db, ctx, "PROFESSIONAL");
  let grants = 0;
  await db.$transaction(async (tx) => {
    await tx.$queryRaw`SELECT set_config('app.current_tenant_id', ${ctx.tenantId}, true)`;
    for (const professional of professionals) {
      const existing = (await tx.toolGrant.findFirst({
        where: {
          ...tenantScopedWhere(ctx),
          userId: professional.id,
          toolKey: "MGH",
        },
        select: { id: true, active: true },
      })) as { id?: unknown; active?: unknown } | null;
      if (existing?.active === true) continue;
      if (typeof existing?.id === "string") {
        await tx.toolGrant.update({
          where: { ...tenantScopedWhere(ctx), id: existing.id },
          data: { active: true, updatedAt: new Date() },
        });
      } else {
        await tx.toolGrant.create({
          data: tenantScopedData(ctx, {
            id: randomUUID(),
            userId: professional.id,
            toolKey: "MGH",
            active: true,
            createdAt: new Date(),
            updatedAt: new Date(),
          }),
        });
      }
      grants += 1;
    }
  });
  return grants;
}

/** Revoga MGH de todos os PROFESSIONALs ativos do tenant verificado. */
export async function revokeMgHFromProfessionals(
  db: TenantDbClient,
  ctx: VerifiedTenantContext,
): Promise<number> {
  const professionals = await listByRole(db, ctx, "PROFESSIONAL");
  if (professionals.length === 0) return 0;
  return db.$transaction(async (tx) => {
    await tx.$queryRaw`SELECT set_config('app.current_tenant_id', ${ctx.tenantId}, true)`;
    const result = await tx.toolGrant.updateMany({
      where: {
        ...tenantScopedWhere(ctx),
        userId: { in: professionals.map((item) => item.id) },
        toolKey: "MGH",
        active: true,
      },
      data: { active: false, updatedAt: new Date() },
    });
    return (result as { count?: number }).count ?? 0;
  });
}

/** Concede MGH a um OWNER específico (chamado pelo MENTOR_OWNER). */
export async function grantMgHToOwner(
  db: TenantDbClient,
  ctx: VerifiedTenantContext,
  ownerUserId: string,
): Promise<void> {
  await db.$transaction(async (tx) => {
    await tx.$queryRaw`SELECT set_config('app.current_tenant_id', ${ctx.tenantId}, true)`;
    const existing = (await tx.toolGrant.findFirst({
      where: {
        ...tenantScopedWhere(ctx),
        userId: ownerUserId,
        toolKey: "MGH",
      },
      select: { id: true, active: true },
    })) as { id?: unknown; active?: unknown } | null;
    if (existing?.active === true) return;
    if (typeof existing?.id === "string") {
      await tx.toolGrant.update({
        where: { ...tenantScopedWhere(ctx), id: existing.id },
        data: { active: true, updatedAt: new Date() },
      });
    } else {
      await tx.toolGrant.create({
        data: tenantScopedData(ctx, {
          id: randomUUID(),
          userId: ownerUserId,
          toolKey: "MGH",
          active: true,
          createdAt: new Date(),
          updatedAt: new Date(),
        }),
      });
    }
  });
}

/** Revoga MGH de um OWNER específico (chamado pelo MENTOR_OWNER). */
export async function revokeMgHFromOwner(
  db: TenantDbClient,
  ctx: VerifiedTenantContext,
  ownerUserId: string,
): Promise<void> {
  await db.$transaction(async (tx) => {
    await tx.$queryRaw`SELECT set_config('app.current_tenant_id', ${ctx.tenantId}, true)`;
    await tx.toolGrant.updateMany({
      where: {
        ...tenantScopedWhere(ctx),
        userId: ownerUserId,
        toolKey: "MGH",
        active: true,
      },
      data: { active: false, updatedAt: new Date() },
    });
  });
}
