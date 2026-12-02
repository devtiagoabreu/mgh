---
name: guia-didatico-fase-a
description: Guia didático da Fase A do MGH™ — cronograma, estrutura e ferramentas em linguagem simples
author: Alisson Campos
developer: Tiago de Abreu
source: docs/historico.md
version: 0.1
status: DERIVED_EXPLANATORY
verified: 2026-11-30
classification: CONFIDENTIAL
canonical: false
derived_from:
  - docs/historico.md
  - docs/plano-de-desenvolvimento.md
  - docs/horas-de-desenvolvimento.md
  - docs/evidencias/integracao-final.md
  - docs/governanca/01-gate-de-crise.md
  - docs/governanca/02-claims-e-evidencia.md
  - docs/governanca/03-consentimento-e-privacidade.md
  - docs/002/00-mapa-de-fatiamento.md
---

# MGH™ — Guia Didático da Fase A

> Escrito por **Alisson Campos**, mentor do projeto, para quem precisa
> entender o projeto sem precisar saber programar.
> Desenvolvido por **Tiago de Abreu**.
>
> Procedência de Alisson Campos: `https://alissoncampos.com/`
> (consultado em 26/11/2026) — mentor de gestores, fundador da M2M
> (Mentoria para Gestores) e criador do GTalk.
>
> Data de referência: **26 de novembro de 2026**.
> Atualização operacional: **29 de novembro de 2026**.

---

## 1. Antes de começar: o que é este guia

Este arquivo é uma **tradução para linguagem simples** dos documentos
técnicos do projeto. Ele responde a três perguntas:

1. O que estamos construindo?
2. Onde paramos e o que já foi feito?
3. Que estrutura e ferramentas estamos usando?

**O que ele NÃO faz:**

- não cria regra metodológica nova;
- não autoriza publicar texto de cenário, opção, SELF ou consentimento;
- não substitui os documentos oficiais;
- não "resolve" divergência entre fontes.

**Regra de precedência:** em caso de conflito, vale o anexo canônico
(`ANX-*`), depois o documento narrativo e, por último, o histórico de
conversa. Conflito entre fontes se chama `SPECIFICATION CONFLICT` e é
registrado — nunca é decidido em silêncio por quem está escrevendo.

Analogia: pense neste guia como o **folder explicativo de um processo**,
não como o processo em si. O processo está nos anexos canônicos.

---

## 2. O projeto em poucas palavras

**MGH** significa **Mapa de Governo Humano™** — grafia canônica conforme
`docs/002`. É uma metodologia experimental de pesquisa, aplicada em um
piloto chamado **Fase A — Pilot Core**, primeiro e único escopo autorizado
neste momento.

Na prática, é um instrumento com **48 cenários** e **56 respostas
pontuáveis**, aplicado em ordem fixa, com regras muito rigorosas para que
o resultado **não vire rótulo de pessoa**.

### O que o MGH NÃO é

| Não é | Por que isso importa |
|---|---|
| Terapia ou diagnóstico | Ninguém aqui faz laudo, indica remédio ou trata pessoa |
| Laudo psicológico | Não há conclusão clínica sobre ninguém |
| Avaliação de competência | Não mede "inteligência", "maturidade" ou "caráter" |
| Decisão de RH | Não serve para contratar, promover, demitir ou punir |
| Relatório ao participante | A Onda 0 termina com confirmação neutra, sem perfil |

### Analogia que ajuda

É como um **questionário de pesquisa com lacre**: a pessoa responde, o
conteúdo bruto fica guardado e intocável, o cálculo é feito depois por uma
regra fixa — e mesmo assim ninguém pode transformar aquilo em "o tipo de
pessoa que ela é".

As perguntas e as respostas **não estão disponíveis em texto final**.
O banco de itens (`BANK-0.2`) continua em estado `DRAFT`. No protótipo,
usamos apenas `[PLACEHOLDER SINTÉTICO — NÃO CANÔNICO]`.

---

## 3. Quem é quem

| Papel | Na prática | Nomes / estado |
|---|---|---|
| `Alisson Campos` | **Mentor do projeto e autor deste guia.** Fundador da M2M (Mentoria para Gestores) e criador do GTalk, conforme `https://alissoncampos.com/`. Autoridade metodológica, não é o `MENTOR_OWNER` do sistema | — |
| `Tiago de Abreu` | **Desenvolvedor do projeto.** Não é o mentor nem o autor deste guia | — |
| `MENTOR_OWNER` | Dono e administrador do sistema. Concede ferramentas (ex.: MGH) aos clientes (`OWNER`) | `podcasthumanizando@gmail.com` |
| `OWNER` | Cliente do sistema. Tem um workspace próprio (tenant). Cadastra seus profissionais e concede ferramentas a eles | `areareversa@gmail.com`, `entrelinhasdocodigo@gmail.com`, `imprevistosdocaos@gmail.com` |
| `PROFESSIONAL` | Usuário cadastrado no workspace de um cliente. Responde aos instrumentos (ex.: MGH) | `devtiagoabreu@gmail.com`, `drrafaelmonteiroterapeuta@gmail.com` |

**Regras:**
- Só existem esses três papéis. Não há `PLATFORM_ADMIN`, `MENTEE` nem `MENTOR_ASSISTANT`.
- Toda ferramenta criada aparece no workspace do `MENTOR_OWNER`, que a concede aos `OWNERs`.
- Cada `OWNER` cadastra seus `PROFESSIONALs` e lhes concede o acesso às ferramentas.
- Revogação do `MENTOR_OWNER` cancela o acesso de todos os `PROFESSIONALs` daquele `OWNER`.
- Participantes reais **bloqueados** até liberação legal.

**Regra humana central:** toda decisão que afeta uma pessoa ou encerra uma
etapa carrega **nome de quem decidiu, data e justificativa escrita**.

**Regra da IA:** a inteligência artificial está **fora da Fase A**. Ela não
pontua, não interpreta, não classifica risco, não resume campo livre e não
toma decisão.

