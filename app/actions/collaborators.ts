"use server";

import { assertMentorOwner } from "@/lib/actions/access";
import {
  COLLABORATOR_ACTION_ERROR,
  type CollaboratorActionState,
} from "@/lib/actions/collaborator-state";
import { requireVerifiedSession } from "@/lib/auth/session";
import {
  CollaboratorRecord,
  createOwner,
  createProfessional,
  grantMgHToOwner,
  grantMgHToProfessionals,
  listByRole,
  revokeMgHFromOwner,
  revokeMgHFromProfessionals,
} from "@/lib/db/collaborators";
import { getPrisma } from "@/lib/db/client";
import { OWNER_ROLE } from "@/lib/auth/collaborator";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const EmailSchema = z.object({
  email: z.string().trim().email().max(254),
});

function failure(): CollaboratorActionState {
  return { error: COLLABORATOR_ACTION_ERROR, temporaryPassword: null };
}

async function authorizeMentorOwner() {
  const verified = await requireVerifiedSession();
  assertMentorOwner(verified.context.role);
  return verified;
}

async function authorizeOwner() {
  const verified = await requireVerifiedSession();
  if (verified.context.role !== OWNER_ROLE) {
    throw new Error("FORBIDDEN");
  }
  return verified;
}

/** MENTOR_OWNER cria um novo OWNER com tenant próprio. */
export async function createOwnerAction(
  _state: CollaboratorActionState,
  formData: FormData,
): Promise<CollaboratorActionState> {
  const parsed = EmailSchema.safeParse({ email: formData.get("email") });
  if (!parsed.success) return failure();

  try {
    const { context } = await authorizeMentorOwner();
    const result = await createOwner(await getPrisma(), context, {
      email: parsed.data.email.toLowerCase(),
    });
    revalidatePath("/app/profissionais");
    return {
      error: null,
      temporaryPassword: result.temporaryPassword,
    };
  } catch {
    return failure();
  }
}

/** OWNER cria um novo PROFESSIONAL no seu workspace. */
export async function createProfessionalAction(
  _state: CollaboratorActionState,
  formData: FormData,
): Promise<CollaboratorActionState> {
  const parsed = EmailSchema.safeParse({ email: formData.get("email") });
  if (!parsed.success) return failure();

  try {
    const { context } = await authorizeOwner();
    const result = await createProfessional(await getPrisma(), context, {
      email: parsed.data.email.toLowerCase(),
      grantMgH: false,
    });
    revalidatePath("/app/profissionais");
    return {
      error: null,
      temporaryPassword: result.temporaryPassword,
    };
  } catch {
    return failure();
  }
}

/** MENTOR_OWNER concede MGH a um OWNER específico. */
export async function grantMgHToOwnerAction(
  _state: CollaboratorActionState,
  formData: FormData,
): Promise<CollaboratorActionState> {
  const parsed = EmailSchema.safeParse({ email: formData.get("email") });
  if (!parsed.success) return failure();

  try {
    const { context } = await authorizeMentorOwner();
    const owners = await listByRole(await getPrisma(), context, "OWNER");
    const owner = owners.find((o) => o.email === parsed.data.email.toLowerCase());
    if (!owner) return failure();

    await grantMgHToOwner(await getPrisma(), context, owner.id);
    revalidatePath("/app/profissionais");
    return { error: null, temporaryPassword: null };
  } catch {
    return failure();
  }
}

/** MENTOR_OWNER revoga MGH de um OWNER específico. */
export async function revokeMgHFromOwnerAction(
  _state: CollaboratorActionState,
  formData: FormData,
): Promise<CollaboratorActionState> {
  const parsed = EmailSchema.safeParse({ email: formData.get("email") });
  if (!parsed.success) return failure();

  try {
    const { context } = await authorizeMentorOwner();
    const owners = await listByRole(await getPrisma(), context, "OWNER");
    const owner = owners.find((o) => o.email === parsed.data.email.toLowerCase());
    if (!owner) return failure();

    await revokeMgHFromOwner(await getPrisma(), context, owner.id);
    revalidatePath("/app/profissionais");
    return { error: null, temporaryPassword: null };
  } catch {
    return failure();
  }
}

/** OWNER concede MGH a todos os PROFESSIONALs do seu workspace. */
export async function grantMgHToProfessionalsAction(
  _state: CollaboratorActionState,
  _formData: FormData,
): Promise<CollaboratorActionState> {
  try {
    const { context } = await authorizeOwner();
    await grantMgHToProfessionals(await getPrisma(), context);
    revalidatePath("/app/profissionais");
    return { error: null, temporaryPassword: null };
  } catch {
    return failure();
  }
}

/** OWNER revoga MGH de todos os PROFESSIONALs do seu workspace. */
export async function revokeMgHFromProfessionalsAction(
  _state: CollaboratorActionState,
  _formData: FormData,
): Promise<CollaboratorActionState> {
  try {
    const { context } = await authorizeOwner();
    await revokeMgHFromProfessionals(await getPrisma(), context);
    revalidatePath("/app/profissionais");
    return { error: null, temporaryPassword: null };
  } catch {
    return failure();
  }
}

/** Lista colaboradores visíveis ao papel da sessão. */
export async function listCollaboratorsAction(
  _state: CollaboratorActionState,
): Promise<CollaboratorActionState & { collaborators: CollaboratorRecord[] }> {
  try {
    const verified = await requireVerifiedSession();
    const ctx = verified.context;
    let role: "OWNER" | "PROFESSIONAL" | "MENTOR_OWNER";
    if (ctx.role === "MENTOR_OWNER") role = "OWNER";
    else if (ctx.role === "OWNER") role = "PROFESSIONAL";
    else throw new Error("FORBIDDEN");

    const collaborators = await listByRole(await getPrisma(), ctx, role);
    return { error: null, temporaryPassword: null, collaborators };
  } catch {
    return { error: COLLABORATOR_ACTION_ERROR, temporaryPassword: null, collaborators: [] };
  }
}
