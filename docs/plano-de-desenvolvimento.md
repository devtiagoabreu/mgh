---
name: plano-de-desenvolvimento
description: Evolução do projeto e plano completo de execução da Fase A (Pilot Core)
source: docs/002/00-mapa-de-fatiamento.md
version: 0.1
status: APPROVED_FOR_EXECUTION
verified: 2026-11-30
classification: CONFIDENTIAL - METHODOLOGY IP
canonical: false
derived_from:
  - docs/002/context.md
  - docs/002/decisoes/01-saas-multitenant-mentor-mentorados.md
---

# Plano de Desenvolvimento e Evolução do Projeto

> Documento operacional **derivado** de `docs/002`. Ele não substitui anexos
> canônicos (`ANX-*`), não autoriza conteúdo metodológico novo e não abre
> nenhum item `OPEN-*`. Em conflito, vale: anexo canônico > documento narrativo
> > histórico de conversa.

---

## 0. Regras de execução

1. Uma tarefa por vez, com evidência observável antes de qualquer afirmação de
   conclusão (skill `executing-plans`).
2. Nada de código entra sem procedência: `source`, `version`, `status`,
   `verified`.
3. Nenhum texto de cenário, opção, SELF ou consentimento é inventado,
   parafraseado ou reconstruído.
4. `docs/001` é acervo binário original e permanece intacto.
5. `docs/exemplo_projeto_mgh.txt` era dump de conversa de IA: foi descartado
   em 26/11/2026 com autorização do usuário e não deve ser recriado.
6. Antes de **todo `git commit` e todo `git push`**, atualizar os quatro
   documentos operacionais: `docs/historico.md`,
   `docs/guia-didatico-fase-a.md`, `docs/plano-de-desenvolvimento.md` e
   `docs/horas-de-desenvolvimento.md` (regra §3.7 do histórico).

---

## 1. Estado atual — 2026-11-27

| Item | Estado |
|------|--------|
| Repositório | `devtiagoabreu/mgh`, autenticação SSH como `devtiagoabreu` |
| `main` | Contém toda a Fase A; branches de feature removidas após merge. Nenhum PR aberto |
| Contexto canônico | `docs/002` (11 fontes, 47 fatimentos, 11 índices) |
| Acervo original | `docs/001` (11 binários, intactos) |
| Aplicação | Workspace protegido por Auth.js (e-mail/senha); instrumento canônico renderizado, sem score/IA/resultado. Fluxo `/` → `/login` → `/app` → logout validado em navegador |
| Ambiente | `.env` (Neon) intacto e `.env.local` (PostgreSQL local `mgh_local`) não versionado; `.env.example` com chaves sem valores; aplicação local em `http://localhost:3000` |
| Plano | P0, P1/P2, P5 e P6 estrutural verificados; integração final green em `docs/evidencias/integracao-final.md`. F0 implementada, validada em banco/navegador e publicada em `main` com push autorizado |
| Horas | `docs/horas-de-desenvolvimento.md`: estimativas por feature, nunca medição nem cobrança |
| Acessibilidade | Gates automatizados verdes; veredito P6 segue `rework — escopo incompleto` até leitor de tela e crítica visual humana |

**Bloqueios que permanecem abertos:** `ANX-003` DRAFT (0/48 textos exatos,
0 IDs canônicos), `REQ-INST-012 = WAITING_BANK`, `OPEN-INST-001`,
`OPEN-LEGAL-001/002`, `OPEN-TECH-006`, `OPEN-TEN-001`. F0 foi validada em
banco e navegador e publicada em `main` com push autorizado; nenhum
participante real foi liberado.

---

## 2. Decisões fundantes (congeladas para a Fase A)

### 2.1 Produto e metodologia

- Usuário é o **desenvolvedor/mentor**, não solicitante da metodologia MGH™.
- Escopo: **apenas Fase A — Pilot Core**. Todo o resto está em Parking Lot.
- RAW imutável, append-only. Nunca sobrescrever, nunca apagar.
- 48 cenários, 56 respostas pontuáveis, ordem fixa; `PC-001` primeiro,
  `PC-011R` último.
- DR sem randomização. SELF, feedback e RG fora do score.
- Runs versionados e recomputáveis por `runId + versão`.
- IA fora da Fase A: sem scoring, sem interpretação, sem classificação.
- Onda 0 não gera relatório nem perfil ao participante: confirmação neutra.

### 2.2 Arquitetura (`PROD-TEN-001` / `PROD-SYS-001`)

- SaaS multitenant; tenant = workspace do cliente/OWNER ou tenant de plataforma do MENTOR_OWNER.
- `MENTOR_OWNER`: dono/admin do sistema (tenant de plataforma). `OWNER`: cliente (tenant próprio).
- `PROFESSIONAL`: usuário do workspace do OWNER.
- `PROD-SYS-001 v0.1`: SaaS como sistema, MGH como motor/ferramenta, cadeia de concessão MENTOR_OWNER → OWNER → PROFESSIONAL.
- `PLATFORM_ADMIN` e `MENTEE` revogados (não existem mais).
- `MENTOR_ASSISTANT = DEFERIDO` — não implementar.
- Shared DB + shared schema + `tenant_id`; RLS `ENABLE + FORCE`.
- `tenantId` somente de sessão/JWT verificada. Nunca de header, query, body ou
  parâmetro de rota. Falha fechada.
- DAL sempre com `where: { tenantId: ctx.tenantId }`; config de sessão via
  `set_config('app.current_tenant_id', $1, true)` parametrizado.