---

## 4. Cronograma de desenvolvimento

Esta seção tem três visões do mesmo caminho: a sequência de eventos, as
etapas de trabalho (P0 a P7) e os commits no Git.

### 4.1 A sequência de eventos — 25/11/2026

Tudo abaixo aconteceu em **25 de novembro de 2026**, nesta ordem:

| # | O que aconteceu | Em palavras simples |
|---|---|---|
| 1 | `docs/001` inventariado | Os 11 arquivos originais foram localizados e preservados |
| 2 | 11 fontes convertidas em 47 fatimentos | Os arquivos originais foram "fatiados" em pedaços menores e organizados em `docs/002`, com validação de que nada se perdeu |
| 3 | `context.md`, mapa mestre e `llms.txt` criados | Criamos a porta de entrada e o índice do contexto canônico; resumos duplicados foram removidos |
| 4 | Decisão `PROD-TEN-001` registrada | Definimos que o sistema é multitenant: cada mentor tem seu espaço, separado dos demais |
| 5 | Commit `de13285` enviado; remoto virado SSH | O contexto canônico entrou na `main` e o GitHub passou a usar autenticação SSH |
| 6 | `exemplo_projeto_mgh.txt` analisado | Classificado como despejo de conversa de IA: serviu só como checklist, nunca como regra. Arquivo descartado em 26/11 com autorização |
| 7 | Plano consolidado por 3 frentes | Arquitetura, design/acessibilidade e psicologia/governança revisaram o plano; ele foi aprovado |
| 8 | Branch de trabalho criada | `feature/mgh-phase-a-foundation` criada; `.env`, `.env.example` e o plano entraram |
| 9 | P0 concluído | Versões, papéis e regras travados; 11 testes verdes |
| 10 | P5 concluído | Motor de cálculo determinístico, 9 casos de ouro, 14 testes |
| 11 | Governança documentada | Gate de crise, níveis de evidência e checklist de consentimento; divergência `REPEAT_*` registrada |
| 12 | P6 estrutural concluído | Tokens de cor, componentes e acessibilidade projetada; veredito de design ficou `rework` |
| 13 | P1/P2 concluídos | 17 modelos com tenant, RLS `FORCE`, banco somente-acrescentar, 23 testes de dados |
| 14 | Integração final verde | Todos os comandos passaram: 48 testes no total, build OK, nenhuma vulnerabilidade alta |

### 4.2 As etapas de trabalho — P0 a P7

Cada etapa tem uma **trava** (gate): se o requisito não estiver satisfeito,
a etapa seguinte não começa.

| Etapa | Nome simples | O que é | Situação em 26/11 |
|---|---|---|---|
| **P0** | Contrato e configuração | Fixar versões, papéis e a origem do `tenantId` | **Concluída** (`47f2bbf`) |
| **P1** | Identidade e permissões | Quem pode entrar e o que cada papel pode ver, com travas no banco | **Concluída estaticamente** (`57611d3`); falta teste em banco real |
| **P2** | Dados e acesso | Plantas do banco, resposta bruta intocável, recomputação do score | **Concluída estaticamente** (`57611d3`); falta teste em banco real |
| **P3** | Registro da sequência | Anotar contagens e ordem fixa, sem escrever nenhum texto do instrumento | Contagens em `lib/config/versions.ts`; por listagem de `docs/evidencias/`, não há arquivo de evidência próprio desta etapa |
| **P4** | Respostas e fechamento | Salvar respostas e fechar a run uma vez só, sem duplicar | Regras descritas no plano; por listagem de `docs/evidencias/`, não há arquivo de evidência próprio desta etapa |
| **P5** | Motor de score | Cálculo puro: mesmos dados + mesmas versões = mesmo resultado sempre | **Concluído** (`e4748c4`) |
| **P6** | Tela do participante | Consentimento, 48 cenários, SELF, feedback e confirmação neutra | **Estrutura concluída** (`51e1424`); auditoria visual pendente; veredito `rework` |
| **P7** | Painel e publicação | Números agregados, governança, deploy e restore testado | **Não iniciado**; depende dos bloqueios da seção 6 |

**As travas, resumidamente:** `G0` versão/papel/tenant claros · `G1`
permissões e auditoria no servidor · `G2` sem dado pessoal em tabela
analítica · `G3` nenhum texto inventado publicado · `G4` fechamento sem
duplicidade · `G5` motor determinístico · `G6` bloqueios legais fechados
antes de participante real · `G7` restore testado e RPO/RTO decididos.

### 4.3 Os commits — o "carimbo" de cada entrega

| Commit | Onde | Entrega |
|---|---|---|
| `de13285` | `main` | Contexto canônico `002` + decisão multitenant |
| `47f2bbf` | branch | Fundação/P0: versões, gates, papéis, contrato de tenant, CI |
| `e4748c4` | branch | P5: Score Engine determinístico e golden cases |
| `f3a2ef4` | branch | Governança humana, plano/evolução e README |
| `51e1424` | branch | P6 estrutural: tokens em 3 camadas, componentes, acessibilidade projetada |
| `57611d3` | branch | P1/P2: modelo tenant-scoped, RLS `FORCE`, DAL, seed sintético |
| `3009899` | branch | Evidência final de integração |
| `36d8778` | `main` | F0: Auth.js com Credentials e sessão tenant-scoped |
| `6001748` | `main` | Registro documental de F0, remoção do legado e PostgreSQL local |
| `d1b5c8b` | `main` | F5.1: troca obrigatória de senha no primeiro acesso |
| `03fb62e` | `main` | F5.1: cadastro de profissionais e grants condicionais |
| `6aa0638` | `main` | F5.1: plano, evidência e registros operacionais |

