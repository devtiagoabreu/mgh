---
name: 02-sistema-saas-motores-e-papeis
description: Decisão PROD-SYS-001 — SaaS como sistema, MGH como motor/ferramenta, papéis MENTOR_OWNER/OWNER/PROFESSIONAL
source:
  - "decisão do usuário — 02/12/2026"
  - "docs/002/decisoes/01-saas-multitenant-mentor-mentorados.md (PROD-TEN-001)"
version: 0.1
status: CANONICAL_DECISION
verified: 2026-12-02
classification: CONFIDENTIAL - METHODOLOGY IP
canonical: true
---

# PROD-SYS-001 — Sistema SaaS, motores e papéis

## 1. Decisão

O **SaaS é o sistema**. O **MGH é um motor/ferramenta** que roda dentro do
SaaS — não é o sistema. Toda ferramenta criada aparece no workspace do
`MENTOR_OWNER`, que a concede aos `OWNERs`; cada `OWNER` cadastra seus
`PROFESSIONALs` e lhes concede o acesso às ferramentas (ex.: MGH).

Revoga e substitui `PROD-TEN-001` nos itens de papéis e concessão. O
`PLATFORM_ADMIN` e o `MENTEE` deixam de existir como papéis ativos.

## 2. Papéis ativos (apenas estes três)

| Papel | Quem é | Onde atua | O que faz |
|---|---|---|---|
| `MENTOR_OWNER` | Dono e administrador do sistema | Tenant de plataforma (global) | Administra o sistema, cria/concede ferramentas aos `OWNERs`, revoga concessões (cascateia) |
| `OWNER` | Cliente do sistema | Tenant próprio (um por OWNER) | Cadastra `PROFESSIONALs` no seu workspace, concede/revoga ferramentas a eles |
| `PROFESSIONAL` | Usuário cadastrado do workspace do OWNER | Workspace do seu `OWNER` | Recebe ferramentas concedidas (ex.: MGH) e responde aos instrumentos |

**Só existe isso.** Não há papel `PLATFORM_ADMIN`, `MENTEE`, `ADMIN`, nem
outro não listado acima.

## 3. Cadeia de concessão de ferramentas

```
MENTOR_OWNER  → concede ferramenta →  OWNER  → cadastra PROFESSIONAL → concede ferramenta → PROFESSIONAL
```

- Toda ferramenta criada aparece primeiro no workspace do `MENTOR_OWNER`.
- O `MENTOR_OWNER` concede a ferramenta a um ou mais `OWNERs`.
- Cada `OWNER` cadastra seus próprios `PROFESSIONALs` e concede a ferramenta
  a eles.
- **Revogação do `MENTOR_OWNER` cascateia:** se o mentor revoga uma ferramenta
  de um `OWNER`, os `PROFESSIONALs` daquele `OWNER` perdem o acesso.
- Cada usuário tem exatamente um papel; um usuário não acumula papéis.

## 4. Bancos

- **Neon é o único banco operacional.** Banco local não faz parte deste
  escopo e não será citado como fonte operativa.
- `PLATFORM_ADMIN` do `PROD-TEN-001 v0.2` fica registrado como conflito
  resolvido e não existe no modelo ativo.

## 5. Registro de alteração — 02/12/2026 (v0.1)

- `PROD-SYS-001 v0.1` criado para registrar as decisões canônicas do
  usuário sobre sistema, motores e papéis.
- `PROD-TEN-001 v0.3` revisado para refletir o novo modelo de papéis e a
  cadeia de concessão.
- Alisson Campos permanece como mentor/autor do guia didático; o
  `MENTOR_OWNER` do sistema é `podcasthumanizando@gmail.com`.
- Nenhum texto canônico de instrumento, sequência, scoring, regra de
  interpretação ou Fase A foi alterado.

## 6. Conflito resolvido

`PROD-TEN-001 v0.2` definia `PLATFORM_ADMIN`, `MENTOR_OWNER`, `MENTEE` e
registrava Alisson Campos como primeiro `MENTOR_OWNER`. Este documento
reduz o vocabulário ativo a `MENTOR_OWNER`, `OWNER` e `PROFESSIONAL`;
`PLATFORM_ADMIN` e `MENTEE` saem do uso. O conflito está registrado como
resolvido por decisão do usuário em 02/12/2026.
