---
name: evidencia-a11y-renderizada
description: Evidência da auditoria renderizada de acessibilidade da Fase A, com veredito bloqueado até a inspeção manual de leitor de tela e crítica visual
source: execução local em main, varredura automatizada em navegador e build de produção
version: 1.0
status: BLOQUEADO
verified: 2026-11-30
classification: CONFIDENTIAL - METHODOLOGY IP
canonical: false
derived_from:
  - docs/plano-auditoria-acessibilidade.md
  - docs/historico.md
---

# Evidência — Auditoria renderizada de acessibilidade

> **Veredito: `BLOQUEADO`.** A camada automatizada está limpa, mas a frente
> não pode ser aprovada sem leitor de tela real e crítica visual humana.
> Nenhuma afirmação de conformidade WCAG é feita neste documento.

## 1. Escopo e alvo

- Alvo normativo: **WCAG 2.2 AA**. AAA não foi incluído.
- Data: 30/11/2026.
- Commit registrado: `04afa88`.
- Estado do repositório: três arquivos de código/teste modificados localmente
  para as correções desta frente, mais `docs/plano-auditoria-acessibilidade.md`
  e este relatório como arquivos novos. **Não houve commit nem push.**
- Ambiente: PostgreSQL local (`mgh_local`), sessões sintéticas locais e
  `http://localhost:3000` para a varredura em desenvolvimento. O build de
  produção foi verificado em `http://localhost:3001`.
- Navegador: Chrome/Edge headless controlados por CDP. Firefox pt-BR e NVDA
  `2026.3.1` foram instalados e validados; a operação pelo agente foi cancelada
  a pedido do usuário, que fará a inspeção manual. `nvda.ini` foi restaurado de
  `nvda.ini.bak-audit`.
- Nenhuma operação foi feita contra o Neon. Nenhuma URL externa, senha, hash,
  token, cookie real ou dado de participante é registrado aqui.

### Rotas e dimensões

Rotas: `/login`, `/trocar-senha`, `/app`, `/app/mgh`, `/app/perfil` e
`/app/profissionais`.

Estados do instrumento: consentimento, abertura, contexto, instruções,
cenários 01/11/48, transição, SELF, feedback, confirmação de envio, diálogo de
finalização e tela final.

Componentes: diálogos de informação, `Sair da demonstração?`, confirmação de
finalização, sidebar desktop, drawer mobile e quatro estados estruturais
(`loading`, `empty`, `error`, `blocked`).

Matriz automatizada: 1280×800 e 390×844; temas claro, escuro e sistema; zoom
100%, 200% e 400%; `forced-colors`; `prefers-reduced-motion: reduce`.

## 2. Achados corrigidos

| ID | Prioridade | Critério | Evidência | Correção | Verificação |
|---|---|---|---|---|---|
| A11Y-01 | P1 | 4.1.2 / ARIA | `aria-prohibited-attr` em `<div className="mgh-card">` quando `/app` exibia “Nenhum instrumento concedido” | Removido `aria-labelledby` do contêiner; o `id` permanece no `h2` | `tests/workspace/f4.test.ts`; reexecução de axe sem violações |
| A11Y-02 | P1 | 2.5.8 | Link `Visão geral` no cabeçalho de `/app/profissionais` com alvo 20×20 | `.mgh-header .mgh-link` passou a `min-height: 44px`, com hover/foco e regra em `forced-colors` | Medição por CDP sem alvos < 24×24; teste de regressão no mesmo arquivo |

Não há P0 aberto na camada automatizada. Os dois itens acima foram corrigidos
antes da verificação final e permanecem com teste de regressão versionado localmente.

## 3. Cobertura automatizada

Os artefatos temporários ficaram fora do repositório, em
`C:\Users\promo\AppData\Local\Temp\opencode`, e não contêm segredos versionados.

| Suíte | Estados | `violations` | `incomplete` | `overflow` | Alvos < 24×24 |
|---|---:|---:|---:|---:|---:|
| Rotas (`a11y-summary-routes.json`) | 48 | 0 | 0 | 0 | 0 |
| Instrumento (`a11y-summary-instrument.json`) | 52 | 0 | 0 | 0 | 0 |
| Diálogos (`a11y-summary-dialogs.json`) | 24 | 0 | 0 | 0 | 0 |
| Zoom/reflow (`a11y-summary-zoom.json`) | 12 | 0 | 0 | 0 | 0 |
| `forced-colors` + reduced motion (`a11y-summary-motion.json`) | 32 | 8* | 0 | 0 | 0 |