**Situação do Git hoje:** a Fase A vive somente em `main`. As branches
`feature/mgh-phase-a-foundation` e `docs/002-contexto-canonico` foram
removidas após merge; nenhum commit foi perdido. **Nenhum PR foi aberto.**
As frentes F0 e F5.1 foram publicadas em `main` com push autorizado pelo
usuário. Neste ciclo, a correção da reconcessão de grant e o registro da
evidência foram comitados em features separadas e publicados em `origin`.
Commits continuam sendo feitos por feature — nunca numa alteração única
gigante. Todo commit ou push é precedido pela atualização dos quatro
documentos operacionais (regra §3.7 do histórico).

### 4.4 Quanto tempo cada entrega levou

O arquivo `docs/horas-de-desenvolvimento.md` estima o esforço de cada
feature a partir das linhas versionadas. Ele não mediu tempo com
cronômetro: usou taxas declaradas (50 linhas de código por hora, 150 de
documentação e 1.500 de conversão assistida) e marcou tudo como
`ESTIMATIVA`.

Em linguagem simples: é como contar quantas páginas um redator escreveu
para calcular, de forma aproximada, quanto tempo levou. Serve para planejar, não para
cobrar nem para provar trabalho.

- Features já publicadas (incluindo F0 e a remoção do login legado):
  **≈ 266 h 30 min estimadas**.
- Frente de modal de saída, cabeçalho e ícones, código em `d430a12`, com
  registro documental e push autorizados: **≈ 4 h 15 min estimadas**.
- Frente F0 (autenticação real) e F0.1 (remoção do legado): ≈ 12 h 50 min
  e ≈ 5 h 10 min estimadas, respectivamente; ambas com commit e push
  autorizados.
- Ambiente local operacional e registro documental deste ciclo: ≈ 30 min
  estimados.
- F5.1 (schema, cadastro de profissionais, grants e troca de senha):
  ≈ 32 h 30 min de código e ≈ 3 h 25 min de registro documental, estimados.
- Fechamento da Fase 0 (reconcessão, privilégios de runtime, E2E e evidência):
  ≈ 1 h 5 min de código e ≈ 2 h 10 min de documentação, estimados.
- Features futuras: faixas macro (P3, P4, P7, pendências legais e de
  recuperação) no próprio documento.

---

## 5. O que já foi verificado

Estes são os comandos executados na integração final, com a tradução do
que cada um faz:

| Comando | Tradução | Resultado |
|---|---|---|
| `npm audit --audit-level=high` | Procura falhas de segurança conhecidas nas dependências | 0 vulnerabilidades |
| `npm run prisma:validate` | Confere se o "projeto do banco" está válido | Válido |
| `npm run prisma:generate` | Gera o código que conversa com o banco | Prisma Client v7.10.1 gerado |
| Remoção do login antigo | Exclui as tabelas e o código do usuário único de teste | Migration aplicada; banco atualizado com 4 migrations |
| `npm run lint` | Revê estilo e erros comuns de código | Limpo |
| `npm run typecheck` | Confere tipos (evita erro de "tipo errado") | Limpo |
| `npm test` | Roda os testes automáticos | 11 arquivos, 59 testes passaram |
| `npm run build` | Monta a versão de produção | Compilou; `/`, `/api/auth/[...nextauth]` e `/app` dinâmicos; `/login` e `/_not-found` estáticos |
| axe + Lighthouse | Verifica acessibilidade renderizada | 48 estados sem violações; score `1` no mobile e no desktop |
| Fluxo real em navegador (CDP) | Entra, erra a senha, entra certo, abre o instrumento e encerra a sessão | 8 verificações positivas; senha errada mostra só mensagem genérica |
| `git diff --check` | Procura espaços/quebras de linha problemáticos | Limpo |

Na frente mais recente, o modal do `Sair` passou a oferecer `Encerrar sessão`
e `Reiniciar sequência MGH`. Reiniciar volta ao consentimento sem sair do
login; encerrar leva ao login. Os botões “i” e o controle de tema são ícones
de 32×32 px, e o “i” de consentimento fica dentro do cartão, ao lado do
título. Tudo isso foi reauditado nos dois temas e nos dois tamanhos de tela,
sem alterar texto canônico nem regra de score.

Na frente atual, o acesso passou a usar e-mail e senha com Auth.js. O e-mail
fica em um registro global; a senha fica guardada como hash. O programa só
consulta o workspace depois de conferir a senha. O “crachá” da sessão sai
assinado e é conferido de novo antes de virar permissão de banco. As rotas
são `/login` para entrar, `/app` para a área autenticada e `/` apenas para
redirecionar. A migration foi aplicada, o banco recebeu três identidades
sintéticas e o fluxo foi conferido no navegador: sem sessão, `/` leva ao
login; senha errada mostra só a mensagem genérica; login correto abre `/app`;
`Sair` abre a confirmação e `Encerrar sessão` volta ao login, que volta a
bloquear o acesso. O login antigo, com um único usuário local, foi removido:
tabelas, código, script e variáveis legadas saíram do projeto. Isso não mudou
texto canônico, regra de score nem o fluxo agora ativo. Nenhuma pessoa real
participou e nada foi publicado.

A frente mais recente guarda a escolha de aparência no cadastro da pessoa. O
botão sol/lua continua mudando a tela na hora, mas agora a escolha é salva: um
cookie de leitura rápida ajuda a abrir a página já no tema certo, e o valor
guardado no cadastro manda no final. Se esse cookie chegar com um valor que
não é claro nem escuro, ele é descartado e a tela segue a preferência do
sistema. Isso não entra no instrumento, no score nem em relatório. A mudança
foi aplicada só no banco local; o banco do Neon foi deixado como estava,
preparado para ser refeito depois com a aplicação.

A frente seguinte preparou o "vocabulário visual" do MGH: cores, tamanhos de
texto, arredondamentos, sombras e gradientes descritos no documento de design
foram transformados em regras que o navegador entende. Elas ficam guardadas
num arquivo separado e **não ligam ainda**: é como ter a paleta organizada na
estante, sem pintar a parede. A chave para ligar será um rótulo chamado
`data-ds`, que a frente seguinte pode colocar na página. O claro e o escuro
de hoje continuam funcionando do mesmo jeito. Nada disso mexe no
instrumento, na pontuação nem no banco do Neon.