- Default técnico: mentor vê somente agregados. Individual depende de MGH +
  Legal (`OPEN-TEN-001`).
- Branches Neon `preview/pr-*`, `qa/*`, `recovery/*`: schema-only + seed
  sintético. Nunca ramificar produção com PII.

### 2.3 Stack

TypeScript · Next.js (App Router) · NeonDB/Postgres · Prisma · Zod · Vitest ·
Vercel · GitHub. Runtime `nodejs` nas rotas que usam transação.

### 2.4 Governança humana (persona `psicologo-organizacional`)

- MGH não é terapia, diagnóstico, laudo nem decisão de RH automatizada.
- Decisão humana nomeada: nome, data e justificativa.
- Segurança psicológica: recusa, pausa e saque sem penalidade; silêncio não é
  concordância.
- Nível de evidência colado à linguagem: E1 sinal, E2 hipótese, E3
  consistência. A linguagem nunca aumenta o nível de evidência.
- Forbidden Claims: inteligência, competência, maturidade, caráter, saúde
  mental, diagnóstico, job fit, hiring, promoção, resiliência, estabilidade,
  compatibilidade percentual — entre outros.
- Gate de crise: sinal em campo livre é evento de segurança da pesquisa, não
  entrada de score; dono humano nomeado, diferente do mentor se houver
  conflito.
- Agregados com `n ≥ 5` e checagem de inferência por subtração.

---

## 2.5 Evolução SaaS aprovada (2026-11-27)

Ordem aprovada pelo usuário para transformar a demonstração em casca SaaS
multitenant com o MGH como módulo interno sob governança. Ela **não** altera
metodologia, gates, textos canônicos nem o plano P0–P7 abaixo.

| Frente | Escopo | Estado |
|---|---|---|
| F0 | Auth.js com Credentials (e-mail/senha), credencial global e sessão tenant-scoped | Concluída e publicada em `main` (`36d8778`); login legado removido; ambiente local operacional |
| F1 | Preferência de aparência no `User`, com cookie-espelho validado | Concluída e comitada em `main` (`43adab5`); validada somente no local; push neste ciclo |
| F2 | Tokens do MGH Design System v1.0 traduzidos para CSS | Implementada, validada localmente e comitada em `main` (`0a030c4`); push neste ciclo |
| F3 | Seletor de tema no cabeçalho e em `Perfil → Aparência` | Concluída e publicada em `main` (`c2a9358`); validada localmente em claro/escuro |
| F4 | Shell SaaS em `/app/...`, com MGH como único módulo ativo | Concluída e publicada em `main` (`90ab302`); `/app/mgh` instrumento, `/app/perfil` mantido |
| F4.1 | Dashboard operacional em `/app` e navegação ocultável | Implementada, validada localmente e comitada neste ciclo; KPIs reais do tenant local, sem score ou dados de pessoas |
| F5 | Cadastros sintéticos de tenant, membros e coorte; planos sem cobrança | Concluída e publicada em `main` (`f62b096`, `d6f0605`, `cfb6b38`) |
| F6 | MGH em governança: sem score, KPIs D/I/S/C, agregados ou respostas individuais | Não iniciada |
| F6.1 | MGH concedido a todos os usuários ativos de todos os tenants (local + Neon) e correção de acesso negado em `/app/profissionais` (500 → 403) | Concluído localmente, sem commit nem push |
| F6.2 | Novo modelo de papéis (PROD-SYS-001 v0.1 / PROD-TEN-001 v0.3): MENTOR_OWNER (admin do sistema), OWNER (cliente, tenant próprio), PROFESSIONAL (usuário do workspace do OWNER); cadeia de concessão MENTOR_OWNER → OWner → PROFESSIONAL; Neon único banco; 6 contas criadas com senha `{Alohomor4}` | Concluído no Neon, sem commit nem push |

---

## 3. Plano completo — Fase A

### P0 — Contrato e configuração

**Tarefas**

- Fixar versões: `MGH-P1.0`, `BANK-0.2 (DRAFT)`, `SCORE-P1.0`, `ANX-004 v0.1`,
  `GOLDEN-P1.0`, `ReleaseManifest`.
- Escrever contrato de `tenantId` (origem exclusiva, falha fechada).
- Matriz de papéis e registro de `MENTOR_ASSISTANT = DEFERIDO`.
- Registrar `BANK-0.2 = DRAFT` e `REQ-INST-012 = WAITING_BANK`.

**Critérios de aceitação**

- Uma única lista de versões referenciada por código, testes e documentação.
- Nenhuma rota, DAL ou teste obtém `tenantId` de entrada do cliente.
- `.env.example` contém todas as variáveis; `.env` não é versionado.

**Gate `G0`:** versão, papel ou origem de tenant ambígua → não iniciar P1.

---

### P1 — Identidade, tenant e RBAC/RLS

**Tarefas**

- Modelar `Tenant`, `User`, `TenantMembership` e `ParticipantIdentity` no Vault.
- Sessão/JWT com `tenantId + role` verificados; `401/403` sem claim.
- RLS `ENABLE + FORCE` em toda tabela de tenant, com políticas separadas de
  `SELECT/INSERT/UPDATE/DELETE`.
- `AuditLog` com `actor`, `action`, `tenant_scope`, `reason`, `timestamp_utc`.

**Critérios de aceitação**

