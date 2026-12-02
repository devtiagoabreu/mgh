import {
  POST_SCENARIO_TEXT,
  POST_SCENARIO_TITLE,
} from "@/lib/canonical/instrument";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

/** Transição literal entre o cenário 48 e o registro reflexivo. */
export function TransitionPanel({ onContinue }: { onContinue: () => void }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle id="mgh-transition-title">{POST_SCENARIO_TITLE}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {POST_SCENARIO_TEXT.map((paragraph) => (
          <p key={paragraph} className="mgh-copy">
            {paragraph}
          </p>
        ))}
        <Button type="button" onClick={onContinue}>
          Continuar
        </Button>
      </CardContent>
    </Card>
  );
}
