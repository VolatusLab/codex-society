# 0007 — Abertura pública do repositório sob licença MIT

- **Status:** Aceito
- **Data:** 2026-12-12

## Contexto

O repositório foi criado privado, sob licença proprietária
([ADR 0002](0002-licenca-proprietaria.md)). O [roadmap](../roadmap.md) registrava a
abertura do código ao público como fora de escopo, exigindo novo ADR — nunca exceção
informal. Este é esse ADR.

Uma auditoria prévia verificou o repositório inteiro antes da abertura: landing page
estática, sem autenticação, banco de dados, rota de API ou dado de Membro; nenhum
segredo, credencial ou dado pessoal de terceiro encontrado; dependências apenas
públicas. Os bloqueios eram de governança e de texto — licença proprietária e
documentos que descreviam o repositório como fechado —, não de vazamento técnico.

Dois fatos delimitam a decisão:

- a **Sociedade** continua fechada, com admissão por convite. O que se abre é o
  **repositório**, não o grupo;
- a abertura é, na prática, irreversível para o que for publicado: cópias distribuídas
  sob licença permissiva permanecem válidas mesmo se o repositório voltar a ser
  privado.

## Decisão

O repositório torna-se **público** e adota a **licença MIT**, conforme
[`LICENSE`](../../LICENSE). O ADR 0002 fica substituído por este.

Em consequência:

- qualquer pessoa pode ler, usar, copiar, modificar e distribuir o conteúdo, nos
  termos da MIT;
- contribuições externas são aceitas por Pull Request e entram sob a mesma licença
  MIT — não há cessão de direitos ao titular do copyright;
- a admissão à Sociedade segue por convite, e o acesso de **escrita** ao repositório
  segue pessoal e revogável;
- a licença MIT não concede direito de marca: o nome "Codex Society", o lema
  *Ex Codice, Aedificamus* e o emblema identificam a Sociedade e não devem ser usados
  para identificar outros projetos, produtos ou grupos;
- com o repositório público, a proteção da branch `main` passa a estar disponível sem
  plano pago. Ela deve impedir push forçado e exclusão da branch e exigir as
  verificações automáticas, sem bloquear o mantenedor único. O gatilho de migração do
  [ADR 0003](0003-fluxo-git-hibrido.md) — PR obrigatório com aprovação a partir do
  segundo contribuidor com escrita — permanece válido.

## Consequências

- O trabalho da Sociedade passa a ser auditável por qualquer pessoa, o que é coerente
  com os pilares **Preservar** e **Compartilhar** do [manifesto](../manifesto.md).
- Tudo o que entrar no repositório deve ser tratado como público desde o commit:
  nenhum segredo, credencial ou dado pessoal real, em nenhuma branch. As regras de
  [`SECURITY.md`](../../SECURITY.md) passam a ser a fronteira, não a visibilidade.
- O e-mail de contato já publicado na landing page e o e-mail de autor do histórico
  Git ficam visíveis publicamente. É exposição consciente e aceita nesta decisão.
- Dependências futuras precisam ser compatíveis com distribuição sob MIT. Copyleft
  forte exige avaliação antes da adoção, como já registrava o
  [ADR 0005](0005-stack-da-plataforma.md).
- A documentação em português (PT-BR) permanece, conforme o
  [ADR 0001](0001-idioma-pt-br.md). A abertura não cria, por si só, público externo que
  justifique documentação bilíngue.
- Ferramentas internas e a futura área de Membros não herdam automaticamente esta
  decisão: cada uma avalia a própria abertura, e dado de Membro nunca vive em
  repositório público.

## Alternativas consideradas

**Manter a licença proprietária com visibilidade pública.** Descartada: publicar para
leitura sem permitir uso gera ambiguidade sobre o que terceiros podem fazer e não
realiza o pilar Compartilhar. Se o conteúdo pode ser lido por todos, a regra de uso
deve ser explícita e simples.

**Apache-2.0.** Descartada por simplicidade: a cláusula expressa de patente é valiosa
em projetos com risco de patente conhecido, o que não é o caso de uma landing page e
sua documentação. A MIT é a licença permissiva mais reconhecida e a de menor atrito
para quem reutiliza.

**Abrir em repositório separado, mantendo este privado.** Descartada: duplicaria a
documentação e criaria dois lares para o mesmo conceito, contra o
[ADR 0004](0004-arquitetura-da-documentacao.md). O conteúdo atual já é institucional e
público por natureza — a landing page existe para ser vista.
