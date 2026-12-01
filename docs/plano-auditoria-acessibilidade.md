---
name: plano-auditoria-acessibilidade
description: Plano aprovado para a auditoria renderizada de acessibilidade da Fase A
source: docs/historico.md
version: 0.1
status: APROVADO — EM EXECUÇÃO
verified: 2026-11-30
classification: CONFIDENTIAL - METHODOLOGY IP
canonical: false
---

# Plano — Auditoria renderizada de acessibilidade

> Frente aberta em 30/11/2026. Este documento é derivado e não altera
> metodologia, textos canônicos, IDs, SELF, consentimento, Privacy Notice,
> versões, gates nem regra de score.

## 1. Alvo e decisões aprovadas

- Alvo normativo: **WCAG 2.2 AA**. AAA fica de fora salvo pedido explícito.
- Etapa manual: o usuário autorizou instalar **NVDA + Firefox**; o agente
  tentará operar o leitor de tela. A **crítica visual humana continua sendo
  responsabilidade do usuário**.
- Ferramentas: **nenhuma dependência será adicionada** a `package.json` ou ao
  lockfile. Serão usados CDP/Lighthouse temporários fora do repositório.
- Autenticação para rotas protegidas: cookie de teste sintético local, sem ler,
  rotacionar ou exibir senha. Nenhuma operação contra o Neon nesta frente.

## 2. Escopo

### Rotas

- `/login`
- `/trocar-senha`
- `/app`
- `/app/mgh`
- `/app/perfil`
- `/app/profissionais`

### Estados do instrumento

Consentimento, abertura, contexto, instruções, 48 cenários, PRC, transição,
SELF, feedback, confirmação de envio e tela final.

### Componentes e estados estruturais

- `StructuralDialog`: botões “i”, `Sair da demonstração?` e confirmação de
  finalização.
- `workspace-nav`: sidebar desktop e drawer mobile.
- Quatro estados estruturais: `loading`, `empty`, `error`, `blocked`.
- Temas claro e escuro; `forced-colors`; `prefers-reduced-motion: reduce`.

### Matriz

| Dimensão | Valores |
|---|---|
| Viewports | 1280×800 e 390×844 |
| Zoom | 100%, 200%, 400% |
| Temas | claro, escuro, sistema |
| Navegador | Chrome/Edge via CDP; Firefox para NVDA |
| Leitor de tela | NVDA (instalação autorizada) |
| Build | registrar `git rev-parse --short HEAD` no relatório |

### Fora de escopo

`docs/001`, `docs/002/**`, `.env`, Neon, texto canônico, IDs de opção, SELF,
consentimento, Privacy Notice, versões congeladas, gates, regra de score,
persistência de resposta, D/I/S/C e participantes reais.

## 3. Fases e critérios de aceite

### Fase 0 — Delimitação

- Registrar alvo AA, build/commit, rotas, estados e matriz.
- **Aceite:** este documento existe e está `APROVADO — EM EXECUÇÃO`.

### Fase 1 — Preparação

- Subir `npm run dev` em `http://localhost:3000`.
- Confirmar banco local, cookie de teste sintético e acesso às rotas.
- Instalar NVDA + Firefox com autorização do usuário.
- **Aceite:** rotas carregam; NVDA e Firefox disponíveis ou limitação registrada.

### Fase 2 — Automatizado

- Repetir axe/Lighthouse temporários em claro/escuro e nos dois viewports.
- Verificar teclado, ordem de foco, foco visível/não oculto, `inert`, alvos
  24×24, reflow 200/400%, forced-colors e reduced-motion.
- **Aceite:** `violations: []` e `incomplete: []`, ou cada achado registrado com
  URL, tema, viewport, passos, saída e critério WCAG.

### Fase 3 — Manual

- Tab/Shift+Tab sem mouse; APG dos diálogos e do drawer; formulários;
  leitor de tela; zoom/reflow; cores forçadas; reduced motion.
- Repetir em claro/escuro e 1280×800 / 390×844.
- **Aceite:** cada item marcado como executado ou com limitação explícita.

### Fase 4 — Correções

- Somente se houver P0/P1. Cada correção com teste de regressão e commit
  separado. Nada canônico é alterado.
- **Aceite:** zero P0; P1 com dono, prazo e aprovação explícita.

### Fase 5 — Relatório

- Escrever `docs/evidencias/a11y-renderizada.md` com veredito `BLOQUEADO` ou
  `APROVADO COM RESSALVAS`; nunca “conforme” sem manual.
- Atualizar os quatro documentos operacionais antes de commit/push (§3.7).
- **Aceite:** relatório com cobertura, limites e evidências anexadas; push
  somente com autorização.

## 4. Regras permanentes aplicáveis

- §3.6: nunca inventar; na dúvida, parar e perguntar.
- §3.7: atualizar quatro documentos antes de todo commit e todo push.
- Commits por feature; push somente em `origin` com autorização.
- Nenhuma URL, senha, hash, token ou segredo versionado.
