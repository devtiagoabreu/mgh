import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type ErrorStateProps = {
  onRetry: () => void;
};

/**
 * Falha recuperável que impede o avanço: `role="alert"` + ação explícita.
 * A mensagem não afirma que algo foi salvo.
 */
export function ErrorState({ onRetry }: ErrorStateProps) {
  return (
    <Card role="alert" aria-labelledby="mgh-error-title">
      <CardHeader>
        <CardTitle id="mgh-error-title">Não foi possível carregar</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="mgh-copy">
          Nenhuma resposta foi registrada. Você pode tentar novamente.
        </p>
        <Button type="button" variant="secondary" onClick={onRetry}>
          Tentar novamente
        </Button>
      </CardContent>
    </Card>
  );
}
