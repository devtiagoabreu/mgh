"use client";

import { useId } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FEEDBACK_ITEMS } from "@/lib/canonical/instrument";

type FeedbackPanelProps = {
  answers: Record<string, string>;
  details: Record<string, string>;
  onAnswer: (id: string, value: string) => void;
  onDetail: (id: string, value: string) => void;
};

/** Feedback metodológico do participante — não entra no score. */
export function FeedbackPanel({
  answers,
  details,
  onAnswer,
  onDetail,
}: FeedbackPanelProps) {
  const titleId = useId();

  return (
    <Card>
      <CardHeader>
        <CardTitle id={titleId}>Feedback</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {FEEDBACK_ITEMS.map((item, index) => {
          const legendId = `${titleId}-${item.id}`;
          const detailId = `${titleId}-${item.id}-detail`;
          return (
            <fieldset key={item.id} className="mgh-fieldset">
              <legend className="mgh-legend" id={legendId}>
                {item.question}
              </legend>
              <div className="mgh-choice-list mgh-choice-list--inline">
                {item.options.map((option) => (
                  <label
                    key={option}
                    className={`mgh-choice mgh-choice--compact ${
                      answers[item.id] === option ? "mgh-choice--selected" : ""
                    }`}
                  >
                    <input
                      className="mgh-choice__input"
                      type="radio"
                      name={`mgh-feedback-${item.id}`}
                      value={option}
                      checked={answers[item.id] === option}
                      onChange={() => onAnswer(item.id, option)}
                      aria-labelledby={legendId}
                    />
                    <span className="mgh-choice__text">{option}</span>
                  </label>
                ))}
              </div>
              {"detailLabel" in item && answers[item.id] === "Sim" ? (
                <div className="mgh-feedback-detail space-y-1">
                  <Label htmlFor={detailId}>
                    {item.detailLabel}
                  </Label>
                  <Input
                    id={detailId}
                    type="text"
                    value={details[item.id] ?? ""}
                    onChange={(event) => onDetail(item.id, event.target.value)}
                  />
                </div>
              ) : null}
              {index === FEEDBACK_ITEMS.length - 1 ? (
                <p className="mgh-note">
                  Essa última pergunta não é detector de mentira. Serve para
                  estudar desejabilidade percebida dos itens.
                </p>
              ) : null}
            </fieldset>
          );
        })}
        <p className="mgh-note">Não entra no cálculo.</p>
      </CardContent>
    </Card>
  );
}
