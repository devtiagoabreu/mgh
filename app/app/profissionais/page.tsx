import { CollaboratorForms } from "@/components/collaborator-forms";
import { requireVerifiedSession } from "@/lib/auth/session";
import { getPrisma } from "@/lib/db/client";
import { listByRole } from "@/lib/db/collaborators";
import { PROFESSIONAL_ROLE } from "@/lib/auth/collaborator";
import type { Metadata } from "next";
import Link from "next/link";
import { forbidden } from "next/navigation";

export const metadata: Metadata = {
  title: "Profissionais — MGH — Fase A",
};

/**
 * Administração de colaboradores e concessões de ferramentas.
 * - MENTOR_OWNER: gerencia OWNERs (clientes) e concede MGH a eles.
 * - OWNER: gerencia PROFESSIONALs do seu workspace e concede MGH a eles.
 * - PROFESSIONAL: acesso negado (403).
 */
export default async function CollaboratorsPage() {
  const { context } = await requireVerifiedSession();

  if (context.role === PROFESSIONAL_ROLE) forbidden();

  const isMentorOwner = context.role === "MENTOR_OWNER";
  const listRole = isMentorOwner ? "OWNER" : PROFESSIONAL_ROLE;

  const collaborators = await listByRole(await getPrisma(), context, listRole);

  return (
    <div className="mgh-shell">
      <header className="mgh-header">
        <div className="mgh-header__brand">
          <p className="mgh-kicker">MGH — Pilot Core</p>
          <h1 className="mgh-heading-1">
            {isMentorOwner ? "Clientes (OWNERs)" : "Profissionais"}
          </h1>
        </div>
        <Link className="mgh-link" href="/app">
          Visão geral
        </Link>
      </header>
      <main id="mgh-conteudo" className="mgh-main" tabIndex={-1}>
        <CollaboratorForms
          role={isMentorOwner ? "MENTOR_OWNER" : "OWNER"}
          collaborators={collaborators}
        />
      </main>
    </div>
  );
}
