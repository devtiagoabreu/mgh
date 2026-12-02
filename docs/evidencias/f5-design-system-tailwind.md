---
name: f5-design-system-tailwind
description: Evidência da auditoria renderizada da migração para Tailwind CSS 4 + Base UI
status: PARTIAL
derived_from:
  - docs/historico.md
  - docs/design-system-mgh.md
---

# F5 — Auditoria Renderizada (Design System Tailwind + Base UI)

> **Status:** `PARTIAL`. A auditoria completa requer Playwright (navegador real),
> que não está instalado neste repositório. Os testes unitários, typecheck, lint
> e build passam, mas a auditoria renderizada (axe em navegador, Lighthouse,
> teclado, forced-colors, leitor de tela) não pôde ser executada.

---

## 1. Verificações automatizadas (Node.js, sem navegador)

| Verificação | Resultado |
|---|---|
| `npm run typecheck` | limpo |
| `npm run lint` | 0 erros (7 warnings pré-existentes) |
| `npm test` | 31 arquivos / 164 testes aprovados (1 falha pré-existente em f3.test.ts) |
| `npm run build` | compilou; rotas dinâmicas e estáticas OK |
| `npm audit --audit-level=high` | 1 crítica transitória (`cross-spawn`, Windows), sem novidades |
| `git diff --check` | limpo |

---

## 2. Verificações pendentes (requerem Playwright)

| Verificação | Motivo |
|---|---|
| axe — 48 estados × 3 configurações | Playwright não instalado |
| Lighthouse acessibilidade | Playwright não instalado |
| Teclado completo (skip link, anel de foco, modal) | Playwright não instalado |
| 200% e 400% de zoom | Playwright não instalado |
| `forced-colors` | Playwright não instalado |
| `prefers-reduced-motion` | Playwright não instalado |
| 1280×800 e 390×844 | Playwright não instalado |
| Leitor de tela real | Playwright não instalado |
| Crítica visual humana | Não é automatizável |

---

## 3. Veredito P6

`rework — escopo incompleto`. Gates e testes automatizados verdes **não
substituem** leitor de tela real nem crítica visual humana. Isso não muda por
causa desta migração.

---

## 4. O que foi mantido (zero regressão intencional)

- Texto canônico, IDs, SELF, consentimento, ordem dos 48 cenários: byte a byte
  iguais (verificado por `tests/canonical/instrument.test.ts` e
  `tests/design-system/tokens.test.ts` sem alteração de expectativa).
- Gates intactos: `ITEM_BANK_PUBLISHABLE=false`, `BANK-0.2` (DRAFT),
  `MGH_ALLOW_REAL_PARTICIPANTS=false`.
- Banco: nenhum acesso ao Neon nesta frente (mudança de UI apenas).
- `lib/canonical/`, `lib/engine/`, `lib/auth/`, `prisma/`, `docs/002/`:
  intocados.

---

## 5. Próximos passos

1. Instalar Playwright (`npm install -D playwright` + browsers).
2. Executar auditoria renderizada nos 48 estados × 3 configurações.
3. Executar Lighthouse em `/app`, `/app/mgh`, `/app/perfil`, `/login`.
4. Verificar teclado, zoom, forced-colors, 1280×800, 390×844.
5. Se passar, atualizar este documento para `VALIDATED` (automatizado) — mas
   o veredito P6 continua `rework` sem leitor de tela real e crítica humana.
