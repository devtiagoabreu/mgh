"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Info } from "lucide-react";
import { INFO_TOPICS, type InfoTopicKey } from "./structural-copy";

type InfoButtonProps = {
  topic: InfoTopicKey;
  onOpen: (topic: InfoTopicKey, trigger: HTMLButtonElement | null) => void;
};

/**
 * Gatilho iconográfico "i" de um tópico explicativo. O nome acessível vem do
 * tópico (texto oculto visualmente) e a referência ao gatilho volta ao modal
 * para o retorno de foco. O ícone é decorativo e não participa do nome.
 */
export function InfoButton({ topic, onOpen }: InfoButtonProps) {
  const ref = React.useRef<HTMLButtonElement>(null);
  const info = INFO_TOPICS[topic];

  return (
    <Button
      ref={ref}
      type="button"
      variant="ghost"
      size="icon"
      title={info.label}
      aria-label={info.label}
      onClick={() => onOpen(topic, ref.current)}
    >
      <Info size={18} />
    </Button>
  );
}