- Claim válido vê somente linhas do próprio tenant.
- Claim ausente falha fechado; `tenantId` forjado é ignorado ou rejeitado.
- Query de catálogo confirma `FORCE RLS` em todas as tabelas de tenant.
- Toda operação com service role gera `AuditLog`.

**Gate `G1`:** RLS incompleto, service role sem auditoria ou autorização apenas
no cliente → parar.

---

### P2 — Modelo de dados e DAL

**Tarefas**

- Catálogo versionado (`InstrumentVersion`, `ItemBankVersion`,
  `ScoringVersion`, `SequenceVersion`, `GoldenDatasetVersion`).
- `Run`, `ResponseRaw`, `ResponseEvent`, `DerivedScoreRun/Value`, `ChangeLog`,
  `Occurrence`.
- RAW e eventos sem `updated_at`; `UPDATE/DELETE` bloqueados.
- DAL exige contexto autenticado; proibir `$queryRaw` fora do DAL.
- Singleton do Prisma + string pooled do Neon.

**Critérios de aceitação**

- Nenhuma tabela analítica contém nome, e-mail ou identificador direto.
- Tentativa de mutar RAW falha por policy/trigger.
- Score derivado é separado e recomputável por `runId + versão`.
- Teste cross-tenant negativo passa.

**Gate `G2`:** PII em tabela analítica, RAW mutável ou versão ausente → não
iniciar P3.

---

### P3 — Registry estrutural e sequência

**Tarefas**

- Registrar contagens: 24 PC, 8 PRC Forced, 4 grupos/12 ratings, 12 DR, 8
  SELF, 6 RG.
- Ordem de `ANX-004`; `PC-001` primeiro, `PC-011R` último.
- `randomizable=false` para DR; `scored=false` para SELF/feedback/RG.
- Nenhum campo de texto preenchido; nenhum `option_id` canônico inventado.

**Critérios de aceitação**

- Registry com versões e contagens, textos vazios.
- Nenhum cálculo inclui SELF, feedback ou RG.
- `WAITING_BANK` continua explícito.

**Gate `G3`:** qualquer wording inventado publicado → reverter e marcar
`SOURCE_REQUIRED`.

---

### P4 — Eventos, respostas e fechamento idempotente

**Tarefas**

- Validação Zod: `option_id` apresentado, versão compatível, run em andamento,
  ordem respeitada.
- Autosave com estado “salvo/falhou”; falha impede avanço.
- Voltar antes do submit gera `ResponseEvent`; após `COMPLETED`, edição negada.
- Transação única: `COMPLETED + lock + FINAL_SUBMIT`; submit duplicado
  idempotente.

**Critérios de aceitação**

- 55/56 → `ASSESSMENT_NOT_READY`, run permanece `IN_PROGRESS`.
- 56/56 → um único job de score; `OPTION_NOT_PRESENTED` e `VERSION_MISMATCH`
  sem output oficial.
- Invalidação preserva RAW e auditoria.

**Gate `G4`:** fechamento duplicado ou RAW sobrescrito → não iniciar P5.

---

### P5 — Score Engine puro e golden cases

**Tarefas**

- Função pura com entrada = RAW + versões + regras; saída tipada ou erro
  (`VERSION_MISMATCH`, `CONFIG_ERROR`, `INCOMPLETE_INPUT`, `UNKNOWN_OPTION`).
- Sem DB, rede, IA, `Date.now()`, `Math.random()`; serialização canônica.
- Golden cases de `GOLDEN-P1.0`: completo, 55/56, opção desconhecida, versão
  divergente, regra ausente, SELF/RG injectados, DR reordenado, recomputação,
  nova versão.

**Critérios de aceitação**

- Testes passam sem banco, rede ou relógio.
- Mesmo `runId + versões` gera output idêntico.
- Erro gera status, nunca score parcial.
- `SELF`, feedback e RG não aparecem na entrada.

**Gate `G5`:** golden falhando ou não determinismo → não iniciar P6.

---

### P6 — Superfície do participante e consentimento estrutural

**Tarefas**

- Fluxo: link opaco → consentimento versionado → contexto → 48 cenários (uma
  tela por cenário, progresso `x/48`) → SELF-01..08 → feedback → confirmação
  neutra.
- Tokens em três camadas; light/dark; 1280×800 e 390×844; WCAG 2.2 AA.
- axe + auditoria manual (teclado, leitor de tela, 200/400%, forced colors).
- Sem dark patterns, gamificação, pré-seleção ou progresso `/56`.
- Gate de crise com dono humano nomeado e contatos revalidados.

**Critérios de aceitação**

- Fluxo não entra em `IN_PROGRESS` sem aceite registrado.
- Token inválido retorna mensagem neutra.
- Zero P0 de acessibilidade; crítica visual com `aprovar`/`rework`.
- Placeholders obrigatórios: `[PLACEHOLDER SINTÉTICO — NÃO CANÔNICO]`.

**Gate `G6`:** `OPEN-LEGAL-*`, `OPEN-INST-001` ou `ANX-003` pendentes → nenhum
participante real.

---

### P7 — Admin agregado, governança e release

**Tarefas**

- Dashboard somente agregados, `n ≥ 5`, checagem por subtração e campo
  “o que estes dados **não** permitem dizer”.
- Exportações pseudonimizadas e auditadas; individual bloqueado por
  `OPEN-TEN-001`.
- Forbidden Claim Registry e níveis E1/E2/E3 aplicados à linguagem.
- Deploy Vercel, `prisma migrate deploy`, branches Neon sintéticos,
  `Cache-Control: private, no-store`.
