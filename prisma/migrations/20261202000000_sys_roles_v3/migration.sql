-- Altera enum PhaseARole para o modelo PROD-SYS-001 v0.1:
-- PLATFORM_ADMIN e MENTEE são revogados; MENTOR_OWNER, OWNER, PROFESSIONAL permanecem.
-- Dados incompatíveis (roles revogados) são removidos antes da mudança de tipo.

DELETE FROM public."tenant_memberships"
WHERE "role" NOT IN ('MENTOR_OWNER');

CREATE TYPE "PhaseARoleV2" AS ENUM ('MENTOR_OWNER', 'OWNER', 'PROFESSIONAL');

ALTER TABLE public."tenant_memberships"
  ALTER COLUMN "role" TYPE "PhaseARoleV2"
  USING "role"::text::"PhaseARoleV2";

DROP TYPE public."PhaseARole";

ALTER TYPE public."PhaseARoleV2" RENAME TO "PhaseARole";