\* Os oito resultados são `color-contrast:serious` somente em `forced-colors`,
em `/login` e `/app/perfil`. Foram triados como falso positivo deste ambiente:
a evidência computada de `a11y-forced-colors-evidence.json` registra oito
estados com `forcedActive: true`, texto e fundo preto/branco ou branco/preto e
razão **21:1** calculada por código, além de anel de foco na cor do sistema.
Nenhuma regra de CSS foi alterada por esse achado. A confirmação manual com
cores forçadas permanece pendente.

### Teclado e foco

`a11y-keyboard.json` registra 59 observações. No modo de desenvolvimento, o
elemento `NEXTJS-PORTAL` apareceu como foco invisível em `/app` e `/app/mgh`;
em `a11y-prod-focus.json`, executado contra o build de produção, não há
elementos `nextjs-portal` nessas rotas. Portanto o artefato é do overlay de
desenvolvimento, não da superfície publicada.

Nas rotas de produção, as oito primeiras posições de Tab foram verificadas:
skip link “Ir para o conteúdo”, controles do cabeçalho e links de navegação,
todos visíveis. Anel de foco observado: `solid 2px rgb(124, 58, 237)`. Os
diálogos e o drawer mantiveram foco inicial, `inert` no conteúdo/skip link,
armadilha de Tab, Escape e retorno ao gatilho.

### Lighthouse

Executado temporariamente via `npx --yes lighthouse`, sem alterar
`package.json` ou lockfile. Relatórios salvos fora do repositório como
`lh-login-mobile.json`, `lh-login-desktop.json`, `lh-app-mobile.json`,
`lh-app-desktop.json`, `lh-perfil-mobile.json`, `lh-perfil-desktop.json`,
`lh-mgh-mobile.json` e `lh-mgh-desktop.json`.

| Combinação | Score de acessibilidade |
|---|---:|
| `/login` — 390×844 e 1280×800 | 1 / 1 |
| `/app` — 390×844 e 1280×800 | 1 / 1 |
| `/app/perfil` — 390×844 e 1280×800 | 1 / 1 |
| `/app/mgh` — 390×844 e 1280×800 | 1 / 1 |

Nenhuma auditoria pontuável falhou. `/trocar-senha` e `/app/profissionais`
não entraram no Lighthouse, mas foram cobertos pela suíte de rotas com axe.

## 4. Bateria de verificação reexecutada

| Comando | Resultado |
|---|---|
| `npm run build` | compilou; `/`, `/api/auth/[...nextauth]`, `/app`, `/app/mgh`, `/app/perfil`, `/app/profissionais` e `/trocar-senha` dinâmicos; `/login` e `/_not-found` estáticos |
| `npm test` | 29 arquivos, 144 testes aprovados |
| `npm run typecheck` | limpo |
| `npm run lint` | limpo |
| `npm run prisma:validate` | schema válido |
| `npm audit --audit-level=high` | `found 0 vulnerabilities` |
| `git diff --check` | limpo |

As preferências sintéticas do banco local foram restauradas ao estado inicial
desta rodada: `owner@example.test` = `DARK`; `mentee@example.test` = `null`
(seguir o sistema). Nenhuma senha foi lida, rotacionada ou exibida.

## 5. Limites e pendências

- **Leitor de tela real:** não executado pelo agente. O usuário cancelou a
  operação com NVDA e fará a inspeção manualmente. Não há transcrição de
  anúncios, modo formulário, navegação por cabeçalhos nem verificação de
  erros anunciados.
- **Crítica visual humana:** não executada. Gates automatizados verdes não a
  substituem.
- **Forced-colors:** a triagem por estilos computados não substitui a inspeção
  manual com o tema de alto contraste do sistema.
- **Conformidade:** nenhuma página ou fluxo é declarado conforme WCAG 2.2 AA.
  A varredura cobre uma amostragem reproduzível, não todos os critérios nem
  todos os percursos possíveis.

## 6. Critério de saída

A frente permanece `BLOQUEADO` até que o usuário registre o resultado da
inspeção manual com NVDA/Firefox e da crítica visual. Depois disso, o
veredito poderá ser atualizado para `APROVADO COM RESSALVAS` se não houver
P0/P1 aberto; a aprovação não deve ser convertida em “conforme” genérico.

O veredito P6 continua **`rework — escopo incompleto`**. Nenhum participante
real foi liberado; gates congelados, textos canônicos, IDs, SELF,
consentimento, Privacy Notice, versões e regra de score permanecem intactos.
A regra §3.6 de `docs/historico.md` continua vigente.