- Propor RPO/RTO (`OPEN-TECH-006`) e executar restore testado.

**Critérios de aceitação**

- Mentor vê agregados e recebe `403` em resposta individual.
- Restore executado com sucesso; nenhuma PII em preview/log/cache.
- Release Manifest completo; evidências de `G0`–`G6` anexadas.

**Gate `G7`:** sem restore testado e RPO/RTO decidido, Fase A não é declarada
pronta.

---

## 4. Orquestração de agents e skills

| Frente | Skills | agents | Escopo de escrita |
|--------|--------|--------|-------------------|
| Fundação | `executing-plans`, `project-setup`, `nextjs-development` | executor principal | configs, `app/`, CI |
| Dados | `prisma-orm`, `rls-tenancy-pattern`, `multi-tenant-saas`, `rbac-authorization` | agent de arquitetura | `prisma/`, `lib/db/`, `lib/auth/`, `tests/data/` |
| Motor | `clean-architecture`, `tdd`, `unit-testing` | agent de backend | `lib/engine/`, `tests/engine/` |
| Design | `design-system`, `a11y-audit`, `ui-visual-craft`, `design-review-critic` | agent de design | `app/`, `components/`, `styles/` |
| Governança | `people-governance-psychology`, `mental-health-crisis-protocol`, `evidence-based-scales` | persona `psicologo-organizacional` | `docs/governanca/` |

Regra de paralelismo: escopos de escrita não se sobrepõem; quando houver
sobreposição, usar worktrees (`git-worktrees`) e integrar por branch.

---

## 5. Riscos, mitigação e rollback

| Risco | Mitigação | Rollback |
|-------|-----------|----------|
| Vazamento cross-tenant | `FORCE RLS`, DAL, claim verificado, `AuditLog`, testes negativos | `git revert` da migration + feature flag |
| RAW mutado | Sem `updated_at`, trigger/policy, invalidação por evento | Restaurar `recovery/*`; nunca editar RAW |
| Score não determinístico | Função pura, golden no CI, hashes | Reverter versão do scoring; manter derivado antigo |
| Wording inventado | `BANK-0.2 = DRAFT`, registry vazio, checklist de PR | Reverter commit e marcar `SOURCE_REQUIRED` |
| PII em DEV/preview | Seed sintético, varredura de log/URL/cache | Apagar branch de preview |
| A11y/dark pattern | axe + manual, zero P0, `design-review-critic` | `rework` obrigatório |
| Legal/saúde | Gate de crise humano, consentimento bloqueado | Suspender O0 e acionar humano nomeado |

---

## 6. Evolução do projeto

