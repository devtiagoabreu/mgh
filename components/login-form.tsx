"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { loginAction } from "@/app/actions/auth";
import { INITIAL_LOGIN_STATE } from "@/lib/auth/login-state";

/** Formulário de acesso. A credencial vive só no registro de autenticação. */
export function LoginForm() {
  const [state, formAction, pending] = useActionState(
    loginAction,
    INITIAL_LOGIN_STATE,
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle id="mgh-login-title">Entrar</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-text-muted mb-4">
          O instrumento fica disponível somente após o acesso.
        </p>
        <form action={formAction} className="space-y-4">
          <div className="space-y-1">
            <Label htmlFor="mgh-login-email">E-mail</Label>
            <Input
              id="mgh-login-email"
              name="email"
              type="email"
              autoComplete="email"
              maxLength={254}
              required
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="mgh-login-password">Senha</Label>
            <Input
              id="mgh-login-password"
              name="password"
              type="password"
              autoComplete="current-password"
              maxLength={128}
              required
            />
          </div>
          {state.error ? (
            <p className="text-sm text-destructive-fg" role="alert">
              {state.error}
            </p>
          ) : null}
          <Button type="submit" disabled={pending} className="w-full">
            {pending ? "Entrando…" : "Entrar"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
