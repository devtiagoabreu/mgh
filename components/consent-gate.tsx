"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  CONSENT_BUTTON,
  CONSENT_CHECKBOXES,
  CONSENT_DECLINE,
  CONSENT_STATEMENT,
} from "@/lib/canonical/instrument";
import type { ConsentDecision } from "./structural-copy";

type ConsentGateProps = {
  onDecision: (decision: ConsentDecision) => void;
  info?: ReactNode;
};

/**
 * Consentimento: texto metodológico literal de docs/002. Não é a redação
 * jurídica final. Nenhuma caixa vem marcada; recusar não registra resposta.
 */
export function ConsentGate({ onDecision, info }: ConsentGateProps) {
  const [accepted, setAccepted] = useState<boolean[]>(() =>
    CONSENT_CHECKBOXES.map(() => false),
  );
  const inputs = useRef<Array<HTMLInputElement | null>>([]);
  const allAccepted = accepted.every(Boolean);
  const statementId = useId();

  /**
   * Um clique antes da hidratação altera o DOM, mas não o estado React: o
   * botão ficaria desabilitado com as caixas visivelmente marcadas. Ao montar,
   * o estado passa a refletir o que o navegador já está exibindo.
   */
  useEffect(() => {
    const fromDom = CONSENT_CHECKBOXES.map(
      (_, index) => inputs.current[index]?.checked ?? false,
    );
    setAccepted((current) =>
      current.every((value, index) => value === fromDom[index])
        ? current
        : fromDom,
    );
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fromDom = CONSENT_CHECKBOXES.map(
      (_, index) => inputs.current[index]?.checked ?? false,
    );
    setAccepted(fromDom);
    if (!fromDom.every(Boolean)) {
      return;
    }
    onDecision("accept");
  }

  return (
    <Card>
      <form onSubmit={handleSubmit} className="space-y-4">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle id="mgh-consent-title">Consentimento</CardTitle>
            {info}
          </div>
        </CardHeader>
        <CardContent className="space-y-2">
          <p id={statementId} className="mgh-copy">
            {CONSENT_STATEMENT}
          </p>
          <p className="mgh-note">
            Texto metodológico do piloto. A redação jurídica final e o aviso de
            privacidade ainda dependem de revisão.
          </p>

          <div className="space-y-2">
            {CONSENT_CHECKBOXES.map((label, index) => (
              <label key={label} className="mgh-choice flex items-center gap-2 cursor-pointer select-none p-2 rounded-card hover:bg-surface-sunken transition-colors">
                <input
                  ref={(element) => {
                    inputs.current[index] = element;
                  }}
                  className="mgh-choice__input"
                  type="checkbox"
                  checked={accepted[index]}
                  onChange={(event) => {
                    const next = [...accepted];
                    next[index] = event.target.checked;
                    setAccepted(next);
                  }}
                  aria-describedby={statementId}
                />
                <span className="mgh-choice__text">{label}</span>
              </label>
            ))}
          </div>
        </CardContent>

        <div className="mgh-actions flex gap-2">
          <Button type="submit" disabled={!allAccepted}>
            {CONSENT_BUTTON}
          </Button>
          <Button
            type="button"
            variant="secondary"
            onClick={() => onDecision("decline")}
          >
            {CONSENT_DECLINE}
          </Button>
        </div>
      </form>
    </Card>
  );
}