A frente F5.1 entregou o cadastro de profissionais e a concessão de
instrumentos. O mentor dono do workspace é o único que pode dar ou tirar o
acesso ao MGH; sem esse acesso, o cartão e o link somem e a página do
instrumento é bloqueada no servidor. Todo profissional é participante dos
instrumentos que recebe — o MGH é um entre vários. A senha provisória aparece
uma única vez e precisa ser trocada no primeiro acesso; depois da troca a
sessão é encerrada e a pessoa entra com a senha nova. Isso não libera
participante real, não salva resposta e não calcula nota.

Dois problemas apareceram no caminho e foram corrigidos. O primeiro: ao
conceder de novo um acesso que tinha sido tirado, o sistema tentava criar uma
linha duplicada; agora ele reativa a linha existente. O segundo: no Neon, a
conta usada pela aplicação não tinha permissão para escrever nos controles de
acesso; recebeu só o necessário para consultar, criar e atualizar, sem
permissão para apagar. O E2E limpo do zero passou com 31 verificações, e o
Neon foi conferido com a conta sem privilégio de ignorar isolamento: sem
workspace selecionado a consulta não devolve nada; com o workspace sintético
devolve apenas o esperado. Nada disso mudou texto canônico, regra de score ou
gate.

Os testes automáticos cobrem configuração, autorização, dados/banco, motor
de score, instrumento canônico, login e resolução da credencial. Os 9 casos de ouro
do motor cobrem,
entre outros: aplicação completa (56/56), incompleta (55/56), opção
desconhecida, versão divergente, regra ausente, SELF/RG injetados, DR
reordenado, recomputação idêntica e nova versão de scoring.

**Importante:** "verde" aqui significa que o código passou. Não significa
que o produto pode ser publicado — faltam as decisões da seção 6. O mesmo
vale para a acessibilidade automatizada: os gates estão verdes, mas o
veredito de design continua `rework — escopo incompleto` até leitor de tela
real e crítica visual humana.

---

## 6. O que ainda falta — os bloqueios

| ID | Em palavras simples | Quem decide |
|---|---|---|
| `ANX-003` / `BANK-0.2` | O xlsx ainda marca `scenario_text_canonical = SOURCE_REQUIRED`. O documento mestre traz os 48 enunciados/opções e o registro `ANX-003` traz códigos, ordem e 56 respostas; reconciliação formal pendente | MGH |
| `REQ-INST-012` | Os textos literais já aparecem na demonstração protegida por login. Publicação/E2E formais ainda dependem da autoridade MGH | MGH |
| `OPEN-INST-001` | Rótulos e texto finais de `SELF-01..08` pendentes | MGH |
| `OPEN-LEGAL-001` | Consentimento jurídico final pendente — bloqueia participante real | Legal/Privacy |
| `OPEN-LEGAL-002` | Privacy Notice final pendente | Legal/Privacy |
| `OPEN-TEN-001` | Mentor ver respostas individuais: decisão pendente. Default é somente agregados | MGH + Legal |
| `OPEN-TECH-006` | RPO/RTO (quanto tempo podemos ficar fora e quanto dado perdemos) e restore testado pendentes | Tecnologia |
| `SPECIFICATION CONFLICT` | Duas versões do desfecho de Gate Review: `REPEAT_WAVE` e `REPEAT_O0_WAVE`. As duas ficam registradas; nenhuma virou regra | MGH |
| RLS em banco real | Validação runtime feita no Neon com role sem `BYPASSRLS` e um tenant sintético; faltam dois tenants e branches `qa/*`/`preview/*` | Tecnologia |
| F5.1 publicada | Cadastro, grants, troca de senha e correções estão em `main`; participantes reais seguem bloqueados | Usuário |
| Acessibilidade renderizada | axe/Lighthouse, 200/400%, forced colors, 1280×800 e 390×844 já foram auditados. Faltam leitor de tela real e crítica visual humana | Design/Acessibilidade |

**Consequência direta:** piloto com participantes reais está **bloqueado**.
A migration local já foi aplicada e o build no Vercel está tecnicamente
pronto, mas a liberação depende de (1) variáveis de ambiente cadastradas
manualmente, (2) branches sintéticos com seed e (3) decisão explícita da
autoridade MGH.

O veredito do P6 segue **`rework — escopo incompleto`** até a auditoria
renderizada. Isso é pendência de evidência, não necessariamente erro de
código identificado.

---

## 7. A estrutura do projeto — o "mapa da casa"

```
mgh/
├─ docs/
│  ├─ 001/                      acervo original — NÃO mexer
│  ├─ 002/                      contexto canônico (11 fontes / 47 fatimentos)
│  ├─ evidencias/               provas de que cada etapa passou
│  ├─ governanca/               crise, alegações, consentimento
│  ├─ historico.md              ponto de retomada da sessão
│  └─ plano-de-desenvolvimento.md   plano P0–P7
├─ app/                         o que aparece no navegador
├─ components/                  17 peças da interface
├─ styles/                      contrato dos tokens de cor/espaço
├─ lib/
│  ├─ config/                   versões e gates congelados
│  ├─ auth/                     papéis e origem do tenant
│  ├─ db/                       acesso seguro ao banco (DAL)
│  └─ engine/                   motor de cálculo puro
├─ prisma/                      plantas do banco, migração e seed sintético
├─ tests/                       verificações automáticas
├─ .env.example                 modelo das variáveis — versionado
├─ .env                         valores reais — NUNCA versionado
├─ opencode.json                carrega docs/historico.md no início da sessão
└─ package.json                 ferramentas e comandos
```

### Traduzindo cada pasta

