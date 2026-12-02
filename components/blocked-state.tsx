import type { ReactNode } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type BlockedStateProps = {
  /** Razão em nível de interface — nunca redação de consentimento. */
  reason?: ReactNode;
};

/**
 * Bloqueio de acesso: também é `role="alert"`, mas não oferece "tentar de novo"
 * — a distinção visual é a borda de cautela e a ausência de ação automática.
 */
export function BlockedState({ reason }: BlockedStateProps) {
  return (
    <Card role="alert" aria-labelledby="mgh-blocked-title">
      <CardHeader>
        <CardTitle id="mgh-blocked-title">Acesso indisponível</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <p className="mgh-copy">
          {reason ?? "Acesso indisponível nesta demonstração estrutural."}
        </p>
        <p className="mgh-note">Nenhuma resposta foi registrada.</p>
      </CardContent>
    </Card>
  );
}
