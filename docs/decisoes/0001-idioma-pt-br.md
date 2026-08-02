# 0001 — Documentação em português (PT-BR)

- **Status:** Aceito
- **Data:** 2026-08-02

## Contexto

O repositório nasceu com a documentação em dois idiomas: `README.md` e `CLAUDE.md` em
inglês, `docs/HERALDICA.md` em português. Não havia regra registrada, apenas o resultado
de decisões pontuais.

Fatos que pesaram na decisão:

- todos os contribuidores atuais e previstos são falantes nativos de português;
- o repositório é privado e o grupo é fechado por convite;
- os demais projetos do mesmo workspace documentam em português;
- documentação bilíngue exige manter duas versões sincronizadas, e a versão menos lida
  fica obsoleta primeiro.

## Decisão

Toda a documentação deste repositório é escrita em **português do Brasil**.

Permanecem em inglês, por serem termos técnicos consagrados ou identificadores:

- nomes de arquivos convencionais do ecossistema: `README.md`, `CLAUDE.md`, `AGENTS.md`,
  `CONTRIBUTING.md`, `SECURITY.md`, `LICENSE`;
- tipos de commit: `feat`, `fix`, `docs`, `refactor`, `chore`, `test`;
- identificadores de código, nomes de tecnologias e siglas: `commit`, `pull request`,
  `branch`, `ADR`, `OSINT`;
- o lema latino *Ex Codice, Aedificamus*.

Nomes de arquivos dentro de `docs/` são em português, em kebab-case minúsculo.

## Consequências

- `README.md` e `CLAUDE.md` foram traduzidos; `HERALDICA.md` virou `docs/heraldica.md`.
- Um contribuidor que não leia português fica excluído. É um custo aceito enquanto o
  grupo for fechado e lusófono.
- Se o projeto abrir ao público internacional, a decisão deve ser revista por um novo
  ADR — não por tradução ad hoc de arquivos isolados.
- Textos voltados ao público externo (landing page, futuro site) **não** ficam presos a
  esta decisão: ela governa a documentação do repositório, não o produto.

## Alternativas consideradas

**Inglês em tudo.** Descartada: nenhum contribuidor atual se beneficia, e o custo de
escrever em segunda língua reduz a qualidade e a frequência da documentação — que é
justamente o que este projeto quer maximizar.

**Bilíngue (EN público / PT-BR interno).** Descartada por custo de sincronização. Com um
único contribuidor, garantir que duas versões não divirjam é trabalho recorrente sem
leitor correspondente. Reconsiderável quando houver público externo real.
