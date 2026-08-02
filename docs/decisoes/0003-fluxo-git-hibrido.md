# 0003 — Fluxo Git híbrido

- **Status:** Aceito
- **Data:** 2026-08-02

## Contexto

O repositório tem hoje **um único contribuidor**, mas a Codex Society é, por definição,
um grupo — outros membros terão acesso de escrita.

Os dois regimes têm custos opostos:

- **Pull Request obrigatório com um contribuidor** é cerimônia sem função: ninguém revisa
  o PR além de quem o abriu. O custo é real e o benefício, nulo.
- **Commit direto na `main` com vários contribuidores** elimina o único ponto onde a
  mudança de um é vista por outro antes de virar histórico permanente.

Adotar um regime fixo significa escolher qual dos dois custos pagar. A escolha correta
depende do número de contribuidores, que vai mudar.

## Decisão

O fluxo Git é **híbrido, com gatilho explícito de migração**.

**Regime atual — um contribuidor:**

- commit direto na `main`;
- sem branch, sem PR;
- cada commit é uma unidade lógica, no formato `tipo(escopo): resumo`.

**Regime futuro — a partir do segundo contribuidor com acesso de escrita:**

- branch por mudança, nomeada `tipo/descricao-curta`;
- Pull Request obrigatório, com no mínimo uma aprovação;
- `main` protegida contra push direto.

**Gatilho:** a migração ocorre no momento em que o segundo colaborador recebe acesso de
escrita — antes do primeiro commit dele, não depois.

Quem concede o acesso é responsável por executar a migração na mesma sessão. As etapas
estão em [`CONTRIBUTING.md`](../../CONTRIBUTING.md).

## Correção (2026-08-02)

> A decisão acima permanece válida. Esta nota corrige um **erro de fato** sobre a
> viabilidade de um dos passos, descoberto ao verificar a API do GitHub.

**Proteger a branch `main` não é possível hoje.** Repositórios privados exigem plano
GitHub Pro (ou pertencer a uma organização com plano equivalente) para usar proteção de
branch — a API responde `HTTP 403` na conta atual.

Isso não invalida o fluxo híbrido nem o gatilho de migração, que são o objeto desta
decisão. Muda apenas o **mecanismo de imposição**: no segundo regime, o PR obrigatório
passa a ser acordo entre Membros, não regra imposta pela plataforma.

Para tornar a regra imponível, uma destas condições precisa ser satisfeita antes da
migração:

- migrar o repositório para uma organização GitHub com plano que inclua proteção de
  branch;
- assinar o GitHub Pro na conta atual;
- tornar o repositório público — descartado, é incompatível com o
  [ADR 0002](0002-licenca-proprietaria.md).

Os passos executáveis da migração estão em [`CONTRIBUTING.md`](../../CONTRIBUTING.md),
com essa dependência explicitada.

## Consequências

- Enquanto durar o regime atual, o histórico da `main` é a única rede de proteção. Isso
  reforça a exigência de commits pequenos e reversíveis.
- A migração é uma tarefa concreta e datável, não uma intenção. Sem o gatilho escrito, o
  regime provisório tende a virar permanente por inércia.
- A regra de proteção de branch não é criada agora: ativá-la com um contribuidor
  bloquearia o próprio autor sem trazer revisão.
- Os templates de PR e issue já existem em `.github/`, prontos para o segundo regime. Eles
  não atrapalham o primeiro.
- O fluxo diverge do padrão predominante nos projetos VolatusLab (commit direto na
  principal). A divergência é intencional: aqueles projetos são de autoria individual,
  este é de um grupo.

## Alternativas consideradas

**PR obrigatório desde já.** Descartada por ser cerimônia vazia com um contribuidor. A
revisão é o valor do PR; sem um segundo par de olhos, resta apenas a fricção.

**Commit direto permanente.** Descartada: é o padrão dos projetos individuais do
workspace, mas não sobrevive à entrada de membros. Um grupo sem ponto de revisão perde
justamente a qualidade que a Sociedade diz preservar.

**Migrar "quando fizer sentido".** Descartada por não ser uma decisão, e sim o adiamento
de uma. Sem gatilho objetivo, a migração nunca tem um dia para acontecer.