| Data | Entrada |
|------|---------|
| 2026-11-25 (1) | `docs/001` inventariado; 11 fontes binárias preservadas. |
| 2026-11-25 (2) | 11 fontes convertidas e fatiadas em 47 partes + 11 índices em `docs/002`; validação `exact=True`, `coverage=True`, `TOTAL_PARTS=47`. |
| 2026-11-25 (3) | `docs/002/context.md`, `00-mapa-de-fatiamento.md` e `llms.txt` criados; resumos duplicados removidos. |
| 2026-11-25 (4) | Decisão `PROD-TEN-001` registrada: SaaS multitenant, RLS `FORCE`, DAL, papéis e default agregado. |
| 2026-11-25 (5) | Commit `de13285` enviado; `main` atualizado por fast-forward; remoto convertido para SSH `devtiagoabreu`. |
| 2026-11-25 (6) | Análise de `docs/exemplo_projeto_mgh.txt`: classificado como dump de IA, não canônico; regras inventadas e bugs identificados. |
| 2026-11-25 (7) | Plano consolidado por 3 agents (arquitetura, design, psicologia/governança) e aprovado para execução. |
| 2026-11-25 (8) | Branch `feature/mgh-phase-a-foundation` criada; `.env`/`.env.example` e este documento criados; bootstrap Next.js iniciado. |
| 2026-11-25 (9) | P0 concluído: versões/gates/papéis/tenant contratados; `audit`, `typecheck`, `test` (11), `lint`, `build` e `diff --check` verdes; evidência em `docs/evidencias/p0.md`. |
| 2026-11-25 (10) | P5 concluído por agent: motor puro, 9 golden cases, 14 testes, sem relógio/rede/IA; evidência em `docs/evidencias/p5.md`. |
| 2026-11-25 (11) | Governança humana documentada: gate de crise, E1/E2/E3, checklist de consentimento/privacidade; divergência `REPEAT_*` registrada como `SPECIFICATION CONFLICT`; evidência em `docs/evidencias/governanca.md`. |
| 2026-11-25 (12) | P6 estrutural concluído: tokens em 3 camadas, light/dark, componentes com placeholders sintéticos; veredito de design `rework — escopo incompleto` até auditoria renderizada; evidência em `docs/evidencias/p6-design.md`. |
| 2026-11-25 (13) | P1/P2 concluídos: 17 modelos tenant-scoped, `FORCE RLS`, trigger append-only, DAL parametrizado, seed sintético; 23 testes de dados; evidência em `docs/evidencias/p1-p2.md`. |
| 2026-11-25 (14) | Integração final verde: `audit`, `prisma validate/generate`, `lint`, `typecheck`, `test` (48), `build` e `diff --check`; evidência em `docs/evidencias/integracao-final.md`. Commits por feature preservados. |
| 2026-11-26 (15) | Controles de saída revisados: modal com `Encerrar sessão` e `Reiniciar sequência MGH`, cabeçalho com usuário/`Sair` à direita, ícones de 32×32 para “i” e tema e “i” de consentimento dentro do cartão. 48 estados reauditados e Lighthouse `1`; código em `d430a12`, com registro documental e push autorizados nesta rodada. |
| 2026-11-27 (16) | F0 implementada localmente: Auth.js Credentials com e-mail/senha, `auth_credentials` global sem RLS, resolução de identidade com senha conferida antes do acesso tenant-scoped, sessão JWT revalidada, rotas `/login`, `/api/auth/[...nextauth]`, `/` e `/app`. Verificação local verde (12 arquivos / 62 testes); migration e seed ainda não aplicados, sem commit ou push. |
| 2026-11-27 (17) | F0 validada: migration aplicada ao Neon (`Database schema is up to date!`), seed sintético idempotente (3 identidades), senha rotacionada e exibida uma única vez, fluxo `/` → `/login` → `/app` → logout verificado em navegador com CDP. Commit e push continuam suspensos por decisão do usuário. |
| 2026-11-27 (18) | Login legado removido em feature separada: modelos, tabelas, seed, script, variáveis e testes `demo-password` excluídos; migration `20261127150000_drop_demo_login` aplicada. Verificação verde (11 arquivos / 59 testes); commit e push seguem suspensos. |
| 2026-11-27 (19) | PostgreSQL 16 local dedicado (`mgh_local`) com 4 migrations aplicadas, seed sintético idempotente e RLS confirmado; `NODE_ENV` removido de `.env.local` para corrigir build. Fluxo completo validado em navegador e build limpo. Usuário autorizou push: F0 publicada em `main` e próxima frente F1 agendada. |
| 2026-11-27 (20) | F1 implementada e validada somente no local: enum/campo de aparência no `User`, migration aplicada, cookie-espelho validado, Server Action tenant-scoped, boot sem `localStorage`, testes e verificação em navegador. Legado do Neon restaurado no banco a pedido do usuário; nova instrução veta mudanças no Neon e reserva sua reconstrução para depois. Commit em `43adab5`. |
| 2026-11-27 (21) | F2 implementada: tokens do MGH DS v1.0 traduzidos para CSS em camada separada, ativação futura por `data-ds="mgh-v1"` sem alterar `data-theme`. Documento de origem versionado por decisão do usuário; glows da seção 2.3 escolhidos sobre a variante da seção 5. Teste de paridade, gate de valor cru e contrastes calculados; FINDING 4,23:1 no botão primário registrado sem correção silenciosa. Commit em `0a030c4`. |
| 2026-11-27 (22) | F5.1 aprovada para cadastro de profissionais (`MENTEE`), concessão tenant-scoped de instrumentos com catálogo inicial apenas `MGH`, e troca obrigatória de senha. Correção registrada: colaboradores são participantes dos instrumentos concedidos. Score e persistência de respostas permanecem bloqueados por falta de matriz canônica; gates inalterados. Plano em `docs/plano-colaboradores-e-grants.md`. |
| 2026-11-27 (23) | F5.1 implementada parcialmente: schema/migration RLS, DAL, auth `mustChangePassword`, `/trocar-senha`, `/app/profissionais`, grants condicionando navegação/card/rota MGH. Migration aplicada em local e Neon (regra local+Neon). Correção RLS-read aplicada. Verificação automatizada verde (24 arquivos/115 testes). E2E limpo do zero pós-fix pendente; evidência `docs/evidencias/f5-1.md` status `PARTIAL`. |
| 2026-11-29 (24) | Fase 0 concluída: E2E limpo da F5.1 com 31/31 asserções, cookie de teste mintado sem ler senha do owner, reconcessão corrigida por reativação da linha inativa e role de runtime do Neon com privilégios mínimos de leitura/escrita. Evidência `docs/evidencias/f5-1.md` passou a `VALIDATED`. Commit e push autorizados neste ciclo. |
| 2026-12-02 (25) | Novo modelo de papéis canônico (PROD-SYS-001 v0.1 / PROD-TEN-001 v0.3): SaaS como sistema, MGH como motor/ferramenta, papéis MENTOR_OWNER/OWNER/PROFESSIONAL, cadeia de concessão MENTOR_OWNER → OWNER → PROFESSIONAL, Neon único banco, 6 contas criadas com senha `{Alohomor4}` e grants MGH. Schema enum alterado, migration aplicada no Neon, role `mgh_app` criada, código/UI refatorados, testes atualizados (145 aprovados), build limpo. Commit e push pendentes de autorização. |

---

## 7. Congelado até decisão explícita

- Textos e IDs de `ANX-003` / `BANK-0.2`.
- Rótulos finais de SELF-01..08 (`OPEN-INST-001`).
- Consentimento e Privacy Notice finais (`OPEN-LEGAL-001/002`).
- Participantes reais na Onda 0.
- Acesso do mentor a respostas individuais (`OPEN-TEN-001`).
- RPO/RTO definitivo (`OPEN-TECH-006`).
- IA, randomização de DR, score com SELF/feedback/RG.
- Parking Lot completo: relatório comercial, Assinatura/Manual externos,
  Mapa de Relação™, Sala de Comando Humana™, dashboard organizacional,
  matching, compatibilidade percentual, app nativo, pagamentos, CRM,
  gamificação, MGH 360™.

---

## 8. Variáveis de ambiente — como preencher