| Pasta | Analogia | O que guarda |
|---|---|---|
| `docs/001` | Cofre | Os 11 arquivos originais. Intactos, não reescritos, não movidos |
| `docs/002` | Enciclopédia | 11 fontes convertidas e fatiadas em 47 partes, com 11 índices. É a entrada canônica |
| `docs/evidencias` | Caderno de provas | Resultado observável de cada frente: `p0`, `p1-p2`, `p5`, `p6-design`, `governanca`, `integracao-final` |
| `docs/governanca` | Manual de convivência | Gate de crise, níveis de evidência, consentimento e privacidade |
| `docs/historico.md` | Marcador de página | Estado atual, decisões, bloqueios e checklist para retomar a sessão |
| `app/` | Vitrine | `layout.tsx`, `page.tsx` e `globals.css` — a superfície que a pessoa vê |
| `components/` | Peças de LEGO | Consentimento, cenário, escolhas, escala, SELF, feedback, estados de carregamento/erro/bloqueio, diálogo, alternador de tema |
| `styles/` | Receita de cores | Contrato das três camadas de tokens; light/dark troca só os valores |
| `lib/config` | Placa fixada na parede | `versions.ts` (`MGH-P1.0`, `BANK-0.2`, `SCORE-P1.0`, `ANX-004 v0.1`, `GOLDEN-P1.0`) e `gates.ts` |
| `lib/auth` | Portaria | `roles.ts` (papéis) e `tenant.ts` (contrato do tenant, sem ler a requisição) |
| `lib/db` | Armazém com porteiro | `client`, `context`, `session`, `repositories`, `audit`, `types`, `index` — toda leitura/escrita passa pelo tenant |
| `lib/engine` | Calculadora lacrada | `score.ts`, `canonical.ts`, `errors.ts`, `types.ts`, `index.ts` — sem banco, rede, IA, relógio ou aleatoriedade |
| `prisma/` | Planta e construção | `schema.prisma` (17 modelos tenant-scoped), migration com RLS, `seed.ts` sintético e `prisma.config.ts` |
| `tests/` | Controle de qualidade | `config`, `auth`, `data`, `engine` — 48 testes no total |

### As três camadas de aparência (P6)

1. **Primitiva** — cores brutas, espaçamentos de 4 px, fontes, raios,
   sombras. É o único lugar com cor "crua".
2. **Semântica** — nomes que dizem o papel (`--mgh-color-surface`,
   `--mgh-color-text`, `--mgh-color-focus`). Claro/escuro troca só os
   valores desses nomes.
3. **Componente** — apelidos locais de cada peça (botão, cartão, campo,
   barra de progresso).

Os componentes em TSX **não contêm** cor escrita diretamente: consomem
apenas esses nomes. O contraste foi **calculado por código**: pares de
texto entre 4,65:1 e 18,01:1; bordas de controle 3,31:1 (claro) e 3,42:1
(escuro). Ainda **não foi medido no navegador**.

---

## 8. Ferramentas — o que usamos e por quê

| Ferramenta | Para que serve em palavras simples |
|---|---|
| **TypeScript** | JavaScript com "checagem de tipo": pega erro antes de rodar |
| **Next.js 16.4.6** | Estrutura da aplicação web (páginas, rotas, build) com App Router |
| **React 19.3.1** | Monta a interface em peças reutilizáveis |
| **NeonDB / PostgreSQL** | Banco de dados na nuvem, onde ficam os registros |
| **Prisma 7.10.1** | Traduz o código para falar com o banco; gera e aplica migrações |
| **Zod** | Valida entradas: "essa opção foi realmente apresentada?" |
| **Vitest** | Roda os testes automáticos |
| **ESLint** | Padroniza e revisa o código |
| **Vercel** | Onde a versão de produção seria publicada |
| **GitHub** | Versionamento, branch, histórico de commits |
| **OpenCode + skills/agents** | Assistentes com papéis específicos: arquitetura, dados, motor, design, governança |
| **Node ≥ 24** | Versão mínima do ambiente de execução |
| `overrides.effect = 3.22.1` | Ajuste que eliminou uma vulnerabilidade alta do Prisma |

### Duas conexões do banco — não trocar

- `DATABASE_URL` — **poolada** (PgBouncer). Vai na aplicação e no Vercel.
- `DIRECT_URL` — **direta**. Vai nas migrações e no seed, porque o Prisma
  Migrate precisa de estado de sessão e as regras de RLS dependem de
  `set_config('app.current_tenant_id', $1, true)`.

As duas apontam para o mesmo compute, banco e role, ambas com
`sslmode=require`. O botão **Connect** do Neon só troca a string
mostrada na tela — não liga nem desliga o PgBouncer.

### Estado do `.env`

Preenchido e validado **sem exibir valores**: URLs preenchidas,
`AUTH_SECRET` preenchida, gates congelados intactos, `SENTRY_DSN` vazio,
`RPO`/`RTO` vazios até `OPEN-TECH-006`. O arquivo é ignorado pelo Git
e nunca é commitado; o modelo versionado é `.env.example`.

---

## 9. As regras de ouro da Fase A

| Regra | Em linguagem simples | Por quê |
|---|---|---|
| RAW imutável | Resposta bruta entra e nunca é apagada nem alterada | Preserva a evidência original |
| 48 cenários / 56 respostas | Contagens fixas, ordem fixa: `PC-001` primeiro, `PC-011R` último | Garante que todos responderam a mesma coisa |
| DR sem randomização | Itens DR não mudam de ordem | Evita que a ordem altere o resultado |
| SELF, feedback e RG fora do score | Não entram no cálculo | São dados de pesquisa, não nota |
| Runs versionados | Resultado é recomputável por `runId + versões` | Permite refazer o cálculo sem sobrescrever o original |
| IA fora da Fase A | Sem score, interpretação ou classificação | Decisão sobre pessoa é humana e nomeada |
| Participantes reais bloqueados | Só seed sintético até Legal/Privacy liberar | Protege quem participaria |
| Nada de texto inventado | Cenário, opção, SELF e consentimento vêm do banco canônico | O banco ainda está `DRAFT` (`SOURCE_REQUIRED`) |
| Agregados com `n ≥ 5` | Nenhum número mostra um grupo pequeno | Evita identificar alguém por subtração |
| Campo obrigatório | Todo agregado termina com "o que estes dados **não** permitem dizer" | Impede conclusão exagerada |
| Gate de crise | Sinal em campo livre vai para humano nomeado, nunca para o score | Segurança da pesquisa vem antes do dado |
| Sem dark patterns | Sem pré-seleção, urgência, gamificação ou progresso `/56` | A resposta precisa ser livre |

