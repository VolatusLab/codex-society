# Engenharia de IA

A Codex Society usa agentes de IA como ferramenta de engenharia de primeira classe. Este
documento define como isso é feito aqui.

Duas convicções sustentam o resto:

1. **Contexto é um recurso escasso.** O que o agente lê a cada invocação tem custo e
   compete por atenção. Documentação boa para humanos não é automaticamente boa para
   agentes.
2. **A responsabilidade não é delegável.** Quem faz o commit responde pelo código, tenha
   ele sido escrito por pessoa ou por agente.

---

## Arquivos de instrução

| Arquivo | Papel |
|---|---|
| [`CLAUDE.md`](../../CLAUDE.md) | Instruções operacionais, carregadas em **todo** contexto |
| [`AGENTS.md`](../../AGENTS.md) | Ponteiro para o `CLAUDE.md`, para ferramentas que adotam esse nome |
| `.claude/settings.json` | Permissões de ferramenta do Claude Code neste repositório |
| `.claude/skills/` | Fluxos de trabalho reutilizáveis, invocados sob demanda — ainda não há nenhum |

### Por que o `CLAUDE.md` é curto

Ele é carregado por inteiro, em toda invocação de agente, antes de qualquer trabalho.
Cada linha ali é paga sempre — inclusive nas sessões que não precisam dela.

Disso decorrem três regras:

- **O `CLAUDE.md` contém apenas o que é específico deste repositório.** Princípio geral de
  engenharia ("prefira composição a herança") não entra: um bom modelo já sabe, e o que
  ele não sabe é o layout dos nossos arquivos, nosso fluxo Git e nossas regras
  inegociáveis.
- **Ele instrui, não explica.** Frases imperativas e verificáveis. Justificativa vai para
  [`principios.md`](principios.md) ou para um [ADR](../decisoes/README.md).
- **Ele referencia caminhos como texto simples.** O Claude Code interpreta `@caminho`
  como *import* e inlineia o arquivo no contexto — o que anularia a economia. Escrevemos
  `` `docs/engenharia/convencoes.md` `` para que o agente **leia sob demanda**, só quando
  a tarefa exigir.

Limite operacional: **2 KB**. Ao ultrapassar, mova conteúdo para `docs/` em vez de
compactar a redação.

### Permissões

`.claude/settings.json` pré-autoriza apenas comandos específicos e de baixo risco —
leitura do Git (`status`, `diff`, `log`, `show`), `npm run lint`, `npm run build`,
`npm run dev` e a verificação de links. Comandos de provedor (`gh`, `vercel`,
`supabase`), carregamento de `.env` e curingas amplos não são pré-autorizados: desde a
abertura pública do repositório
([ADR 0007](../decisoes/0007-abertura-publica-licenca-mit.md)), essa configuração também
é lida por qualquer visitante, e permissão ampla aqui é superfície pública.

Ao adicionar uma permissão, prefira o comando específico ao curinga amplo, e nunca
pré-autorize comandos destrutivos ou irreversíveis. Aprovar caso a caso é barato;
descobrir tarde que um agente tinha permissão de mais, não.

---

## Como trabalhar com agentes aqui

### Antes

- **Dê a tarefa, não a solução.** Descrever o resultado esperado e as restrições produz
  trabalho melhor do que ditar a implementação — e revela discordância cedo.
- **Aponte o documento certo.** Uma tarefa de documentação começa por
  [`documentacao.md`](documentacao.md); uma de convenção, por
  [`convencoes.md`](convencoes.md).
- **Peça o plano antes da execução** quando a mudança for estrutural, tocar vários
  arquivos ou for cara de reverter.

### Durante

Estas regras valem para todo agente que opera neste repositório:

- **Não invente API.** Verifique que a função, o campo ou o parâmetro existem antes de
  usá-los. Assinatura plausível não é assinatura real.
- **Prefira mudança incremental a reescrita.** Reescrever é mais fácil para o agente e
  mais caro para quem revisa.
- **Preserve as convenções existentes.** Código novo deve ser indistinguível do código ao
  redor em nomeação, estilo e densidade de comentário.
- **Não implemente o especulativo.** Abstração para requisito que ainda não existe é
  débito, não preparo.
- **Diante de ambiguidade, pergunte.** Adivinhar em silêncio custa mais do que uma
  pergunta.
- **Relate o resultado com fidelidade.** Teste que falhou, etapa pulada e suposição
  adotada são parte do relatório.

### Depois

- **Revise como se revisa um colega.** Volume de código gerado rápido não altera o
  padrão de revisão — apenas torna a revisão o gargalo, e é isso mesmo que ela deve ser.
- **Verifique as afirmações, não só o código.** "Os testes passam" é uma alegação até
  você ver a saída.
- **Desconfie do plausível.** O erro característico de um agente não parece errado: ele
  parece razoável e está errado em um detalhe verificável.

---

## Decisões tomadas em conversa

Uma sessão com agente produz decisões junto com código. **A sessão é efêmera; a decisão,
não.**

Se a escolha for estrutural — algo que alguém vai questionar daqui a um ano — escreva um
[ADR](../decisoes/README.md) no mesmo commit. O histórico de chat não é armazenamento
durável: ele não é versionado, não é revisado e não acompanha o repositório.

---

## Dados e segredos

- **Nunca cole segredo em prompt.** Chave, token e credencial não devem entrar no
  contexto de um agente — ver [`SECURITY.md`](../../SECURITY.md).
- **Nunca use dado pessoal real em exemplo.** Documentação, teste e fixture usam
  marcadores óbvios: `Maria Exemplo`, `000.000.000-00`, `membro@exemplo.org`.
- **Trate saída de agente como entrada não confiável** quando ela alimentar outro
  sistema. As regras de validação de [`principios.md`](principios.md) valem integralmente
  aqui.

---

## IA como produto

*Inteligência Artificial* e *Agentes de IA* estão entre as áreas de interesse da Sociedade
([manifesto](../manifesto.md)). Quando um artefato **construído** aqui usar IA, valem as
mesmas exigências de qualquer sistema:

- **Determinismo nas bordas.** A saída do modelo é não determinística; o que a cerca —
  validação, roteamento, tratamento de erro — não pode ser.
- **Falha explícita.** Modelo indisponível, resposta fora do schema ou limite excedido
  são estados previstos, com tratamento definido.
- **Prompt é código.** Versionado, revisado e alterado em commit próprio.
- **Custo é requisito.** Tokens por operação entram no desenho, não na fatura.

Escolhas de modelo, provedor e arquitetura de agente são decisões estruturais e exigem
[ADR](../decisoes/README.md).