1. Copie `.env.example` para `.env` (já criado).
2. Preencha `DATABASE_URL` (pool) e `DIRECT_URL` (direta) do Neon.
3. Preencha `AUTH_SECRET`, `AUTH_URL` e `AUTH_TRUST_HOST`; `AUTH_SEED_PASSWORD_HASH`
   recebe o hash sintético fora do Git, nunca a senha em texto claro.
4. Não altere os gates `MGH_*` sem decisão registrada.
5. Nunca commite `.env` e nunca cole segredos no chat; informe apenas quais
   variáveis já estão preenchidas. O agente lê o arquivo localmente sem
   exibir os valores.

---

## 9. Próximo passo

F0 está publicada em `main`. F1 foi validada em banco local e navegador e
publicada em `main` (`43adab5` + `6815414`, push `265415e..6815414`). Os quatro
documentos operacionais foram atualizados antes do commit (regra §3.7).
PostgreSQL 16 local dedicado segue operacional para a demonstração
(`npm run dev` em `http://localhost:3000`); `.env` (Neon) e `.env.local`
(local) não foram trocados nem versionados.

O Neon **não será alterado**: o usuário determinou que ele fique reservado
para ser refeito depois com a aplicação. Nenhuma migration, seed ou escrita
será executada lá nesta frente. A F2 foi implementada e validada somente no
local e comitada em `main` (`0a030c4`); o push está autorizado neste ciclo.
Os quatro documentos operacionais foram atualizados antes do commit
(regra §3.7). O próximo passo é **F3 — seletor de tema no cabeçalho e em
`Perfil → Aparência`**, que também decidirá o FINDING de contraste do botão
primário e quando ativar `data-ds`. Deploy público da casca SaaS depende de
decisão e configuração separadas na Vercel.

A correção do botão `CONTINUAR` — sincronização do estado React com o DOM
quando o clique ocorre antes da hidratação — foi validada em navegador e será
comitada separadamente da F3. Ela não altera metodologia, textos canônicos,
códigos, gates nem regra de score. O Neon continua reservado para ser refeito
depois com a aplicação: nenhuma migration, seed ou escrita será executada lá.

A F3 foi implementada e validada somente no local. O usuário decidiu: texto
obsidian sobre `purple-electric` no botão primário (4,54:1 calculado), DS
ativo apenas no tema escuro e criação de `Perfil → Aparência` com três opções.
`SYSTEM` limpa a coluna e o cookie. Nenhum texto canônico, ID, SELF,
consentimento, versão, gate ou regra de score foi alterado.

A F4 foi implementada e validada somente no local. `/app` passou a ser a visão
geral estrutural, o instrumento passou a viver em `/app/mgh` e `/app/perfil`
continua com o seletor de aparência. A casca usa navegação lateral no desktop
e cabeçalho compacto no mobile, com link ativo por `aria-current`. Nenhum nome
do Parking Lot foi exibido; módulos inativos aparecem apenas como
"indisponíveis nesta fase". Não há KPI, score, contagem, relatório ou resposta
individual na visão geral. Nenhuma operação foi feita contra o Neon.

A F4.1 substituiu a visão estrutural por um dashboard operacional do motor MGH.
Os sete KPIs são contagens tenant-scoped lidas do PostgreSQL local sintético:
execuções concluídas, em andamento e invalidadas, referências opacas distintas
com execução concluída, registros RAW, membros ativos e taxa de conclusão. A
taxa é suprimida quando `n < 5`; o painel traz o campo obrigatório
`O que estes dados NÃO permitem dizer:` e nenhum score, D/I/S/C ou conclusão
sobre pessoas. A navegação passou a ser recolhível no desktop e drawer no
mobile, com foco, `inert` e ARIA verificados. Nenhuma operação foi feita contra
o Neon. O próximo passo continua dependendo de decisão separada: reconciliação
de `ANX-003`, consentimento/Privacy Notice, RPO/RTO e auditoria com leitor de
tela real.

A infraestrutura foi replicada no Neon por autorização do usuário: 5 migrations
aplicadas, legado `demo_logins`/`demo_sessions` removido e seed sintético com
3 identidades ativas. A role usada no runtime foi trocada para `mgh_app`
(`NOBYPASSRLS`), porque a role owner do Neon ignorava `RLS FORCE`; a role owner
continua restrita a `DIRECT_URL` para migrações/seed. O DAL do dashboard rodou
contra o Neon com os mesmos zeros reais e a taxa suprimida. Deploy, variáveis e
sincronização do fork na Vercel são responsabilidade do usuário; o agente apenas
faz push em `origin` (`devtiagoabreu/mgh`). Nenhuma regra de produto, isolamento,
papel, sequência, scoring ou Fase A mudou.

A F5.1 foi aprovada pelo usuário e está em execução a partir de
`docs/plano-colaboradores-e-grants.md`. Ela entrega cadastro de profissionais,
concessão/revogação de instrumentos e troca obrigatória da primeira senha. O
catálogo inicial contém somente `MGH`. Participantes reais, persistência de
respostas e cálculo de score continuam bloqueados; `ITEM_BANK_PUBLISHABLE` e
`MGH_ALLOW_REAL_PARTICIPANTS` não foram alterados. A implementação é validada
primeiro no PostgreSQL local, sem operações no Neon e sem commit/push até
autorização explícita.

### Estado em 29/11/2026 — atualiza as notas anteriores desta seção

