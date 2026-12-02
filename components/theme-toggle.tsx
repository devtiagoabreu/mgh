"use client";

import { setAppearanceAction } from "@/app/actions/appearance";
import { Button } from "@/components/ui/button";
import {
  applyAppearanceAttributes,
  type AppearancePreference,
} from "@/lib/appearance/preference";
import { useEffect, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

function subscribe(onStoreChange: () => void) {
  const observer = new MutationObserver(onStoreChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme", "data-ds"],
  });
  return () => observer.disconnect();
}

function getSnapshot() {
  return document.documentElement.dataset.theme === "dark";
}

/**
 * Alterna o tema e persiste a escolha via Server Action. O cookie-espelho é
 * gravado no servidor; aqui a mudança é aplicada na hora para não esperar o
 * arredondamento da rede. A fonte autoritativa continua sendo o `User`.
 */
export function ThemeToggle({
  preference,
}: {
  preference: AppearancePreference | null;
}) {
  const isDark = useSyncExternalStore(
    subscribe,
    getSnapshot,
    () => preference === "DARK",
  );
  const label = isDark ? "Ativar modo claro" : "Ativar modo escuro";

  // Após a revalidação, reconcilia o DOM com a fonte autoritativa.
  // Sem preferência salva, mantém a decisão do script de boot (sistema).
  useEffect(() => {
    if (preference === null) return;
    const target = preference === "DARK" ? "dark" : "light";
    if (document.documentElement.dataset.theme !== target) {
      applyAppearanceAttributes(target);
    }
  }, [preference]);

  function toggle() {
    const next = isDark ? "light" : "dark";
    applyAppearanceAttributes(next);
    const formData = new FormData();
    formData.set("appearance", next.toUpperCase());
    void setAppearanceAction(formData);
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={toggle}
      title={label}
      aria-label={label}
    >
      {isDark ? <Sun size={18} /> : <Moon size={18} />}
    </Button>
  );
}
