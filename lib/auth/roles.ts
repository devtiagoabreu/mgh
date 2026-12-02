/**
 * Matriz de papéis do sistema (PROD-SYS-001 v0.1).
 *
 * Apenas três papéis existem: MENTOR_OWNER (dono/admin do sistema),
 * OWNER (cliente) e PROFESSIONAL (usuário do workspace do OWNER).
 * PLATFORM_ADMIN e MENTEE foram revogados. MENTOR_ASSISTANT está DEFERIDO
 * e não existe nesta fase.
 */
export const PHASE_A_ROLES = Object.freeze({
  MENTOR_OWNER: "MENTOR_OWNER",
  OWNER: "OWNER",
  PROFESSIONAL: "PROFESSIONAL",
} as const);

export type PhaseARole =
  (typeof PHASE_A_ROLES)[keyof typeof PHASE_A_ROLES];

export const DEFERRED_ROLES = Object.freeze({
  MENTOR_ASSISTANT: "DEFERIDO",
} as const);

const ROLE_SET: ReadonlySet<string> = new Set(Object.values(PHASE_A_ROLES));

export function isPhaseARole(value: unknown): value is PhaseARole {
  return typeof value === "string" && ROLE_SET.has(value);
}

export function assertPhaseARole(value: unknown): PhaseARole {
  if (!isPhaseARole(value)) {
    throw new Error("FORBIDDEN_ROLE");
  }
  return value;
}
