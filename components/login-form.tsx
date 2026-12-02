"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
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
    <form action={formAction} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="mgh-login-email">E-mail</Label>
        <Input
          id="mgh-login-email"
          name="email"
          type="email"
          autoComplete="email"
          maxLength={254}
          required
          placeholder="seu@email.com"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="mgh-login-password">Senha</Label>
        <Input
          id="mgh-login-password"
          name="password"
          type="password"
          autoComplete="current-password"
          maxLength={128}
          required
          placeholder="••••••••"
        />
      </div>

      {state.error ? (
        <p className="text-sm text-destructive-fg bg-destructive-bg/50 px-3 py-2 rounded-control border border-destructive-border" role="alert">
          {state.error}
        </p>
      ) : null}

      <Button type="submit" disabled={pending} className="w-full">
        {pending ? "Entrando…" : "Entrar com senha"}
      </Button>

      <p className="text-xs text-text-muted text-center">
        Nenhuma credencial é armazenada neste navegador.
      </p>
    </form>
  );
}