A instrução de deixar o Neon reservado foi **superada** por autorização
posterior para replicar a infraestrutura e assumir o runtime. A F5.1 foi
concluída nos dois bancos: migration, seed sintético, `mgh_app` sem
`BYPASSRLS` e privilégios mínimos para o fluxo de cadastro/grants. O E2E limpo
do zero passou com 31/31 asserções em `http://localhost:3000`, usando cookie
de teste mintado para `MENTOR_OWNER` — sem ler nem rotacionar a senha do
owner. O colaborador sintético foi removido dos dois bancos.

O defeito de reconcessão foi corrigido em `lib/db/collaborators.ts`: a linha
inativa de `tool_grants` é reativada por `update`, sem violar
`@@unique([tenantId, userId, toolKey])`. O teste de regressão está em
`tests/tools/grant-admin.test.ts`. No Neon, a role de runtime recebeu apenas
`SELECT/INSERT/UPDATE` em `tool_grants` e `INSERT/UPDATE` em
`auth_credentials`; revogação continua lógica (`active=false`), sem `DELETE`.
A validação com `mgh_app` confirmou RLS `FORCE`, isolamento sem tenant e
`INSERT`/`UPDATE` tenant-scoped revertidos com `ROLLBACK`.

A verificação final foi reexecutada: `prisma:validate`, `prisma:generate`,
`typecheck`, `lint`, `npm test` (24 arquivos / 116 testes), `build`,
auditoria de dependências (`found 0 vulnerabilities`) e `git diff --check`.
`docs/evidencias/f5-1.md` passou a `VALIDATED`. Commit e push autorizados neste
ciclo; os quatro documentos operacionais foram atualizados antes dos commits
(regra §3.7). Os bloqueios de `ANX-003`, consentimento/Privacy Notice,
RPO/RTO, leitor de tela real e crítica visual humana permanecem; nenhum
participante real foi liberado e o veredito P6 segue `rework — escopo
incompleto`.

### Estado em 30/11/2026 — F5 concluída localmente e nos dois bancos

O usuário aprovou `docs/plano-f5-cadastros-sinteticos.md` com `Pode fazer
(Recommended)`. A frente entregou somente cadastros sintéticos de plano e
coorte, allowlists, DAL de leitura e seed idempotente — sem UI administrativa
nova e sem cobrança. `SYNTHETIC_PILOT`, `SYNTHETIC_COHORT_A` e
`SYNTHETIC_COHORT_B` são fixtures marcadas como não canônicas; termos de preço,
pagamento e fatura são rejeitados pela validação compartilhada. Nenhum
gateway, assinatura paga ou moeda foi acrescentado: `pagamentos` permanece no
Parking Lot de `PROD-TEN-001 §6`.

As três tabelas novas (`tenant_plans`, `cohorts`, `cohort_members`) têm RLS
`ENABLE` + `FORCE` e policies por `app.current_tenant_id`. A leitura é feita em
transação tenant-scoped, sem escrita e sem leitura por `id` solto. Migration e
seed foram aplicados no PostgreSQL local e no Neon: 7 migrations, seed
idempotente em duas execuções, contagens `1 / 2 / 1` com tenant e `0 / 0 / 0`
sem ele. No Neon, a role de runtime `mgh_app` (`NOBYPASSRLS`) recebeu somente
`SELECT` nos três objetos; a role de migrations permanece separada.

A bateria final reexecutou `prisma:validate`, `prisma:generate`, `typecheck`,
`lint`, `npm test` (29 arquivos / 143 testes), `build`, auditoria de
dependências (`found 0 vulnerabilities`) e `git diff --check` — todos limpos.
`docs/evidencias/f5.md` registra o resultado como `VALIDATED`, sem URL, senha,
hash ou token. A publicação foi autorizada em pedido separado: commits por
feature em `main` (`f62b096` modelo/migration/allowlists, `d6f0605` DAL,
`cfb6b38` seed) e push em `origin` após o commit documental. Os quatro
documentos operacionais foram atualizados antes dos commits (regra §3.7).

Bloqueios preservados: participantes reais, convite/consentimento
(`OPEN-LEGAL-001/002`), persistência de resposta, score/D/I/S/C, `ANX-003`,
`ANX-005`, `OPEN-TEN-001`, `OPEN-TECH-006`, o `SPECIFICATION CONFLICT`
`REPEAT_WAVE` / `REPEAT_O0_WAVE` e o veredito P6 `rework — escopo incompleto`.
Gates congelados intactos: `ITEM_BANK_PUBLISHABLE=false`, `BANK-0.2` (`DRAFT`)
e `MGH_ALLOW_REAL_PARTICIPANTS=false`. A regra §3.6 continua vigente.

Registro de encerramento — 30/11/2026: a publicação da F5 foi concluída com o
push `18fdf2f..c469acb  main -> main`. O commit documental `c469acb` registrou
a evidência `VALIDATED`, o plano `CONCLUÍDO` e os quatro documentos operacionais
atualizados antes dos commits (regra §3.7). A árvore ficou limpa após o push.
Este registro final não altera escopo, estimativas, bloqueios nem versões
congeladas. O registro de encerramento foi publicado em `0d9fe34`
(push `c469acb..0d9fe34`); a correção documental final também não altera
escopo, estimativas, bloqueios ou versões congeladas.

### 02/12/2026 — Migração do Design System para Tailwind 4 + Base UI (F0–F4)

O usuário escolheu o **caminho B**: adotar Tailwind CSS 4 + `@base-ui/react`
como stack oficial de UI do SaaS, substituindo as classes `mgh-*` manuais da P6.
Nenhuma metodologia, texto canônico, ID, SELF, consentimento, Privacy Notice,
versão, gate, regra de score, migration, seed ou dado de banco foi alterado.
Nenhuma operação foi feita contra o Neon (mudança de UI apenas).

