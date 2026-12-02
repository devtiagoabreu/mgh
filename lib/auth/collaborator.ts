import type { PhaseARole } from "./roles";

/** Papel de quem é cadastrado dentro de um workspace de OWNER. */
export const PROFESSIONAL_ROLE: PhaseARole = "PROFESSIONAL";

/** Papel de cliente com tenant próprio. */
export const OWNER_ROLE: PhaseARole = "OWNER";

/** MENSAGEM UI: não é texto canônico do instrumento. */
export const TEMPORARY_PASSWORD_NOTICE =
  "Guarde esta senha temporária: ela será exibida apenas agora e deverá ser trocada no primeiro acesso.";
