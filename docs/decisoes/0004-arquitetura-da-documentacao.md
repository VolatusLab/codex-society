# 0004 — Arquitetura da documentação

- **Status:** Aceito
- **Data:** 2026-08-02

## Contexto

A documentação inicial tinha bom conteúdo e má distribuição. Quatro problemas concretos:

1. **Sem lar canônico.** Os pilares *Preservar / Construir / Compartilhar* apareciam em
   `README.md` e em `HERALDICA.md`; o lema, em três arquivos. Atualizar um significava
   lembrar dos outros — e o esquecimento é a origem de documentação contraditória.
2. **`CLAUDE.md` filosófico.** Eram 4,6 KB de princípios abstratos, carregados em *todo*
   contexto de agente, sem uma única informação específica deste repositório (layout,
   comandos, convenções, fluxo Git). O arquivo mais caro em contexto era o menos
   acionável.
3. **Sem registro de decisões.** Escolhas de idioma, licença e fluxo Git existiam apenas
   no histórico de conversa.
4. **Estrutura plana.** Identidade, engenharia e decisões conviviam no mesmo nível, sem
   critério de leitura.

## Decisão

A documentação passa a se organizar por **quatro compartimentos**, separados pela
pergunta que respondem:

| Compartimento | Pergunta | Onde |
|---|---|---|
| Identidade | *O que é a Sociedade e o que ela defende?* | `docs/manifesto.md`, `docs/heraldica.md`, `docs/glossario.md` |
| Engenharia | *Como se trabalha aqui?* | `docs/engenharia/` |
| Direção | *Para onde isso vai?* | `docs/arquitetura.md`, `docs/roadmap.md` |
| Decisões | *Por que é assim?* | `docs/decisoes/` |

Três regras governam o conjunto:

1. **Um lar canônico por conceito.** Cada ideia é definida em exatamente um arquivo. Os
   demais **linkam**, nunca copiam.
2. **`CLAUDE.md` é operacional e curto** (< 2 KB): estado do repo, regras
   não-negociáveis, convenção de commit e um mapa de "quer X → leia Y". A filosofia de
   engenharia foi movida para `docs/engenharia/principios.md`.
3. **`CLAUDE.md` referencia caminhos como texto simples, sem `@import`.** A sintaxe
   `@caminho` do Claude Code inlineia o arquivo no contexto, o que reconstituiria
   exatamente o problema que a redução resolveu. Agentes leem os documentos sob demanda.

O estilo de escrita e o critério de qual documento recebe o quê estão em
[`docs/engenharia/documentacao.md`](../engenharia/documentacao.md).

## Consequências

- `CLAUDE.md` caiu de 4,6 KB para menos de 2 KB, com ganho de especificidade: cada linha
  restante é sobre *este* repositório.
- Atualizar um conceito passa a ser uma edição em um arquivo. Em contrapartida, a
  navegação depende de links corretos — por isso existe verificação automática de links
  em `.github/workflows/docs.yml`.
- A regra do lar canônico exige disciplina no momento de escrever: a tentação de repetir
  um parágrafo "para o leitor não precisar clicar" é o que produz a divergência.
- A estrutura suporta o crescimento previsto (landing page, cadastro, ferramentas) sem
  reorganização: código novo traz documentos novos dentro dos compartimentos existentes.
- Há dois níveis de diretório em `docs/`. É o mínimo que separa engenharia de decisões
  sem criar hierarquia profunda.

## Alternativas consideradas

**Manter tudo plano em `docs/`.** É a convenção dos projetos vizinhos do workspace
(`projeto-violeta`, `central-security`) e funciona bem com 4 a 6 arquivos. Descartada
aqui porque os ADRs são uma série que só cresce: em um ano seriam vinte arquivos
`NNNN-*.md` misturados com a documentação temática.

**Manter a filosofia dentro de `CLAUDE.md`.** Descartada: princípios de engenharia são
para o engenheiro decidir trade-offs, e são lidos uma vez com atenção — não a cada
invocação de agente. Mantê-los ali custava contexto em toda sessão para conteúdo que o
agente não precisa reler.

**Wiki do GitHub.** Descartada: a wiki vive fora do controle de versão do repositório,
não passa por revisão junto com o código e não é visível para agentes que trabalham no
clone local. Documentação é parte do produto e versiona com ele.
