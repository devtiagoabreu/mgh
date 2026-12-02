import {
  OPENING_BUTTON,
  OPENING_INSTRUCTIONS,
  OPENING_TITLE,
} from "@/lib/canonical/instrument";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

/** TELA 0 — boas-vindas: texto metodológico congelado (item 34 do handoff). */
export function OpeningPanel({ onStart }: { onStart: () => void }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle id="mgh-opening-title">{OPENING_TITLE}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {OPENING_INSTRUCTIONS.map((paragraph) => (
          <p key={paragraph} className="mgh-copy">
            {paragraph}
          </p>
        ))}
        <Button type="button" onClick={onStart}>
          {OPENING_BUTTON}
        </Button>
      </CardContent>
    </Card>
  );
}
