import { COMPLETED_TEXT, COMPLETED_TITLE } from "@/lib/canonical/instrument";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

/**
 * P-14 — Tela final (08:1893-1909). Encerramento sem resultado, score ou
 * perfil. O botão de reinício é apenas controle da demonstração.
 */
export function CompletionPanel({ onRestart }: { onRestart: () => void }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle id="mgh-completed-title">{COMPLETED_TITLE}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {COMPLETED_TEXT.map((paragraph) => (
          <p key={paragraph} className="mgh-copy">
            {paragraph}
          </p>
        ))}
        <Button type="button" variant="secondary" onClick={onRestart}>
          Reiniciar demonstração
        </Button>
      </CardContent>
    </Card>
  );
}
