---
name: guia-papeis-e-cadastros
description: Relação entre os cadastros do workspace, significado de cada papel da Fase A e exemplos concretos de uso no site
source: PROD-TEN-001 v0.2 (canônico), schema Prisma, RBAC/DAL do código e inspeção somente-leitura dos bancos local e Neon
version: 1.0
status: VALIDADO
verified: 2026-12-01
classification: CONFIDENTIAL - METHODOLOGY IP
canonical: false
derived_from:
  - docs/002/decisoes/01-saas-multitenant-mentor-mentorados.md
  - prisma/schema.prisma
  - lib/auth/roles.ts
  - lib/auth/identity.ts
  - lib/actions/access.ts
  - lib/tools/access.ts
  - app/app/layout.tsx
  - app/app/profissionais/page.tsx
---

# Guia — Papéis e cadastros do workspace (Fase A)

> Documento **derivado** (`canonical: false`). Ele resume o que a decisão
> canônica `PROD-TEN-001` define e o que o código e os bancos exibem hoje.
> Não altera metodologia, textos canônicos, IDs, SELF, consentimento, Privacy
> Notice, versões, gates nem regra de score. **Senhas, hashes, tokens e URLs
> não aparecem aqui.**

## 1. Como os cadastros se relacionam

Cadeia de vínculos, do workspace até o login:

1. **`tenants`** — o workspace do mentor ou programa de mentoria.
2. **`users`** — identidade técnica sem PII; sempre pertence a um tenant.
3. **`tenant_memberships`** — vínculo `usuário ↔ tenant` com o papel
   (`PhaseARole`: `PLATFORM_ADMIN`, `MENTOR_OWNER`, `MENTEE`).
4. **`auth_credentials`** — login **global** (e-mail + hash scrypt), com ponte
   para `user_id` e `tenant_id`. Não tem RLS porque é consultado *antes* da
   sessão existir; nunca é critério de isolamento.
5. **`tool_grants`** — concessão **tenant-scoped** de instrumento. Hoje a
   allowlist contém apenas `MGH`.
6. **`cohorts` + `cohort_members`** — agrupamento sintético `usuário ↔ coorte`.
7. **`tenant_plans`** — plano técnico do workspace (`SYNTHETIC_PILOT`), sem
   cobrança (cobrança está no Parking Lot congelado).

Regra que governa tudo: **permissão = papel (`role`) AND tenant AND grant do
instrumento**. Papel sem tenant é inútil; tenant sem grant não abre o
instrumento.

Fluxo de login em `lib/auth/identity.ts`: e-mail → conferência da senha →
somente então leitura da associação tenant-scoped com RLS ativo. Nenhum dado
de request escolhe o tenant.

## 2. Tabela única — cadastros, papéis e exemplos no site

| Cadastro (login) | Tenant | Papel | O que o papel significa (PROD-TEN-001) | Grant de instrumento | Coorte / plano | Vínculos no banco | Onde o papel aparece no site (exemplos) | Acesso verificado em 01/12/2026 |
|---|---|---|---|---|---|---|---|---|
| `owner@example.test` | sintético `aaaaaaaa…` | `MENTOR_OWNER` | Dono do workspace. Cria coorte, convoca/remove mentorados, inicia run versionado e consulta resultados **conforme MGH**. Não edita item, opção, ordem ou scoring congelados; ler RAW individual depende de MGH + Legal (default técnico: só agregados). | nenhum | plano `SYNTHETIC_PILOT`; sem coorte | `users.bbbb…` → membership `MENTOR_OWNER` → credential global → sem grant | Menu **Profissionais** (cadastrar colaborador com senha temporária, conceder/revogar `MGH`, listar colaboradores); **Visão geral** com KPIs agregados e a tarja “o que estes dados NÃO permitem dizer”; **Perfil** (aparência) | `/app` 200 · `/app/profissionais` 200 · `/app/mgh` 307 → `/app` (sem grant) |
| `devtiagoabreu@gmail.com` | `e7379307…` | `MENTOR_OWNER` | Mesmo papel do acima, em outro workspace (tenant independente). Futuros mentores recebem tenants independentes. | nenhum | sem plano e sem coorte | `users.9de7ab47…` → membership `MENTOR_OWNER` → credential global | Mesmo menu **Profissionais** e **Visão geral**, mas com contagens reais do próprio workspace | `/app` 200 · `/app/profissionais` 200 · `/app/mgh` 307 → `/app` |
| `mentee@example.test` | sintético `aaaaaaaa…` | `MENTEE` | Mentorado/colaborador vinculado a **exatamente um** tenant. Aceita convite, consente, responde à run atribuída e consulta o próprio feedback se liberado. Não vê outros mentorados nem altera instrumento ou scoring. | `MGH` (ativo) | coorte `SYNTHETIC_COHORT_A`; plano `SYNTHETIC_PILOT` | `users.cccc…` → membership `MENTEE` → credential global → grant `MGH` → vínculo de coorte | Menu **MGH** (instrumento de 48 cenários: consentimento → abertura → SELF → feedback → confirmação) + **Visão geral** + **Perfil**. Item **MGH** some da navegação para quem não tem grant | `/app` 200 · `/app/mgh` 200 · `/app/perfil` 200 · `/app/profissionais` negado |
| `f51-1795805606949@example.test` | `e7379307…` | `MENTEE` | Mesmo papel `MENTEE`; cadastro sintético remanescente do E2E da F5.1. | `MGH` (ativo) | sem plano e sem coorte | `users.c9d92636…` → membership `MENTEE` → credential global → grant `MGH` | Idêntico ao `mentee@example.test`: vê **MGH** na navegação | `/app` 200 · `/app/mgh` 200 |
| `f51-clean-1795805806566@example.test` | `e7379307…` | `MENTEE` | Mesmo papel `MENTEE`; cadastro sintético remanescente do E2E da F5.1. | `MGH` (ativo) | sem plano e sem coorte | `users.1a8667bc…` → membership `MENTEE` → credential global → grant `MGH` | Idêntico ao `mentee@example.test`: vê **MGH** na navegação | `/app` 200 · `/app/mgh` 200 |
| `admin@example.test` | sintético `aaaaaaaa…` | `PLATFORM_ADMIN` | Operador interno da empresa, com escopo **entre tenants**: criar/suspender tenant, gerenciar plano e break-glass auditado. **Negado**: ler RAW individual por padrão e alterar metodologia. | nenhum | plano `SYNTHETIC_PILOT`; sem coorte | `users.dddd…` → membership `PLATFORM_ADMIN` → credential global | **Nenhuma superfície administrativa na Fase A.** A casca do workspace mostra apenas **Visão geral** e **Perfil**; o item **Profissionais** e o módulo **MGH** ficam ocultos. O DAL de plano é somente leitura | `/app` 200 · `/app/perfil` 200 · `/app/profissionais` negado · `/app/mgh` 307 → `/app` |

