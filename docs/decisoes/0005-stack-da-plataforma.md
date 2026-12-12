# 0005 — Stack da plataforma

- **Status:** Proposto
- **Data:** 2026-08-02

> Este ADR está **parcialmente aberto**. Ele registra as perguntas de stack e as
> restrições que as limitam.
>
> As perguntas **1 e 2 foram decididas** pelo [ADR 0006](0006-nextjs-e-vercel.md) —
> Next.js e Vercel — quando a Fase 1 forneceu requisito para elas.
>
> As perguntas **3 a 6 seguem abertas** e só ganham requisito real na Fase 2 do
> [roadmap](../roadmap.md). Cada uma será fechada por seu próprio ADR.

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
- **Licença MIT** ([ADR 0007](0007-abertura-publica-licenca-mit.md), que substituiu o
  ADR 0002). Dependências com licença copyleft forte precisam ser avaliadas antes da
  adoção, por compatibilidade com a distribuição sob MIT.
- **Documentação versiona com o código** ([ADR 0004](0004-arquitetura-da-documentacao.md)).
  A stack não pode exigir que a documentação viva fora do repositório.

## Decisões em aberto

| # | Pergunta | Situação |
|---|---|---|
| 1 | Framework web e modelo de renderização | **Decidida** — Next.js 16, [ADR 0006](0006-nextjs-e-vercel.md) |
| 2 | Hospedagem e domínio | **Decidida em parte** — Vercel, [ADR 0006](0006-nextjs-e-vercel.md). O domínio ainda não existe |
| 3 | Autenticação: convite, e-mail, OAuth ou federada | Aberta — depende de como Membros são admitidos na prática |
| 4 | Banco de dados e onde os dados residem | Aberta — depende do volume e da sensibilidade do cadastro |
| 5 | Armazenamento de arquivos (se houver) | Aberta — depende do escopo das ferramentas da Fase 3 |
| 6 | Observabilidade e backup | Aberta — necessária quando houver dado real de Membro |

As perguntas 3 a 6 não bloqueiam a landing page e foram deliberadamente adiadas. A
condição para isso é que a Fase 1 **não crie acoplamento** que force a mão delas — o que
o [ADR 0006](0006-nextjs-e-vercel.md) assume como requisito explícito.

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
