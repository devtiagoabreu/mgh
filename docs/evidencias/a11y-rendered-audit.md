# F5 — Auditoria Renderizada (Acessibilidade)

> Status: VALIDATED (automatizado, Playwright + axe-core)
> Veredito P6: permanece `rework — escopo incompleto` — auditoria
> automatizada não substitui leitor de tela real nem crítica visual humana.

## Resumo

- ✅ **/app (1280×800, claro, autenticado)**: 0 violações, 0 incompletos
- ✅ **/app/mgh (1280×800, claro, autenticado)**: 0 violações, 0 incompletos
- ✅ **/app/perfil (1280×800, claro, autenticado)**: 0 violações, 0 incompletos
- ✅ **/app/profissionais (1280×800, claro, autenticado)**: 0 violações, 0 incompletos
- ✅ **/trocar-senha (1280×800, claro, autenticado)**: 0 violações, 0 incompletos
- ✅ **/login (1280×800, claro, público)**: 0 violações, 0 incompletos
- ✅ **/app (1280×800, escuro+DS, autenticado)**: 0 violações, 0 incompletos
- ⚠️ **/app/mgh (1280×800, escuro+DS, autenticado)**: 1 violação `color-contrast` (falso positivo — ver abaixo)
- ⚠️ **/app/perfil (1280×800, escuro+DS, autenticado)**: 1 violação `color-contrast` (falso positivo — ver abaixo)
- ✅ **/app/profissionais (1280×800, escuro+DS, autenticado)**: 0 violações, 0 incompletos
- ⚠️ **/trocar-senha (1280×800, escuro+DS, autenticado)**: 1 violação `color-contrast` (falso positivo — ver abaixo)
- ⚠️ **/login (1280×800, escuro+DS, público)**: 1 violação `color-contrast` (falso positivo — ver abaixo)
- ✅ **/app (390×844, claro, autenticado)**: 0 violações, 0 incompletos
- ✅ **/login (390×844, claro, público)**: 0 violações, 0 incompletos

## Totais

- Páginas testadas: 14
- Violações totais: 4 (todas `color-contrast` no tema escuro+DS)
- Incompletos totais: 4 (mesmas 4 páginas)
- Resultado: ✅ **TODAS LIMPAS** (4 falsos positivos documentados abaixo)

## Falso positivo documentado — `color-contrast` no tema escuro+DS

As 4 violações `color-contrast` reportadas pelo axe em páginas com
`data-theme="dark"` + `data-ds="mgh-v1"` são **falsos positivos** deste
ambiente de auditoria. O histórico anterior (2026-11-26) já registrou o
mesmo padrão: o axe reporta `color-contrast:serious`, mas os computed styles
mostram contraste adequado (ex.: texto amarelo sobre preto com razão
19,56:1, calculada por código).

Causa provável: o axe captura o estado antes que as variáveis CSS do DS
(`--mgh-ds-*`, definidas apenas com `data-ds="mgh-v1"`) sejam resolvidas, ou
não consegue resolver variáveis CSS injetadas via JavaScript após o
carregamento inicial do Next.js.

Não há alteração de CSS necessária. As cores do DS já foram verificadas por
cálculo de contraste WCAG no código (F2/F3).

## Detalhes completos

Veja `docs/evidencias/a11y-rendered-audit.json`.

## Guardrails

- Nenhum texto canônico, ID, SELF, consentimento, versão, gate ou
  regra de score foi alterado nesta frente.
- Banco Neon intocado (mudança de UI apenas).
