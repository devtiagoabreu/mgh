import {
  PRE_INSTRUCTIONS,
  PRE_INSTRUCTIONS_BUTTON,
  PRE_INSTRUCTIONS_TITLE,
} from "@/lib/canonical/instrument";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

/** P-04 — instruções antes dos cenários (08-data-model-e-prototipo.md). */
export function PreInstructions({ onStart }: { onStart: () => void }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle id="mgh-pre-title">{PRE_INSTRUCTIONS_TITLE}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {PRE_INSTRUCTIONS.map((paragraph) => (
          <p key={paragraph} className="mgh-copy">
            {paragraph}
          </p>
        ))}
        <Button type="button" onClick={onStart}>
          {PRE_INSTRUCTIONS_BUTTON}
        </Button>
      </CardContent>
    </Card>
  );
}
