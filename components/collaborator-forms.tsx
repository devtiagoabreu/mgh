"use client";

import { useActionState } from "react";
import {
  createOwnerAction,
  createProfessionalAction,
  grantMgHToOwnerAction,
  grantMgHToProfessionalsAction,
  revokeMgHFromOwnerAction,
  revokeMgHFromProfessionalsAction,
} from "../app/actions/collaborators";
import { TEMPORARY_PASSWORD_NOTICE } from "../lib/auth/collaborator";
import {
  INITIAL_COLLABORATOR_ACTION_STATE,
  type CollaboratorActionState,
} from "../lib/actions/collaborator-state";

type Action = (
  state: CollaboratorActionState,
  formData: FormData,
) => Promise<CollaboratorActionState>;

function EmailForm({
  action,
  label,
  secondary = false,
}: {
  readonly action: Action;
  readonly label: string;
  readonly secondary?: boolean;
}) {
  const [state, formAction, pending] = useActionState(
    action,
    INITIAL_COLLABORATOR_ACTION_STATE,
  );
  return (
    <form action={formAction} className="mgh-login-form">
      <div className="mgh-field">
        <label className="mgh-label" htmlFor="mgh-collaborator-email">
          E-mail
        </label>
        <input
          id="mgh-collaborator-email"
          name="email"
          type="email"
          className="mgh-input"
          autoComplete="off"
          maxLength={254}
          required
        />
      </div>
      {state.error ? (
        <p className="mgh-field-error" role="alert">{state.error}</p>
      ) : null}
      {state.temporaryPassword ? (
        <div className="mgh-callout" role="status">
          <p>{TEMPORARY_PASSWORD_NOTICE}</p>
          <code className="mgh-temporary-password">
            {state.temporaryPassword}
          </code>
        </div>
      ) : null}
      <button className="mgh-button" type="submit" disabled={pending}>
        {pending ? "Cadastrando…" : label}
      </button>
    </form>
  );
}

function BulkGrantForm({
  action,
  label,
  secondary = false,
}: {
  readonly action: Action;
  readonly label: string;
  readonly secondary?: boolean;
}) {
  const [state, formAction, pending] = useActionState(
    action,
    INITIAL_COLLABORATOR_ACTION_STATE,
  );
  return (
    <form action={formAction} className="mgh-inline-form">
      {state.error ? (
        <p className="mgh-field-error" role="alert">{state.error}</p>
      ) : null}
      <button
        className={secondary ? "mgh-button mgh-button--secondary" : "mgh-button"}
        type="submit"
        disabled={pending}
      >
        {pending ? "Aguarde…" : label}
      </button>
    </form>
  );
}

/** Cadastro e concessão de ferramentas no workspace. O conteúdo muda conforme o papel. */
export function CollaboratorForms({
  role,
  collaborators,
}: {
  readonly role: "MENTOR_OWNER" | "OWNER" | "PROFESSIONAL";
  readonly collaborators: { id: string; email: string; role: string }[];
}) {
  if (role === "MENTOR_OWNER") {
    return (
      <section className="mgh-card" aria-labelledby="mgh-owners-title">
        <h2 id="mgh-owners-title" className="mgh-heading-2">
          Clientes (OWNERs)
        </h2>
        <p className="mgh-copy mgh-copy--muted">
          Cada cliente recebe um tenant próprio. Você concede o MGH a ele e ele
          cadastra seus profissionais.
        </p>
        <EmailForm
          action={createOwnerAction}
          label="Cadastrar cliente (OWNER)"
        />
        <div className="mgh-actions">
          <BulkGrantForm
            action={grantMgHToOwnerAction}
            label="Conceder MGH ao cliente"
          />
          <BulkGrantForm
            action={revokeMgHFromOwnerAction}
            label="Revogar MGH do cliente"
            secondary
          />
        </div>
        <h3 className="mgh-heading-3">Clientes cadastrados</h3>
        {collaborators.length === 0 ? (
          <p className="mgh-copy mgh-copy--muted">
            Nenhum cliente cadastrado.
          </p>
        ) : (
          <ul className="mgh-list">
            {collaborators.map((item) => (
              <li key={item.id}>{item.email}</li>
            ))}
          </ul>
        )}
      </section>
    );
  }

  if (role === "OWNER") {
    return (
      <section className="mgh-card" aria-labelledby="mgh-professionals-title">
        <h2 id="mgh-professionals-title" className="mgh-heading-2">
          Profissionais
        </h2>
        <p className="mgh-copy mgh-copy--muted">
          Cadastre os profissionais do seu workspace e conceda o acesso ao
          MGH a eles.
        </p>
        <EmailForm
          action={createProfessionalAction}
          label="Cadastrar profissional"
        />
        <div className="mgh-actions">
          <BulkGrantForm
            action={grantMgHToProfessionalsAction}
            label="Conceder MGH a todos os profissionais"
          />
          <BulkGrantForm
            action={revokeMgHFromProfessionalsAction}
            label="Revogar MGH de todos"
            secondary
          />
        </div>
        <h3 className="mgh-heading-3">Profissionais cadastrados</h3>
        {collaborators.length === 0 ? (
          <p className="mgh-copy mgh-copy--muted">
            Nenhum profissional cadastrado.
          </p>
        ) : (
          <ul className="mgh-list">
            {collaborators.map((item) => (
              <li key={item.id}>{item.email}</li>
            ))}
          </ul>
        )}
      </section>
    );
  }

  // PROFESSIONAL não acessa esta página (bloqueado no servidor).
  return null;
}
