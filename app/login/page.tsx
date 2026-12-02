import type { Metadata } from "next";
import { LoginForm } from "@/components/login-form";
import { GoogleSignInButton } from "@/components/google-signin-button";

export const metadata: Metadata = {
  title: "Sala de Comando — Acesso",
  description: "Entrar na Sala de Comando do Mapa de Governo Humano",
};

export default function LoginPage() {
  return (
    <div className="mgh-login-page">
      <div className="mgh-login-background">
        <div className="mgh-login-glow-1" />
        <div className="mgh-login-glow-2" />
        <div className="mgh-login-glow-3" />
      </div>

      <main className="mgh-login-main" id="mgh-conteudo" tabIndex={-1}>
        <div className="mgh-login-card">
          <div className="mgh-login-brand">
            <div className="mgh-login-brand-icon" aria-hidden="true">
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
            <div>
              <p className="mgh-login-kicker">Sala de Comando</p>
              <h1 className="mgh-login-title">Mapa de Governo Humano</h1>
            </div>
          </div>

          <LoginForm />

          <div className="mgh-login-divider">
            <span>ou continue com</span>
          </div>

          <div className="mgh-login-social">
            <GoogleSignInButton className="mgh-login-google-btn" />
          </div>

          <p className="mgh-login-footer">
            Acesso restrito a usuários cadastrados no workspace.
          </p>
        </div>
      </main>
    </div>
  );
}
