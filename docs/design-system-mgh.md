---
name: design-system-mgh
description: Documento derivado que descreve o MGH Design System — tokens, primitivos e regras de uso. Não substitui a spec canônica.
version: 0.1
status: DRAFT
canonical: false
derived_from:
  - docs/mgh-design-system/mgh-design-system-01.md
  - app/tokens.css
  - app/mgh-ds-v1.md
  - app/ui-aliases.css
---

# MGH Design System — Documento Derivado

> **Aviso:** Este é um documento derivado (`canonical: false`). A especificação
> canônica permanece em `docs/mgh-design-system/mgh-design-system-01.md`.
> Este documento descreve a implementação atual no código e serve de referência
> para revisão visual. Não é fonte de verdade metodológica.

---

## 1. Visão geral

O MGH Design System é a camada de UI do SaaS MGH (Fase A). Ele consiste em:

- **Camada primitiva** (`app/tokens.css`): valores crus em `oklch`, definidos em
  3 camadas (primitivo → semântico → componente).
- **Camada DS v1.0** (`app/mgh-ds-v1.css`): tradução dos tokens da spec para
  CSS, ativa apenas com `data-ds="mgh-v1"` (tema escuro).
- **Camada de alias** (`app/ui-aliases.css`): `@theme inline` para Tailwind CSS
  4, mapeando utilitários Tailwind para tokens semânticos do MGH.
- **Primitivos de UI** (`components/ui/`): 15 componentes sobre
  `@base-ui/react` + `cva` + `cn()`.
- **Tailwind CSS 4**: framework utilitário, consumindo os tokens via `@theme`.

---

## 2. Tokens

### 2.1 Camada primitiva (`--mgh-primitive-*`)

Valores crus (paleta, espaçamento, tipografia, raio, sombra, movimento). São
os únicos com valores de cor crus (`oklch`). Definidos em `:root` e sobrescritos
em `:root[data-theme="dark"]`.

### 2.2 Camada semântica (`--mgh-color-*`, `--mgh-space-*`, etc.)

Nomes por função (superfície, texto, borda, ação, foco, perigo, positivo,
cautela, esqueleto). Theme-aware: valor claro em `:root`, valor escuro em
`[data-theme="dark"]` e no espelho `@media (prefers-color-scheme: dark)`.

### 2.3 Camada DS v1.0 (`--mgh-ds-*`)

Definida apenas em `[data-ds="mgh-v1"]`. Sobrescreve os tokens semânticos
quando o tema escuro com DS está ativo. Inclui cores por fator (dominance,
influence, steadiness, compliance, visual, auditory, kinesthetic) que são
**material de relatório do mentor, não de superfície do participante** — veja
`SPECIFICATION CONFLICT` abaixo.

---

## 3. Primitivos de UI (`components/ui/`)

| Componente | Base | Notas |
|---|---|---|
| `Button` | `@base-ui/react` | forwardRef, variantes default/destructive/outline/secondary/ghost/link |
| `Input` | nativo (HTML) | |
| `Label` | nativo (HTML) | |
| `Textarea` | nativo (HTML) | |
| `Card` / `CardContent` / `CardHeader` / `CardTitle` / `CardDescription` / `CardFooter` | nativo (HTML) | |
| `Badge` | nativo (HTML) | variantes default/secondary/destructive/outline |
| `Separator` | nativo (HTML) | |
| `Skeleton` | nativo (HTML) | |
| `Checkbox` | `@base-ui/react/checkbox` | |
| `RadioGroup` / `RadioGroupItem` | `@base-ui/react/radio-group` + `@base-ui/react/radio` | |
| `Select` + subpartes | `@base-ui/react/select` | |
| `Dialog` + subpartes | `@base-ui/react/dialog` | mantém `inert`/foco customizado |
| `ConfirmDialog` | `@base-ui/react/dialog` | variantes default/danger/warning, estado pending |
| `Tabs` + subpartes | `@base-ui/react/tabs` | |
| `Popover` + subpartes | `@base-ui/react/popover` | |

Todos consomem tokens semânticos via `var()`. Nenhum usa `#hex`, `oklch()` ou
nomes de paleta diretamente.

---

## 4. Tema

O tema é controlado por `data-theme="light|dark"` (Fase A) e
`data-ds="mgh-v1"` (DS v1.0, só escuro). O script de boot em
`app/layout.tsx` aplica o tema antes da primeira pintura. A fonte autoritativa
é o campo `appearance_preference` do `User`; o cookie `mgh-appearance` é
apenas espelho validado.

- **Claro**: camada P6 (`app/tokens.css`), `next/font` Inter.
- **Escuro sem DS**: camada P6 sobrescrita por `:root[data-theme="dark"]`.
- **Escuro com DS**: camada DS v1.0 (`app/mgh-ds-v1.css`) sobrescreve os tokens
  semânticos.

---

## 5. Regras de uso

1. **Um só vocabulário de token.** Não definir valores de cor crus em
   componentes. Usar `--mgh-color-*` ou utilitários Tailwind (`--color-*`).
2. **Não duplicar tokens.** `--mgh-ds-*` só existe com
   `data-ds="mgh-v1"`. A camada de alias (`--ui-*`) resolve a troca de tema.
3. **Não rodar `npx shadcn init`.** Ele sobrescreve `app/globals.css` e injeta
   tema próprio.
4. **Cor por significado, não por acaso.** A paleta D/I/S/C da spec é material
   de relatório do mentor. Não usar cores por hash de título (padrão Dracula do
   `dgbcomex` rejeitado).
5. **Fonte:** Inter via `next/font` (self-hosted). Sem `@import` do Google
   Fonts.

---

## 6. SPECIFICATION CONFLICT

A spec `docs/mgh-design-system/mgh-design-system-01.md` exibe KPI
`Dominância (PC.D)`, badge `Approved`, `Elevado`, `Entropia` e cores por fator
D/I/S/C. Esse material é de **relatório do mentor**, não de tela do
participante. Não entrar na superfície `/app/mgh`. Decisão de exibição de
D/I/S/C cabe à autoridade MGH.

---

## 7. O que não faz parte deste documento

- Texto canônico do instrumento (48 cenários, PRC, SELF, consentimento) — em
  `lib/canonical/instrument.ts`, byte a byte de `docs/002`.
- Regras de score, gates, versões — em `lib/config/versions.ts`.
- Modelo de dados, RLS, migrations — em `prisma/`.
- Banco de dados — Neon é a única fonte operacional.

---

## 8. Status da acessibilidade

A auditoria renderizada (axe em navegador real, Lighthouse, teclado,
forced-colors, leitor de tela) **não foi completada**. Requer Playwright, que
não está instalado neste repositório. O veredito P6 permanece
`rework — escopo incompleto`.
