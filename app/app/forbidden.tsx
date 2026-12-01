import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Acesso negado — MGH — Fase A",
};

/**
 * Resposta 403 do segmento autenticado. Mantém a casca do workspace e não
 * revela quais dados existem na rota protegida.
 */
export default function WorkspaceForbidden() {
  return (
    <div className="mgh-shell">
      <main id="mgh-conteudo" className="mgh-main" tabIndex={-1}>
        <section className="mgh-card" aria-labelledby="mgh-forbidden-title">
          <p className="mgh-kicker">Acesso restrito</p>
          <h1 id="mgh-forbidden-title" className="mgh-heading-1">
            Acesso negado
          </h1>
          <p className="mgh-copy">
            Sua conta não tem permissão para abrir esta área deste workspace.
          </p>
          <div className="mgh-actions">
            <Link className="mgh-button" href="/app">
              Voltar para a visão geral
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
