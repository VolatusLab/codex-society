# Como escrever documentação

Na Codex Society, documentação é parte do produto — não um subproduto dele. Este
documento define **onde** cada informação vive e **como** ela é escrita.

Convenções de formato (Markdown, nomes de arquivo, limite de colunas) estão em
[`convencoes.md`](convencoes.md).

---

## A regra fundamental: um lar canônico por conceito

Cada conceito é definido em **exatamente um arquivo**. Todos os outros linkam.

Isso não é preferência estética. Um conceito descrito em dois lugares só permanece
correto enquanto alguém lembrar de atualizar os dois — e o esquecimento é o mecanismo
pelo qual a documentação passa a mentir.

Quando sentir vontade de repetir um parágrafo "para o leitor não precisar clicar":
**linke**. O clique custa segundos; a contradição custa confiança em toda a documentação.

Exceção única: uma frase de síntese que enquadre o link. `README.md` pode dizer o que a
Sociedade é em duas linhas e apontar para o manifesto — não pode reproduzir os pilares.

---

## Onde cada coisa vai

A documentação é dividida por **pergunta respondida**, não por formato:

| Pergunta | Compartimento | Arquivos |
|---|---|---|
| O que a Sociedade é e defende? | Identidade | [`manifesto.md`](../manifesto.md), [`heraldica.md`](../heraldica.md), [`glossario.md`](../glossario.md) |
| Como se trabalha aqui? | Engenharia | [`engenharia/`](principios.md) |
| Para onde isso vai? | Direção | [`arquitetura.md`](../arquitetura.md), [`roadmap.md`](../roadmap.md) |
| Por que é assim? | Decisões | [`decisoes/`](../decisoes/README.md) |

### Teste de destino

Antes de escrever, responda: *que pergunta este texto responde?*

- "Por que escolhemos X?" → **ADR**. Nunca dilua a justificativa dentro de um documento
  temático.
- "Como faço Y?" → documento de engenharia.
- "O que significa Z?" → [glossário](../glossario.md), se o termo for específico da
  Sociedade.
- "O que existe hoje?" → [`arquitetura.md`](../arquitetura.md).
- "O que vem depois?" → [`roadmap.md`](../roadmap.md).

Se o texto responde a duas perguntas, ele é dois textos.

---

## Estilo

**Escreva afirmativo e no presente.** "O acesso é concedido por convite", não "o acesso
será concedido" nem "pretendemos conceder".

**Instrução no imperativo.** "Valide toda entrada externa", não "entradas externas devem
ser validadas".

**Uma ideia por parágrafo.** Parágrafos curtos. O leitor está procurando algo, não lendo
por prazer.

**Frase declarativa antes da elaboração.** Defina em uma linha e só então explique.

**Sem adjetivo de venda.** "Robusto", "poderoso", "elegante" e "de ponta" não informam.
Descreva o que a coisa faz e sob quais restrições.

**Diga o que não vale.** Uma regra sem exceções declaradas será aplicada onde não deveria.

**Tabela quando há dimensão comparável.** Prosa quando há raciocínio. Nunca tabela de uma
coluna.

---

## Honestidade

Documentar o que ainda não existe é a maneira mais rápida de tornar a documentação
inútil.

- Descreva o estado **atual**. Intenção vai para o [roadmap](../roadmap.md); hipótese vai
  para um [ADR](../decisoes/README.md) com status `Proposto`.
- Registre o que está em aberto explicitamente. Uma lacuna declarada é informação; uma
  lacuna silenciosa é armadilha.
- Registre também o que ficou **pior** com uma decisão. ADR que só lista benefícios não
  documentou um trade-off — documentou uma justificativa.

---

## Quando atualizar

Documentação e mudança viajam **no mesmo commit**. Documentação atualizada "depois" é
documentação desatualizada no intervalo, e o intervalo tende ao infinito.

Atualize obrigatoriamente quando mudar: arquitetura, API pública, fluxo de trabalho,
convenção — ou quando um conceito novo for introduzido.

Ao mover ou renomear um documento, corrija todos os links que apontam para ele. O CI
(`.github/workflows/docs.yml`) verifica isso, mas encontrar antes do push é mais barato.

---

## Ao adicionar um documento

1. Aplique o teste de destino acima — talvez ele pertença a um arquivo existente.
2. Nomeie conforme [`convencoes.md`](convencoes.md).
3. Registre-o no índice [`docs/README.md`](../README.md). **Documento fora do índice não
   existe**: ninguém o encontra e ninguém o mantém.
4. Linke, a partir dele, os documentos relacionados — e a partir deles, este novo.

---

## Ao remover um documento

Não apague conteúdo ainda verdadeiro só porque o arquivo incomoda. Funda-o no documento
canônico do assunto.

Apague quando o conteúdo estiver **falso** ou tiver sido substituído. O histórico do Git
preserva o que foi removido; documentação errada em arquivo vivo não tem essa proteção.

Sempre remova a entrada correspondente no índice e conserte os links que apontavam para
o arquivo.
