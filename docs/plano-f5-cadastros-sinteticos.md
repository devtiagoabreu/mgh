---
name: plano-f5-cadastros-sinteticos
description: Plano executável da frente F5 — cadastros sintéticos de tenant/plano, membros e coortes, com leitura tenant-scoped e sem cobrança
source: decisões do usuário nesta sessão + código versionado em main
version: 0.1
status: CONCLUÍDO
verified: 2026-11-30
classification: CONFIDENTIAL - METHODOLOGY IP
canonical: false
derived_from:
  - docs/002/decisoes/01-saas-multitenant-mentor-mentorados.md
  - docs/plano-de-desenvolvimento.md
  - docs/historico.md
  - prisma/schema.prisma
---

# Plano — F5: cadastros sintéticos de plano, membros e coorte

> Frente proposta em 30/11/2026, **aguardando aprovação**. Nenhuma linha deste
> plano autoriza alterar metodologia, textos canônicos, `lib/config/versions.ts`,
> `lib/config/gates.ts`, regra de score, consentimento, Privacy Notice ou o
> bloqueio de participantes reais. Em conflito com fonte canônica, aplica-se a
> regra §3.6 de `docs/historico.md`: parar e perguntar.

---

## 1. Decisões fechadas pelo usuário (30/11/2026)

| # | Decisão | Consequência |
|---|---|---|
| 1 | **Escopo:** seed + DAL + leitura | Sem UI administrativa nova. Nenhuma rota, action ou botão é acrescentado |
| 2 | **Plano:** chave por allowlist, sem cobrança | Nenhum campo de preço, assinatura paga, pagamento, moeda ou fatura |
| 3 | **Coorte:** `Cohort` + `CohortMember` tenant-scoped | RLS `ENABLE` + `FORCE`, vínculo explícito usuário↔coorte |
| 4 | **Bancos:** local + Neon | Migration e seed aplicados nos dois, com URLs injetadas só no processo |

**Fora de escopo, registrado e não resolvido aqui:** convite real, consentimento e
Privacy Notice (`OPEN-LEGAL-001/002`), participante real, persistência de
resposta, score/D/I/S/C, RPO/RTO (`OPEN-TECH-006`), leitor de tela real e
crítica visual humana. Pagamentos permanecem no Parking Lot
(`PROD-TEN-001 §6`). A junção de coorte a convite (`PROD-TEN-001 §5`) depende de
autoridade MGH + Legal e **não** é implementada nesta frente.

**Identificadores sintéticos:** todas as chaves de plano/coorte criadas aqui
começam com `SYNTHETIC_` e são marcadas como não canônicas no código e na
evidência. Elas são fixture de teste, não decisão de produto ou metodologia.

---

## 2. Fases, tarefas e critérios de aceitação

