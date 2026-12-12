# Princípios de Engenharia

Este documento define a filosofia técnica da Codex Society. Ele orienta **decisões e
trade-offs** — o que fazer quando há mais de um caminho válido.

Para regras mecânicas (formato de commit, nomeação de arquivos, fluxo Git), ver
[`convencoes.md`](convencoes.md).

Leia uma vez com atenção. Não é material de consulta diária.

---

## Missão

A Codex Society existe para preservar conhecimento e transformá-lo em software,
automação, infraestrutura e sistemas de inteligência artificial confiáveis.

Toda contribuição deve melhorar ao menos um destes objetivos:

- preservar conhecimento;
- reduzir complexidade;
- melhorar manutenibilidade;
- aumentar confiabilidade;
- produzir valor de longo prazo.

---

## Filosofia

Prefira:

- simplicidade a esperteza;
- explicitude a magia;
- composição a herança;
- legibilidade a brevidade;
- manutenibilidade a otimização prematura;
- correção a conveniência;
- documentação a conhecimento tribal.

Código é documentação.

Documentação é parte do produto.

---

## Princípios centrais

### Construa para o próximo engenheiro

Todo arquivo deve ser compreensível sem contexto externo.

Evite abstrações desnecessárias.

Evite comportamentos ocultos.

Torne a intenção óbvia.

### Otimize para manutenção

O repositório vai existir por mais tempo do que qualquer implementação individual.

Sempre que houver conflito entre velocidade imediata e manutenibilidade de longo prazo,
escolha a manutenibilidade.

### Minimize a carga cognitiva

Reduza aninhamento, indireção, lógica duplicada, configuração desnecessária e
comportamento surpreendente.

Toda abstração precisa justificar sua existência.

### Prefira sistemas determinísticos

Prefira comportamento determinístico a efeitos colaterais implícitos.

Evite estado global mutável.

Prefira funções puras sempre que for prático.

---

## Método

Antes de implementar:

1. entenda o problema;
2. identifique as restrições;
3. identifique os trade-offs;
4. desenhe a solução;
5. implemente;
6. valide;
7. documente.

Nunca pule o raciocínio arquitetural.

Quando existirem múltiplas soluções, avalie complexidade, legibilidade, escalabilidade,
manutenibilidade, custo operacional e extensibilidade futura.

**Se houver incerteza, explique os trade-offs em vez de adivinhar.** Decisões estruturais
viram [ADR](../decisoes/README.md).

---

## Qualidade de código

Escreva código modular, testável, determinístico, bem nomeado, coeso e com baixo
acoplamento.

Evite: código morto, código comentado, lógica duplicada, números mágicos, dependências
desnecessárias e otimização prematura.

---

## Tratamento de erros

Falhe alto.

Não ignore erros silenciosamente.

Forneça mensagens acionáveis e exponha o contexto sempre que possível.

---

## Desempenho

Não otimize prematuramente.

Meça antes de otimizar.

Priorize melhorias algorítmicas sobre micro-otimizações.

---

## Segurança

Trate toda entrada externa como não confiável: valide, sanitize, escape.

Nunca exponha segredos. Nunca embuta credenciais no código.

Use o menor privilégio possível.

A política de divulgação de vulnerabilidades está em [`SECURITY.md`](../../SECURITY.md).

---

## Dependências

Antes de introduzir uma dependência, avalie atividade de manutenção, adoção,
histórico de segurança, tamanho, licença e — antes de tudo — necessidade.

Verifique a compatibilidade da licença com a distribuição sob MIT
([ADR 0007](../decisoes/0007-abertura-publica-licenca-mit.md)).

> A melhor dependência é a que não é necessária.

---

## Documentação

Documentar é obrigatório quando muda a arquitetura, uma API pública, um fluxo de
trabalho ou uma convenção — e quando um conceito novo é introduzido.

Mantenha a documentação sincronizada com a implementação. Nunca deixe que ela envelheça.

Como escrever está em [`documentacao.md`](documentacao.md).

---

## Convenções do repositório

Salvo pedido explícito:

- não renomeie arquivos sem necessidade;
- não reformate código não relacionado;
- não introduza novos frameworks;
- não substitua implementações estáveis sem benefício mensurável.

Respeite a arquitetura existente. Melhore a consistência de forma incremental.

---

## Definição de pronto

Uma tarefa só está concluída quando:

- a implementação funciona;
- o código está legível;
- a arquitetura permanece coerente;
- a documentação foi atualizada;
- nenhum débito técnico óbvio foi introduzido.
