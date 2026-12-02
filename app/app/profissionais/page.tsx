import { CollaboratorForms } from "@/components/collaborator-forms";
import { requireVerifiedSession } from "@/lib/auth/session";
import { getPrisma } from "@/lib/db/client";
import { listByRole } from "@/lib/db/collaborators";
import { PROFESSIONAL_ROLE } from "@/lib/auth/collaborator";
import type { Metadata } from "next";
import Link from "next/link";
import { forbidden } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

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
    <Card className="mgh-shell">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <p className="mgh-kicker">MGH — Pilot Core</p>
            <CardTitle className="mgh-heading-1">
              {isMentorOwner ? "Clientes (OWNERs)" : "Profissionais"}
            </CardTitle>
          </div>
          <Link href="/app" className="mgh-link">
            <Button variant="ghost" size="sm">Visão geral</Button>
          </Link>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <CollaboratorForms
          role={isMentorOwner ? "MENTOR_OWNER" : "OWNER"}
          collaborators={collaborators}
        />
      </CardContent>
    </Card>
  );
}