### Níveis de evidência — E1, E2, E3

| Nível | Tradução | Uso permitido |
|---|---|---|
| `E1` | "Há um sinal" | Pergunta de trabalho, hipótese fraca |
| `E2` | "Duas fontes independentes convergem" | Hipótese gerencial; é o teto externo do P1.0 |
| `E3` | "Convergência forte em vários contextos" | Só pesquisa interna autorizada; nunca relatório externo |

A linguagem **nunca aumenta o nível**. Escrever "com certeza" não
transforma um sinal em fato. Termos proibidos incluem inteligência,
competência, maturidade, caráter, diagnóstico, resiliência, estabilidade,
compatibilidade percentual, `job fit`, `hiring` e `promotion`.

---

## 10. Dicionário para pessoas leigas

| Termo | Tradução |
|---|---|
| **Tenant** | O "espaço" de um mentor/programa. Cada um vê só o seu |
| **RLS** | "Segurança por linha": o banco esconde linhas de outros espaços mesmo se alguém tentar ler |
| **RLS `FORCE`** | Vale até para o dono do banco — ninguém escapa da regra por padrão |
| **DAL** | O "porteiro" do banco: todo acesso passa por ele com o tenant correto |
| **Grant de instrumento** | A permissão dada pelo mentor para uma pessoa usar um instrumento no workspace |
| **Role de runtime** | A conta que a aplicação usa no banco; ela não pode ter o privilégio que ignora RLS |
| **JWT / claim** | Um crachá digital verificado que diz quem é a pessoa e de qual espaço ela é |
| **Falha fechada** | Se o crachá estiver ausente, o acesso é negado — nunca liberado por padrão |
| **Seed sintético** | Dados de teste inventados, com `SYNTHETIC_` e placeholders. Nunca dado real |
| **Placeholder** | Texto provisório: `[PLACEHOLDER SINTÉTICO — NÃO CANÔNICO]` |
| **Append-only** | Só acrescenta; nunca apaga nem sobrescreve |
| **Golden case** | Um exemplo de teste com entrada e saída esperadas — o "gabarito" |
| **Determinístico** | Sempre o mesmo resultado para os mesmos dados e versões |
| **Hash** | Uma "impressão digital" curta do conteúdo; muda se qualquer coisa mudar |
| **Agregado** | Número de um grupo, não de uma pessoa |
| **Inferência por subtração** | Descobrir um grupo pequeno subtraindo dois números maiores — por isso o mínimo `n ≥ 5` |
| **Migration** | A "obra" que aplica a planta do banco |
| **Pooled / direct** | Conexão compartilhada (app) versus conexão direta (migração) |
| **RPO / RTO** | Quanto dado podemos perder / quanto tempo podemos ficar fora |
| **Gate** | Uma trava: se não passar, não avança |
| **PC / PRC / DR / RG / SELF** | Nomes técnicos das partes do instrumento. Os textos literais ainda não existem |
| **`SPECIFICATION CONFLICT`** | Duas fontes oficiais discordam; as duas ficam registradas até decisão da autoridade |

---

## 11. Como retomar o trabalho

**Estado em 26/11/2026:** `main` contém a Fase A; branches de feature
foram removidas após o merge. O dump `docs/exemplo_projeto_mgh.txt` foi
**descartado** nesta data, com autorização do usuário; ele não existe mais.

Checklist de retomada:

1. Leia `docs/historico.md` (já carregado automaticamente no OpenCode).
2. Confirme `git status --short --branch`.
3. Não toque `docs/001`, `docs/002/**` nem `.env` sem autorização
   explícita.
4. **Nunca invente nada; na dúvida, pare e pergunte** (regra §3.6 do
   histórico). Em especial: texto canônico, IDs de opção, SELF,
   consentimento, versões e resultados de teste.
5. Não faça commit de segredo nem de arquivo ignorado.
6. Antes de dizer "pronto", reexecute a verificação da seção 5.
7. Commits por feature; push na `main` só com autorização explícita.
8. Antes de **todo commit e todo push**, atualize os quatro documentos:
   histórico, guia, plano e horas de desenvolvimento (regra §3.7).

---

## 12. Nota final

Este guia é **derivado e explicativo**. Se qualquer frase aqui parecer
contradizer um anexo canônico (`ANX-*`), o plano aprovado ou
`docs/002`, **o documento canônico vence**. Divergência é registrada como
`SPECIFICATION CONFLICT` — nunca resolvida por conveniência.

O próximo passo concreto é escolher uma frente entre: reconciliação formal
do banco canônico (`ANX-003`/`BANK-0.2`), consentimento e Privacy Notice
finais, RPO/RTO com restore testado ou auditoria renderizada com leitor de
tela real e crítica visual humana. A migration local já foi aplicada e os
textos do instrumento já foram recuperados na demonstração; as divergências
registradas continuam reservadas à autoridade MGH.

### Atualização operacional de 27/11/2026

Em 27/11/2026, a F5.1 foi implementada parcialmente (`docs/plano-colaboradores-e-grants.md`, evidência `docs/evidencias/f5-1.md`, status `PARTIAL`): o `MENTOR_OWNER` pode cadastrar profissionais, conceder/revogar o instrumento `MGH` por workspace e a troca de senha temporária é obrigatória no primeiro acesso. A migration F5.1 foi aplicada no PostgreSQL local e no Neon. O E2E limpo do zero pós-correção RLS-read ainda está pendente. Não houve liberação de participante real, nem persistência de resposta, nem score/D/I/S/C.