| Fase | Tarefa | Critério de aceitação observável |
|---|---|---|
| 0 — Registro | Escrever este plano e obter aprovação explícita | Status do frontmatter passa a `APROVADO — EM EXECUÇÃO`; nenhum código alterado antes disso |
| 1 — Modelo | Declarar `TenantPlan`, `Cohort` e `CohortMember` em `prisma/schema.prisma` | `npm run prisma:validate` válido; os três modelos têm `tenantId`, `@@unique([tenantId, id])`, `deletedAt` e `@@schema("public")` |
| 1 — Modelo | Criar migration `20261130000000_f5_synthetic_catalog.sql` com tabelas, índices, FKs e RLS | Arquivo contém `ENABLE` + `FORCE` e 4 policies (SELECT/INSERT/UPDATE/DELETE) por tabela, com `app.current_tenant_id` |
| 1 — Allowlist | Criar `lib/plans/catalog.ts` e `lib/cohorts/catalog.ts` | Somente `SYNTHETIC_PILOT`, `SYNTHETIC_COHORT_A` e `SYNTHETIC_COHORT_B` são aceitos; chave desconhecida, vazia ou com termo de cobrança é rejeitada |
| 1 — Testes | Criar `tests/plans/catalog.test.ts`, `tests/cohorts/catalog.test.ts` e `tests/data/f5-schema.test.ts` | Testes confirmam allowlist, presença dos modelos, RLS na migration e ausência de colunas de preço/pagamento |
| 2 — DAL | Criar `lib/db/plans.ts` e `lib/db/cohorts.ts` somente com leitura | `findActiveTenantPlan`, `findActiveCohort`, `listActiveCohorts`, `listCohortMembers` e `findUserCohortKeys` usam `withTenantTransaction` + `tenantScopedWhere`; nenhum `findUnique` por `id` solto; nenhum `create`/`update`/`delete` |
| 2 — Testes | Ampliar `tests/data/fakes.ts` e criar `tests/data/f5-dal.test.ts` | Calls registradas mostram `set_config` na transação e `tenantId` em todo `where`; apenas delegates de leitura são chamados |
| 3 — Seed | Criar `prisma/seed-f5.mjs` e script `db:seed:f5` | Exige `DIRECT_URL` e `AUTH_SEED_TENANT_ID`; sem senha em claro; idempotente: duas execuções resultam em 1 plano, 2 coortes e 1 vínculo |
| 3 — Fixture | Semear apenas dados sintéticos | `owner@example.test` e `mentee@example.test` mantêm papéis atuais; `mentee` vinculado a `SYNTHETIC_COHORT_A`; `SYNTHETIC_COHORT_B` fica vazio para exercitar estado vazio |
| 4 — Bancos | Aplicar migration e seed no PostgreSQL local (`.env.local`) | `prisma migrate status` = up to date (7 migrations); contagens 1/2/1; sem tenant `0/0/0` |
| 4 — Bancos | Aplicar migration, seed e grants no Neon (`.env`) | `prisma migrate status` = up to date (7 migrations); mesmas contagens; `mgh_app` com `SELECT` nos três objetos e sem `INSERT`/`UPDATE`/`DELETE` |
| 4 — Runtime | Validar leitura com a role de runtime no Neon | Sem tenant as três tabelas retornam `0`; com `tenantId` sintético retornam `1/2/1`; `rolbypassrls=false` |
| 5 — Verificação | Reexecutar bateria completa | `prisma:validate`, `prisma:generate`, `typecheck`, `lint`, `npm test`, `build`, `npm audit --audit-level=high` e `git diff --check` limpos |
| 5 — Evidência | Escrever `docs/evidencias/f5.md` | Status `VALIDATED`, com comandos, contagens e resultado da verificação de runtime; nenhuma URL, senha, hash ou token registrado |
| 6 — Documentação | Atualizar os quatro documentos operacionais | `docs/historico.md`, `docs/guia-didatico-fase-a.md`, `docs/plano-de-desenvolvimento.md` e `docs/horas-de-desenvolvimento.md` atualizados **antes** de qualquer commit/push (regra §3.7) |
| 6 — Publicação | Commits por feature e push em `origin` | Features separadas (modelo, DAL, seed, documentação); `git status --short --branch` limpo sem ahead/behind após o push |

**Correção documental inclusa na Fase 6:** o parágrafo `Atualização operacional de
27/11/2026` em `docs/guia-didatico-fase-a.md` contém caracteres corrompidos
(`evid?ncia`, `tempor?ria`, `p?s-corre??o`, `N?o`). A correção é estritamente de
encoding, sem alterar fato, decisão ou valor.

---

## 3. Dependências e paralelismo

```text
F0 (aprovação)
  └─ F1 (schema + migration + allowlists + testes)
       ├─ F2 (DAL de leitura + testes)
       └─ F3 (seed sintético + script)
            └─ F4 (aplicação local + Neon + grants + runtime)
                 └─ F5 (bateria + evidência)
                      └─ F6 (documentação + commits + push)
```

F2 e F3 podem rodar em paralelo: não há sobreposição de escrita. As demais
fases são sequenciais. Não há uso de worktrees nesta frente.

---

## 4. Riscos, mitigação e rollback

| Risco | Mitigação | Rollback |
|---|---|---|
| Vazamento cross-tenant nas tabelas novas | `ENABLE` + `FORCE` + 4 policies; teste sem tenant retornando `0` nos dois bancos | `git revert` da migration + `DROP` das tabelas em cada banco |
| Role de runtime sem `SELECT` no Neon | Grant explícito via `DIRECT_URL` e verificação com `mgh_app` | `REVOKE SELECT` e repetir a verificação negativa |
| Chave sintética interpretada como canônica | Prefixo `SYNTHETIC_`, comentário de não canonicidade e asserção nos testes | Renomear a chave e atualizar seed/evidência |
| Scope creep de cobrança | Ausência de colunas de preço e asserção de ausência nos testes | Reverter a coluna antes de qualquer commit |
| Seed com dado real | Apenas `.test`, UUIDs já versionados e nenhuma senha em claro | Apagar as linhas sintéticas e rodar seed de limpeza |
| Migration divergente entre local e Neon | Mesmo arquivo versionado aplicado nos dois; `migrate status` conferido | Restaurar o estado anterior com `prisma migrate resolve`/revert registrado |

---

## 5. Aprovação

A execução começa somente após resposta explícita do usuário aprovando este
plano. A aprovação não altera os bloqueios da seção 1 e não autoriza commit ou
push por si só — esses pedidos devem ser feitos no ponto de publicação.
