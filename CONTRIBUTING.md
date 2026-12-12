# Como contribuir

Este repositório é **público**, sob licença MIT
([ADR 0007](docs/decisoes/0007-abertura-publica-licenca-mit.md)). Contribuições
externas são bem-vindas por Pull Request. A Sociedade em si continua fechada, com
admissão por convite — contribuir aqui não é o mesmo que ingressar nela.

Ao participar, você concorda com o [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md).

Antes do primeiro commit, leia:

1. [`docs/engenharia/principios.md`](docs/engenharia/principios.md) — como decidir;
2. [`docs/engenharia/convencoes.md`](docs/engenharia/convencoes.md) — como escrever;
3. [`docs/glossario.md`](docs/glossario.md) — o vocabulário oficial.

---

## Antes de começar

**Licença da contribuição.** Este projeto é distribuído sob a licença MIT
([`LICENSE`](LICENSE)). Ao enviar uma contribuição, você a licencia sob os mesmos
termos e declara que tem o direito de fazê-lo. Você mantém o copyright da sua
contribuição — não há cessão de direitos.

**Não envie o que não é seu.** Código de terceiro só entra com licença compatível com
a MIT e atribuição registrada.

---

## Fluxo de trabalho

O fluxo é **híbrido** e depende do número de contribuidores com acesso de escrita
([ADR 0003](docs/decisoes/0003-fluxo-git-hibrido.md)).

**Quem não tem acesso de escrita** contribui por fork: faça fork do repositório, crie
uma branch `tipo/descricao-curta`, e abra um Pull Request contra a `main`. Quem mantém
o repositório revisa, pede ajustes se necessário e faz o merge.

### Regime atual — um contribuidor

```bash
git pull
# trabalhe
git add <arquivos>
git commit -m "tipo(escopo): resumo"
git push
```

Commit direto na `main`, sem branch e sem PR. Em compensação, o histórico é a única rede
de proteção: **commits pequenos e reversíveis não são opcionais**.

### Regime futuro — dois ou mais contribuidores

```bash
git switch -c tipo/descricao-curta
# trabalhe
git push -u origin tipo/descricao-curta
gh pr create
```

Branch por mudança, PR obrigatório, no mínimo uma aprovação, `main` protegida.

### Migração entre regimes

O gatilho é objetivo: **no momento em que o segundo colaborador recebe acesso de
escrita**, antes do primeiro commit dele.

Quem concede o acesso executa, na mesma sessão:

1. comunicar ao novo Membro que as contribuições entram sob a licença MIT, sem cessão
   de direitos;
2. verificar se a proteção de branch está disponível (ver abaixo) e, se estiver,
   proteger a `main` contra push direto, exigindo Pull Request com ao menos uma aprovação
   e a verificação de documentação verde antes do merge;
3. se não estiver disponível, registrar que o PR obrigatório vale como **acordo entre
   Membros**, não como regra imposta pela plataforma;
4. atualizar o [ADR 0003](docs/decisoes/0003-fluxo-git-hibrido.md) com a data efetiva da
   migração.

> **Proteção de branch.** Enquanto o repositório era privado, proteger a `main` exigia
> plano pago — a API respondia `HTTP 403` na conta atual, como registra a
> [correção do ADR 0003](docs/decisoes/0003-fluxo-git-hibrido.md). Com o repositório
> público ([ADR 0007](docs/decisoes/0007-abertura-publica-licenca-mit.md)), a proteção
> está disponível sem plano pago e deve impedir push forçado e exclusão da `main` e
> exigir as verificações automáticas verdes, sem bloquear o mantenedor único. No
> regime de dois ou mais contribuidores com escrita, ela passa a exigir também Pull
> Request com ao menos uma aprovação.

---

## Commits

Formato: `tipo(escopo): resumo`. Tipos, regras e exemplos em
[`docs/engenharia/convencoes.md`](docs/engenharia/convencoes.md).

O essencial:

- um commit, uma mudança lógica;
- resumo no imperativo, minúsculo, sem ponto final;
- corpo opcional, reservado ao **porquê**;
- documentação atualizada **no mesmo commit** que a mudança que a torna necessária.

---

## Quando escrever um ADR

Decisão estrutural exige [ADR](docs/decisoes/README.md) no mesmo commit que a implementa.

O teste: *alguém vai perguntar "por que isso é assim?" daqui a um ano?* Se sim, registre.

---

## Antes de enviar

- [ ] A documentação afetada foi atualizada no mesmo commit.
- [ ] Nenhum conceito foi duplicado — o documento canônico foi editado, os outros linkam.
- [ ] Links relativos apontam para arquivos que existem.
- [ ] Nenhum segredo, credencial ou dado pessoal real foi incluído.
- [ ] Exemplos usam marcadores óbvios (`Maria Exemplo`, `000.000.000-00`).
- [ ] Decisão estrutural, se houver, tem ADR correspondente.
- [ ] A mensagem de commit segue `tipo(escopo): resumo`.

Verificação local dos links, igual à do CI:

```bash
.github/scripts/verificar-links.sh
```

---

## Contribuindo com agentes de IA

Permitido e incentivado. As regras estão em
[`docs/engenharia/ia.md`](docs/engenharia/ia.md).

Duas delas não admitem exceção:

- **quem faz o commit responde pelo código**, tenha ele sido escrito por pessoa ou por
  agente;
- **nenhum segredo entra em prompt.**

---

## Reportando problemas

Abra uma issue usando o template adequado — defeito ou proposta.

Para vulnerabilidades de segurança, **não abra issue**: siga [`SECURITY.md`](SECURITY.md).
