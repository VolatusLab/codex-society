# 0005 — Stack da plataforma

- **Status:** Proposto
- **Data:** 2026-08-02

> Este ADR está **aberto**. Ele registra as perguntas e as restrições já conhecidas, não
> uma decisão. Nenhuma tecnologia foi escolhida.
>
> Ele deve ser fechado — com status `Aceito` e as escolhas preenchidas — **antes** da
> primeira linha de código de aplicação, conforme a Fase 1 do
> [roadmap](../roadmap.md).

## Contexto

A Codex Society pretende construir, em ordem: uma landing page pública, um site com
cadastro de membros e um conjunto de ferramentas internas. O detalhamento das fases está
em [`docs/roadmap.md`](../roadmap.md).

Hoje o repositório contém apenas documentação e o emblema. Não há aplicação, dependência
ou configuração de build. Escolher a stack agora seria decidir sem os requisitos das
fases 2 e 3, que ainda não estão definidos.

### Restrições já conhecidas

Estas valem independentemente da tecnologia escolhida e limitam o espaço de decisão:

- **Acesso fechado.** A entrada de membros é por convite. Autenticação anônima ou
  auto-cadastro aberto está fora de questão.
- **Dados pessoais de membros.** Qualquer cadastro implica tratamento de dado pessoal e,
  portanto, LGPD: base legal, minimização, retenção definida e via de exclusão. Isso
  restringe onde os dados podem ser hospedados.
- **Um único mantenedor no início.** Custo operacional e superfície de manutenção pesam
  mais do que flexibilidade. Serviço gerenciado tende a ganhar de infraestrutura própria.
- **Landing page é pública, o restante não.** A fronteira entre conteúdo público e área
  autenticada precisa ser explícita na arquitetura, não emergente.
- **Licença proprietária** ([ADR 0002](0002-licenca-proprietaria.md)). Dependências com
  licença copyleft forte precisam ser avaliadas antes da adoção.
- **Documentação versiona com o código** ([ADR 0004](0004-arquitetura-da-documentacao.md)).
  A stack não pode exigir que a documentação viva fora do repositório.

## Decisões em aberto

| # | Pergunta | Depende de |
|---|---|---|
| 1 | Framework web e modelo de renderização | Fase 1 exigir ou não conteúdo dinâmico |
| 2 | Hospedagem e domínio | Custo e região de dados (LGPD) |
| 3 | Autenticação: convite, e-mail, OAuth ou federada | Como membros são admitidos na prática |
| 4 | Banco de dados e onde os dados residem | Volume e sensibilidade do cadastro |
| 5 | Armazenamento de arquivos (se houver) | Escopo das ferramentas da Fase 3 |
| 6 | Observabilidade e backup | Momento em que houver dado real de membro |

A pergunta 1 pode ser respondida sozinha, na Fase 1. As demais só ganham requisito real
na Fase 2 e podem ser adiadas sem bloquear a landing page — desde que a Fase 1 não crie
acoplamento que force a mão delas.

## Critérios de decisão

Quando cada pergunta for fechada, a escolha deve ser justificada contra:

- custo operacional recorrente, incluindo o cenário de projeto ocioso;
- superfície de manutenção para **um** mantenedor;
- clareza do caminho de saída, caso a escolha se mostre errada;
- adequação às restrições de LGPD acima;
- maturidade e histórico de segurança da dependência, conforme
  [`docs/engenharia/principios.md`](../engenharia/principios.md).

## Alternativas consideradas

**Escolher a stack agora.** Descartada por ausência de requisitos. Uma decisão tomada sem
o problema à frente vira restrição arbitrária quando o problema aparece — e o custo de
reverter já terá sido pago em código.

**Copiar a stack de outro projeto do workspace.** Descartada como decisão automática. Os
projetos vizinhos convergem para Next.js + Supabase, e isso é um argumento legítimo —
familiaridade reduz custo de manutenção. Mas é um argumento a ser pesado quando os
requisitos existirem, não um padrão a ser herdado sem exame.
