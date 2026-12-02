import type { RefObject } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  FINAL_BUTTON,
  FINAL_TEXT,
  FINAL_TITLE,
} from "@/lib/canonical/instrument";

type NeutralConfirmationProps = {
  buttonRef: RefObject<HTMLButtonElement | null>;
  onFinish: () => void;
};

/** Encerramento literal: sem parabéns, sem relatório e sem score. */
export function NeutralConfirmation({
  buttonRef,
  onFinish,
}: NeutralConfirmationProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle id="mgh-confirmation-title">{FINAL_TITLE}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {FINAL_TEXT.map((paragraph) => (
          <p key={paragraph} className="mgh-copy">
            {paragraph}
          </p>
        ))}
        <Button
          ref={buttonRef}
          type="button"
          onClick={onFinish}
        >
          {FINAL_BUTTON}
        </Button>
      </CardContent>
    </Card>
  );
}
