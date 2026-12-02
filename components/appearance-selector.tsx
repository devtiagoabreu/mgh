"use client";

import { setAppearanceAction } from "@/app/actions/appearance";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroupItem } from "@/components/ui/radio-group";
import {
  applyAppearanceAttributes,
  type AppearanceChoice,
  type AppearancePreference,
} from "@/lib/appearance/preference";

const OPTIONS: ReadonlyArray<{
  value: AppearanceChoice;
  label: string;
  help: string;
}> = [
  {
    value: "LIGHT",
    label: "Claro",
    help: "Superfície clara da Fase A.",
  },
  {
    value: "DARK",
    label: "Escuro",
    help: "Superfície escura com o MGH Design System v1.0.",
  },
  {
    value: "SYSTEM",
    label: "Seguir o sistema",
    help: "Usa a configuração de cor do dispositivo.",
  },
];

function resolvedSystemTheme(): "light" | "dark" {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

/**
 * Seletor completo de aparência. O `User` continua sendo a fonte
 * autoritativa; aqui a escolha é apenas aplicada na hora e enviada ao servidor
 * pelo próprio formulário. Nenhum dado do instrumento é lido ou gravado.
 */
export function AppearanceSelector({
  preference,
}: {
  preference: AppearancePreference | null;
}) {
  function choose(choice: AppearanceChoice) {
    applyAppearanceAttributes(
      choice === "SYSTEM"
        ? resolvedSystemTheme()
        : choice === "DARK"
          ? "dark"
          : "light",
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Aparência</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-text-muted mb-4">
          A escolha é aplicada imediatamente e salva quando você confirma.
        </p>
        <form action={setAppearanceAction}>
          <fieldset className="border-none p-0 mb-4">
            <legend className="font-medium text-text">Tema</legend>
            <div className="space-y-2">
              {OPTIONS.map((option) => (
                <label key={option.value} className="flex items-center gap-2 cursor-pointer select-none p-2 rounded-card hover:bg-surface-sunken transition-colors">
                  <RadioGroupItem
                    value={option.value}
                    defaultChecked={
                      (preference ?? "SYSTEM") === option.value
                    }
                    onChange={() => choose(option.value)}
                  />
                  <span className="text-sm text-text">
                    {option.label} — {option.help}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="flex justify-end">
            <Button type="submit">Salvar aparência</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