A demonstração local passou por duas correções que não tocam a metodologia:
o botão `CONTINUAR` agora reconhece caixas marcadas antes da página terminar
de carregar, e o tema passou a ter um seletor completo em `Perfil → Aparência`
(claro, escuro e seguir o sistema). O tema escuro usa o MGH Design System
v1.0; o claro continua com a aparência anterior. No botão primário, o texto
passou a ser escuro sobre o roxo para atingir contraste adequado. Os textos
do instrumento, os códigos, os gates e a regra de score permanecem exatamente
como estavam. O aplicativo
continua disponível apenas em `http://localhost:3000` para testes internos;
nenhum participante real foi liberado.

A casca SaaS também ganhou uma visão geral em `/app`: nela, o MGH aparece como
único módulo ativo e os demais são apenas descritos como indisponíveis. O
instrumento passou a abrir em `/app/mgh`, e `Perfil → Aparência` continuou no
mesmo lugar. No computador, a navegação fica na lateral e pode ser recolhida;
no celular, ela vira um painel que abre e fecha.

### Atualização operacional de 02/12/2026 — Design System (Tailwind 4 + Base UI)

Em 02/12/2026, a superfície da aplicação foi reescrita para usar Tailwind CSS 4
e a biblioteca de componentes `@base-ui/react`, substituindo as classes
`mgh-*` manuais da P6. Essa mudança foi **apenas de aparência**: não alterou
nenhum texto do instrumento, nenhum código de cenário, nenhum SELF, nenhum
consentimento, nenhuma versão, nenhum gate e nenhuma regra de score. Também não
tocou o banco de dados (Nem é a única fonte operacional e não recebeu
migration, seed ou escrita).

O que mudou:
- Os componentes visuais (botões, cards, inputs, diálogos, seletores, tabelas,
  barra de navegação) agora usam a biblioteca `@base-ui/react` com classes do
  Tailwind, em vez de classes escritas à mão no `app/globals.css`.
- Os tokens de cor, espaçamento, raio e tipografia continuam os mesmos — foram
  apenas mapeados para o Tailwind por meio de um arquivo de alias
  (`app/ui-aliases.css`), para que não haja dois vocabulários de token.
- O tema escuro com o MGH Design System v1.0 (`data-ds="mgh-v1"`) continua
  funcionando igual, apenas aplicado sobre a nova camada.
- Uma página interna `/app/design` foi criada para listar os componentes e
  tokens, usada apenas para revisão interna e autenticada.
- Os testes de paridade de tokens (`tests/design-system/tokens.test.ts`) e de
  integridade do instrumento (`tests/canonical/instrument.test.ts`) passaram
  sem alteração de expectativa, provando que não há regressão no conteúdo
  canônico.

Uma auditoria renderizada com Playwright + axe-core cobriu 14 páginas (claro e
escuro, desktop e mobile, autenticado e público). Todas ficaram limpas, exceto
quatro avisos de contraste de cor no tema escuro que já haviam sido
investigados antes e confirmados como **falso positivo** do axe (os styles
computados mostram contraste adequado). Nenhuma alteração de CSS foi necessária
por isso.

O veredito P6 permanece `rework — escopo incompleto`: a auditoria
automatizada passou, mas ainda falta a validação com leitor de tela real e
crítica visual humana. Nenhum participante real foi liberado.

O aplicativo continua disponível apenas em `http://localhost:3000` para testes
internos; nenhum participante real foi liberado.

A página inicial agora é um painel operacional. Ela mostra contagens do banco
local de testes: execuções concluídas, em andamento e invalidadas,
participantes com execução concluída (sem nome), respostas registradas,
membros ativos e taxa de conclusão. Quando há menos de cinco execuções, a taxa
não é mostrada. O painel também deixa claro o que esses números **não**
permitem dizer: não identificam risco, não medem competência e não apoiam
decisões sobre pessoas. Não há notas, gráficos de perfil nem respostas
individuais. Os textos do instrumento, os códigos, os gates e a regra de score
permanecem exatamente como estavam. Nenhuma pessoa real foi liberada no
teste.

A mesma estrutura de painel foi replicada no banco de produção (Neon), com uma
conta de acesso que não pode ignorar as regras de separação por workspace. Os
números continuam sendo zeros reais; nenhum participante foi cadastrado.

### Atualização operacional de 30/11/2026

A frente F5 acrescentou cadastros **sintéticos** de plano e de coorte, sem
cobrança. Há um plano técnico de piloto (`SYNTHETIC_PILOT`) e duas coortes
(`SYNTHETIC_COHORT_A` e `SYNTHETIC_COHORT_B`). Um usuário sintético já existente
foi vinculado à primeira coorte; a segunda ficou vazia de propósito, para
mostrar o estado vazio. Nenhuma interface administrativa nova foi criada: a
leitura é feita por uma camada de dados que só consulta o workspace verificado.
As chaves são fixtures de teste, não decisões metodológicas nem de produto.

As tabelas novas usam as mesmas regras de separação por workspace dos demais
dados: sem a identificação do workspace elas não devolvem nada; com ela,
devolvem somente o que pertence a ele. Isso foi conferido no banco local e no
banco de produção, com a conta de leitura que não pode ignorar tais regras.
Nenhum preço, assinatura paga, fatura ou forma de pagamento foi acrescentado —
pagamentos seguem fora do escopo. Continuam bloqueados participantes reais,
convite e consentimento, persistência de respostas e cálculo de score. Os
textos do instrumento, os códigos, os gates e a regra de score não mudaram.