Legenda da coluna “Vínculos no banco”: `users.<id> → tenant_memberships (papel)
→ auth_credentials (login global) → tool_grants (instrumento) →
cohort_members (coorte)`. Os UUIDs aparecem abreviados nos 8 primeiros
caracteres; são identificadores técnicos sintéticos, não PII.

## 3. O que cada papel **não** faz

- `MENTOR_OWNER` não altera item, opção, ordem ou scoring congelados, e não
  tem leitura de RAW individual por padrão (`OPEN-TEN-001`).
- `MENTEE` não enxerga outros mentorados nem altera instrumento ou scoring.
- `PLATFORM_ADMIN` não altera metodologia e não lê RAW individual por padrão.
- `MENTOR_ASSISTANT` está **DEFERIDO** e não existe nesta fase.

## 4. Regras de autorização verificadas no código

| Regra | Onde está | Comportamento observado |
|---|---|---|
| Ordem do login | `lib/auth/identity.ts` | e-mail → senha → membership com RLS; senha errada nunca consulta tenant |
| Ocultar ≠ autorizar | `app/app/layout.tsx`, `components/workspace-nav.tsx` | a navegação esconde itens, mas quem autoriza é o servidor |
| Instrumento exige grant ativo | `lib/tools/access.ts`, `app/app/mgh/page.tsx` | sem grant ativo, `/app/mgh` redireciona para `/app` |
| Administração restrita ao dono | `lib/actions/access.ts`, `app/app/profissionais/page.tsx` | `assertMentorOwner` nega `MENTEE` e `PLATFORM_ADMIN` no servidor |
| Isolamento por tenant | `prisma/migrations/*`, `lib/db/session.ts` | RLS `ENABLE` + `FORCE`; toda leitura/escrita tenant-scoped usa `where: { tenantId }` |
| Papel desconhecido | `lib/auth/roles.ts` | nega acesso (fail closed) |

## 5. Divergências e achados registrados

| ID | Achado | Situação |
|---|---|---|
| A11Y/ROLE-01 | O grant `MGH` da `mentee@example.test` existe **só no banco local**. O Neon não tem nenhum registro em `tool_grants`, então lá o instrumento fica indisponível até a concessão ser replicada. | **Aberto.** Replicar o grant no Neon exige autorização; nada foi replicado nesta frente. |
| A11Y/ROLE-02 | Acesso negado a `/app/profissionais` responde **HTTP 500** (página de erro) em vez de 403 ou redirecionamento. O acesso é corretamente negado; o status e a experiência é que não são adequados. | **Aberto.** Correção sugerida: falhar com 403/redirecionamento explícito. |
| A11Y/ROLE-03 | Restam dois cadastros sintéticos do E2E da F5.1 (`f51-*`) no banco local; não existem no Neon. | **Aberto.** Remoção ouclusão depende de autorização. |
| A11Y/ROLE-04 | O e-mail real do `MENTOR_OWNER` está em documento versionado de um repositório público (`docs/historico.md`, `docs/plano-colaboradores-e-grants.md`). | **Aberto.** Considerar e-mail sintético ou variável de ambiente. |
| A11Y/ROLE-05 | Em 01/12/2026 as senhas de todas as credenciais dos dois bancos foram rotacionadas, pelo usuário, para um mesmo valor. O valor **não** é registrado neste documento. | **Resolvido** para a demanda do usuário; recomenda-se senha por conta e `must_change_password` antes de uso real. |

## 6. Fontes

- `docs/002/decisoes/01-saas-multitenant-mentor-mentorados.md` (canônico,
  `PROD-TEN-001` v0.2) — definição dos papéis, do tenant e das regras duras.
- `prisma/schema.prisma` e `prisma/migrations/**` — estrutura e RLS.
- `lib/auth/roles.ts`, `lib/auth/identity.ts`, `lib/actions/access.ts`,
  `lib/tools/access.ts` — RBAC e autorização no servidor.
- `app/app/layout.tsx`, `components/workspace-nav.tsx`,
  `app/app/profissionais/page.tsx`, `app/app/mgh/page.tsx` — superfícies por
  papel.
- Inspeção somente-leitura do PostgreSQL local (`mgh_local`) e do Neon em
  01/12/2026, com `set_config('app.current_tenant_id', ...)` por transação e
  a role de runtime `NOBYPASSRLS`.
