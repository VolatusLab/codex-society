# 0002 — Licença proprietária

- **Status:** Substituído por [0007](0007-abertura-publica-licenca-mit.md)
- **Data:** 2026-08-02

## Contexto

O repositório foi criado privado, para um grupo fechado. A ausência de arquivo `LICENSE`
não significa "domínio público": significa ausência de regra explícita, o que gera
ambiguidade sobre o que membros com acesso podem fazer com o conteúdo.

Três fatos moldaram a decisão:

- a Sociedade é fechada por convite, e o acesso ao repositório é concedido caso a caso;
- o conteúdo inclui identidade visual própria (emblema, nome, lema), que não deve ser
  reaproveitada para identificar outros projetos;
- o futuro do projeto inclui ferramentas para membros, cujo modelo de distribuição ainda
  não está definido.

## Decisão

O repositório adota licença **proprietária, com todos os direitos reservados**, conforme
[`LICENSE`](../../LICENSE).

Membros autorizados podem ler, executar localmente e contribuir, para os fins da
Sociedade. A autorização é pessoal, intransferível e revogável.

Contribuições enviadas ao repositório são cedidas ao titular do copyright.

## Consequências

- Nenhum uso externo é permitido sem autorização escrita, o que preserva a liberdade de
  escolher o modelo de distribuição mais tarde.
- O GitHub não reconhece licenças customizadas: o repositório não exibirá selo de
  licença. É irrelevante enquanto ele for privado.
- Restringir agora é reversível; abrir agora não é. Código publicado sob licença
  permissiva não pode ser efetivamente "fechado" depois, porque as cópias já
  distribuídas permanecem válidas.
- A cláusula de cessão de contribuições precisa ser comunicada a todo novo membro antes
  do primeiro commit. Isso está registrado em [`CONTRIBUTING.md`](../../CONTRIBUTING.md).
- Se parte do trabalho vier a ser aberta, isso será feito por repositório separado ou por
  novo ADR — não por exceção informal.

## Alternativas consideradas

**MIT.** Descartada: concede a terceiros mais direitos do que a Sociedade pretende
conceder hoje, e a concessão é irreversível para o que já foi publicado. Faria sentido se
a intenção fosse abrir o projeto, o que não é o caso.

**Nenhum arquivo `LICENSE`.** Descartada: na prática o efeito jurídico é semelhante
(todos os direitos reservados por padrão), mas deixa membros sem saber o que lhes é
permitido. O objetivo do arquivo aqui é informar o membro, não impedir o estranho.