Registro de encerramento: a F5 foi publicada em `main` (`f62b096`, `d6f0605`,
`cfb6b38` e `c469acb`; push `18fdf2f..c469acb`). Os quatro documentos
operacionais foram atualizados antes dos commits, conforme a regra §3.7. Nada
mudou na metodologia, nos textos canônicos ou nos gates; nenhum participante
real foi liberado. O registro de encerramento foi publicado em `0d9fe34`
(push `c469acb..0d9fe34`); a correção documental final não altera fato,
estimativa ou bloqueio.

### Atualização operacional de 01/12/2026

Foi decidido conceder o instrumento **MGH a todos os usuários ativos de todos
os tenants**, nos dois bancos (PostgreSQL local `.env.local` e Neon `.env`).
Resultado: todos os usuários de todos os workspaces agora têm MGH ativo
(`sem_MGH = 0` em ambos os bancos). Nenhum participante real foi liberado,
nenhuma resposta foi salva e nenhum score foi calculado.

Também foi corrigido o erro 500 que aparecia quando alguém sem permissão
tentava abrir a tela de **Profissionais**. Agora essa tela responde 403
("Acesso negado") com uma mensagem própria, em vez de mostrar uma página
de erro quebrada. Isso não muda quem pode ou não entrar — apenas mostra
um aviso claro em vez de quebrar a tela.

### Atualização operacional de 02/12/2026 — Novo modelo de papéis

O modelo de papéis foi revisado para ficar bem claro:

- **O SaaS é o sistema.** O **MGH é um motor/ferramenta** que roda dentro do
  SaaS — não é o sistema.
- **Três papéis apenas:** `MENTOR_OWNER` (dono/admin do sistema),
  `OWNER` (cliente, workspace próprio) e `PROFESSIONAL` (usuário do workspace
  do OWNER). Não existe `PLATFORM_ADMIN`, `MENTEE` nem `MENTOR_ASSISTANT`.
- **Cadeia de concessão:** toda ferramenta aparece no workspace do
  `MENTOR_OWNER`, que a concede aos `OWNERs`. Cada `OWNER` cadastra seus
  `PROFESSIONALs` e lhes concede o acesso às ferramentas (ex.: MGH).
- A revogação do `MENTOR_OWNER` cancela o acesso de todos os
  `PROFESSIONALs` daquele `OWNER`.
- Neon é o único banco operacional. Banco local não faz mais parte do escopo.

Foi decidido conceder o instrumento **MGH a todos os usuários ativos de todos
os tenants**, no Neon:

| E-mail | Papel | MGH | Senha |
|---|---|---|---|
| `podcasthumanizando@gmail.com` | MENTOR_OWNER | ❌ (ele concede, não recebe) | `{Alohomor4}` |
| `areareversa@gmail.com` | OWNER | ✅ | `{Alohomor4}` |
| `entrelinhasdocodigo@gmail.com` | OWNER | ✅ | `{Alohomor4}` |
| `imprevistosdocaos@gmail.com` | OWNER | ✅ | `{Alohomor4}` |
| `devtiagoabreu@gmail.com` | PROFESSIONAL (workspace de areareversa) | ✅ | `{Alohomor4}` |
| `drrafaelmonteiroterapeuta@gmail.com` | PROFESSIONAL (workspace de areareversa) | ✅ | `{Alohomor4}` |

Todas as contas têm `must_change_password = false` (login imediato). Nenhum
participante real foi liberado, nenhuma resposta foi salva e nenhum score foi
calculado.

Também foi corrigido o erro 500 que aparecia quando alguém sem permissão
tentava abrir a tela de **Profissionais**. Agora essa tela responde 403
("Acesso negado") com uma mensagem própria, em vez de mostrar uma página
de erro quebrada. Isso não muda quem pode ou não entrar — apenas mostra
um aviso claro em vez de quebrar a tela.

Nenhum texto canônico, código, ID, SELF, consentimento, versão, gate nem
regra de score foi alterado. Os quatro documentos operacionais foram
atualizados antes de qualquer commit (regra §3.7).

— **Alisson Campos**
Desenvolvido por **Tiago de Abreu**.

### Atualização operacional de 02/12/2026 — Tela de login — Sala de Comando, tema visual e login com Google

A tela de login foi reformulada para ficar mais profissional:

- Nome "Sala de Comando" como identidade visual na entrada do sistema.
- Tema visual com fundo escuro suave, efeitos de luz (glow) e painel central com
  fundo translúcido (chamado de *glassmorphism*).
- Ícone da marca (bússola/navegação) ao lado do título "Mapa de Governo Humano".
- Botão "Continuar com o Google" para entrar com a conta do Google (opcional —
  só funciona se o administrador configurar as chaves do Google Cloud Console).
- Mensagem clara avisando que nenhuma credencial é armazenada no navegador.

Essa mudança foi **apenas de aparência**: não alterou nenhum texto do
instrumento, nenhum código de cenário, nenhum SELF, nenhum consentimento,
nenhuma versão, nenhum gate nem nenhuma regra de score. Também não tocou o
banco de dados.

O aplicativo continua disponível apenas em `http://localhost:3000` para testes
internos; nenhuma pessoa real foi liberada no teste.

---

## Fontes consultadas

- `docs/historico.md` — estado atual, decisões e retomada
- `docs/plano-de-desenvolvimento.md` — cronograma P0–P7, gates e evolução
- `docs/horas-de-desenvolvimento.md` — estimativas de esforço por feature
- `docs/evidencias/*.md` — evidências por frente e integração final
- `docs/governanca/01-gate-de-crise.md`
- `docs/governanca/02-claims-e-evidencia.md`
- `docs/governanca/03-consentimento-e-privacidade.md`
- `docs/002/00-mapa-de-fatiamento.md` — mapa das 11 fontes e 47 fatimentos
- `lib/config/versions.ts` — versões e contagens congeladas
- `package.json` e `.env.example` — ferramentas e variáveis
- `https://alissoncampos.com/` — procedência da autoria e da atuação como
  mentor (consultado em 26/11/2026)
