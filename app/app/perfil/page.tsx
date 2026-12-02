import { logoutAction } from "@/app/actions/auth";
import { AppearanceSelector } from "@/components/appearance-selector";
import { parseStoredPreference } from "@/lib/appearance/preference";
import { requireVerifiedSession } from "@/lib/auth/session";
import { getPrisma } from "@/lib/db/client";
import { findUserAppearancePreference } from "@/lib/db/repositories";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Perfil — MGH — Fase A",
};

/** Superfície autenticada de preferências. Nenhum dado do instrumento aqui. */
export default async function ProfilePage() {
  const { session, context } = await requireVerifiedSession();
  const email = session.user?.email;
  if (!email) redirect("/login");

  const user = await findUserAppearancePreference(await getPrisma(), context);
  const stored = (user as { appearancePreference?: unknown } | null)
    ?.appearancePreference;

  return (
    <Card className="mgh-shell">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <p className="mgh-kicker">MGH — Pilot Core</p>
            <CardTitle className="mgh-heading-1">Perfil</CardTitle>
          </div>
          <div className="mgh-actions">
            <Link href="/app/mgh" className="mgh-link">
              <Button variant="ghost" size="sm">Voltar ao instrumento</Button>
            </Link>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="mgh-header__session">
          <span className="mgh-kicker">{email}</span>
          <form action={logoutAction}>
            <Button type="submit" variant="ghost">
              Encerrar sessão
            </Button>
          </form>
        </div>
        <AppearanceSelector preference={parseStoredPreference(stored)} />
      </CardContent>
    </Card>
  );
}