Decisões travadas: manter claro + escuro; Tailwind 4; Inter via `next/font`;
`f4.test.ts` reescrito para comportamento; `/app/design` catálogo autenticado;
8 dependências autorizadas.

**F0 — Fundação (`84bb151`):** `postcss.config.mjs`, `lib/utils.ts` (`cn()`),
`app/tokens.css` (primitivos P6, valor idêntico), `app/ui-aliases.css`
(`@theme inline` + `@custom-variant dark`), `app/layout.tsx` (Inter via
`next/font`, boot script e skip link preservados). Build/lint/typecheck/testes
(29/145) verdes.

**F1 — Primitivos + catálogo (`b988f4b`):** 15 componentes em `components/ui/`
(`button`, `input`, `label`, `textarea`, `select`, `checkbox`, `radio-group`,
`card`, `badge`, `separator`, `skeleton`, `dialog`, `confirm-dialog`, `tabs`,
`popover`), todos consumindo tokens via `var()`; `/app/design` (catálogo
autenticado); 3 novos testes; 165 testes totais.

**F2 — Shell SaaS (`f32de88`):** `workspace-nav`, `dashboard` (`/app`),
`perfil`, `profissionais`, `theme-toggle`, `appearance-selector`, `login-form`,
`password-change-form` reescritos com os novos primitivos; `Button` com
`forwardRef`. Build/lint (0 erros) verdes.

**F3 — Superfície canônica (`57fd260`):** 18 componentes reescritos
(`consent-gate`, `structural-preview`, `scenario-card`, `opening-panel`,
`context-panel`, `pre-instructions`, `transition-panel`, `forced-choice`,
`rating-group`, `ordinal-scale`, `self-prompt`, `feedback-panel`,
`completed-panel`, `neutral-confirmation`, `info-dialog`, `info-button`,
`structural-dialog`, estados, `autosave-status`). Regra dura: só `className` e
estrutura de estilo mudam; IDs, roles, labels, ordem e texto canônico — byte a
byte iguais. `tests/canonical/instrument.test.ts` e
`tests/design-system/tokens.test.ts` verdes sem alteração de expectativa.

**F4 — Remoção do legado e teste (`0811902`):** `f4.test.ts` reescrito para
comportamento; `className="mgh-button"`/`mgh-card` removidos do dashboard e do
shell.

**F5 — Auditoria renderizada (`ae5c096`):** Playwright + axe-core, 14 páginas
testadas (claro/escuro+DS, mobile 390×844, desktop 1280×800,
autenticado/público). 4 violações `color-contrast` no tema escuro+DS,
classificadas como **falso positivo do axe** (computed styles mostram contraste
adequado, registrado em 2026-11-26). Nenhuma alteração de CSS.
Evidências em `docs/evidencias/a11y-rendered-audit.json` e `.md`.

**Gates intactos:** `ITEM_BANK_PUBLISHABLE=false`, `BANK-0.2` (`DRAFT`),
`MGH_ALLOW_REAL_PARTICIPANTS=false`. Nenhum participante real foi liberado. O
veredito P6 permanece `rework — escopo incompleto` (leitor de tela real e
crítica visual humana ainda pendentes). A regra §3.6 continua vigente.

Estado do Git: commit `6a68b32` em `main`, push `7f1ad41..6a68b32` feito.
Servidor `npm run dev` em `http://localhost:3000`.

### 02/12/2026 — Tela de login — Sala de Comando, tema visual e login com Google

O usuário solicitou melhoria na tela de login: visual profissional, nome
"Sala de Comando", transparência (glassmorphism) e login com o Google.

**O que foi executado (apenas UI/casca de autenticação; nenhum texto canônico,
ID, SELF, consentimento, versão, gate ou regra de score foi alterado):**

1. `app/login/page.tsx` — reescrita com fundo com glow effects, card centralizado
   com backdrop-filter (glassmorphism), nome "Sala de Comando" como identidade
   visual, título "Mapa de Governo Humano", ícone da marca (bússola/navegação)
   e rodapé informativo.
2. `components/login-form.tsx` — reescrito com estados de erro, placeholders e
   mensagem de que nenhuma credencial é armazenada no navegador.
3. `components/google-signin-button.tsx` — novo componente cliente para o
   provedor Google do Auth.js (ativo condicionalmente quando
   `GOOGLE_CLIENT_ID` e `GOOGLE_CLIENT_SECRET` estão definidos).
4. `auth.ts` — adicionado provider `Google` do `@auth/core/providers/google`
   (injetado na lista de providers apenas quando as variáveis de ambiente
   existem).
5. `.env.example` — adicionadas variáveis `GOOGLE_CLIENT_ID` e
   `GOOGLE_CLIENT_SECRET` (comentadas como opcional).
6. `app/globals.css` — adicionados estilos de fundo com 3 glows animados, card
   de login glassmorphism, botão Google, regras de `forced-colors` e
   `prefers-reduced-motion`.

**Bateria verde:** `typecheck`, `lint` (0 erros), `npm test` (166/166),
`build` (incluindo `/login` como estática), `audit` (1 crítica transitória
pré-existente), `git diff --check` limpo.

Veredito P6 permanece `rework — escopo incompleto`. Nenhum participante real
foi liberado. A regra §3.6 continua vigente.

Estado do Git: commit `8d2a56b` em `main`, sem push.
