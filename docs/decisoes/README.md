# Decisões de Arquitetura (ADR)

Um **ADR** (*Architecture Decision Record*) registra uma decisão estrutural, o contexto em
que ela foi tomada e as consequências que ela impõe.

O objetivo não é documentar *o que* o projeto faz — isso é papel do restante da
documentação. O objetivo é preservar o **porquê**, que é a primeira coisa a se perder
quando o autor da decisão não está mais disponível.

---

## Índice

| # | Decisão | Status | Data |
|---|---|---|---|
| [0001](0001-idioma-pt-br.md) | Documentação em português (PT-BR) | Aceito | 2026-08-02 |
| [0002](0002-licenca-proprietaria.md) | Licença proprietária | Substituído por 0007 | 2026-08-02 |
| [0003](0003-fluxo-git-hibrido.md) | Fluxo Git híbrido | Aceito | 2026-08-02 |
| [0004](0004-arquitetura-da-documentacao.md) | Arquitetura da documentação | Aceito | 2026-08-02 |
| [0005](0005-stack-da-plataforma.md) | Stack da plataforma | Parcial — perguntas 3 a 6 abertas | 2026-08-02 |
| [0006](0006-nextjs-e-vercel.md) | Next.js e Vercel para a Fase 1 | Aceito | 2026-08-02 |
| [0007](0007-abertura-publica-licenca-mit.md) | Abertura pública sob licença MIT | Aceito | 2026-12-12 |

---

## Quando escrever um ADR

Escreva quando a decisão for **cara de reverter** ou **difícil de reconstituir depois**:

- escolha de linguagem, framework, banco de dados ou provedor de hospedagem;
- modelo de autenticação e autorização;
- formato de dados ou contrato de API público;
- convenção que passa a valer para todo o repositório;
- decisão de **não** fazer algo, quando a alternativa parecia óbvia.

**Não** escreva ADR para: correção de bug, refatoração local, ajuste de texto, escolha de
nome de variável ou qualquer coisa que o próprio código já explique.

Na dúvida, o teste é: *alguém vai perguntar "por que isso é assim?" daqui a um ano?*

---

## Como escrever

1. Copie a estrutura de um ADR existente — todos seguem o mesmo formato.
2. Numere sequencialmente, com quatro dígitos: `0006-`, `0007-`, …
3. Nomeie o arquivo em kebab-case, descrevendo a decisão e não o problema:
   `0006-autenticacao-por-convite.md`, não `0006-problema-de-login.md`.
4. Adicione a linha correspondente na tabela de índice acima.

### Estrutura obrigatória

```markdown
# NNNN — Título da decisão

- **Status:** Proposto | Aceito | Substituído por [NNNN](...) | Revogado
- **Data:** AAAA-MM-DD

## Contexto
O que era verdade quando a decisão foi tomada. Restrições reais, não justificativas.

## Decisão
O que foi decidido, em voz ativa e afirmativa.

## Consequências
O que passa a ser verdade — inclusive o que fica pior ou mais caro.

## Alternativas consideradas
O que foi descartado e por quê. Uma alternativa sem motivo de descarte não foi
considerada de verdade.
```

---

## Ciclo de vida

Um ADR é **imutável depois de aceito**. Registrar a decisão errada e corrigi-la em
seguida faz parte do histórico; reescrever o passado o destrói.

Quando uma decisão muda:

1. escreva um **novo** ADR com a decisão nova;
2. no ADR novo, cite o antigo no contexto;
3. no ADR antigo, altere apenas o `Status` para `Substituído por [NNNN](...)`.

Nenhuma outra edição em ADR aceito é permitida — exceto correção de erro de digitação.
