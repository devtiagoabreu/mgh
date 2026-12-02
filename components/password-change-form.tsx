"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { changePasswordAction } from "@/app/actions/password";
import { INITIAL_PASSWORD_CHANGE_STATE } from "@/lib/auth/password-change-state";
import { PASSWORD_MAX_LENGTH } from "@/lib/auth/password-limits";

/** Formulário fora do workspace para destravar o acesso após senha temporária. */
export function PasswordChangeForm() {
  const [state, formAction, pending] = useActionState(
    changePasswordAction,
    INITIAL_PASSWORD_CHANGE_STATE,
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle id="mgh-password-change-title">Trocar senha</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-text-muted mb-4">
          Defina uma nova senha para continuar. Nenhuma senha é exibida ou
          registrada nesta tela.
        </p>
        <form action={formAction} className="space-y-4">
          <div className="space-y-1">
            <Label htmlFor="mgh-password-current">Senha atual</Label>
            <Input
              id="mgh-password-current"
              name="currentPassword"
              type="password"
              autoComplete="current-password"
              maxLength={PASSWORD_MAX_LENGTH}
              required
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="mgh-password-new">Nova senha</Label>
            <Input
              id="mgh-password-new"
              name="newPassword"
              type="password"
              autoComplete="new-password"
              maxLength={PASSWORD_MAX_LENGTH}
              required
            />
          </div>
          {state.error ? (
            <p className="text-sm text-destructive-fg" role="alert">
              {state.error}
            </p>
          ) : null}
          <Button type="submit" disabled={pending} className="w-full">
            {pending ? "Alterando…" : "Alterar senha"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
