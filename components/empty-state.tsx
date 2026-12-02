import type { ReactNode } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type EmptyStateProps = {
  action?: ReactNode;
};

/** Vazio: borda tracejada e texto sintético; distinto de erro e bloqueio. */
export function EmptyState({ action }: EmptyStateProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle id="mgh-empty-title">Nada para mostrar</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <p className="mgh-copy">
          Estado estrutural sem conteúdo. Nenhuma resposta do instrumento é
          exibida aqui.
        </p>
        {action}
      </CardContent>
    </Card>
  );
}
