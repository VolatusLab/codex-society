# Como contribuir

Este repositório é fechado. Contribuições vêm de Membros da Codex Society com acesso
concedido pelo Fundador.

Antes do primeiro commit, leia:

1. [`docs/engenharia/principios.md`](docs/engenharia/principios.md) — como decidir;
2. [`docs/engenharia/convencoes.md`](docs/engenharia/convencoes.md) — como escrever;
3. [`docs/glossario.md`](docs/glossario.md) — o vocabulário oficial.

---

## Antes de começar

**Cessão de direitos.** Toda contribuição enviada a este repositório é cedida ao titular
do copyright e passa a valer sob os termos da [`LICENSE`](LICENSE). Ao abrir um Pull
Request ou fazer commit, você concorda com isso.

**Não envie o que não é seu.** Código de terceiro só entra com licença compatível e
atribuição registrada.

---

## Fluxo de trabalho

O fluxo é **híbrido** e depende do número de contribuidores com acesso de escrita
([ADR 0003](docs/decisoes/0003-fluxo-git-hibrido.md)).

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

1. comunicar ao novo Membro a cláusula de cessão de direitos acima;
2. verificar se a proteção de branch está disponível (ver abaixo) e, se estiver,
   proteger a `main` contra push direto, exigindo Pull Request com ao menos uma aprovação
   e a verificação de documentação verde antes do merge;
3. se não estiver disponível, registrar que o PR obrigatório vale como **acordo entre
   Membros**, não como regra imposta pela plataforma;
4. atualizar o [ADR 0003](docs/decisoes/0003-fluxo-git-hibrido.md) com a data efetiva da
   migração.

> **Proteção de branch exige plano pago.** Em repositório privado, o GitHub só permite
> proteger branches com plano Pro ou em organização com plano equivalente — a API
> responde `HTTP 403` na conta atual. Enquanto essa condição não for satisfeita, a regra
> depende de disciplina, não de bloqueio técnico. Detalhes na
> [correção do ADR 0003](docs/decisoes/0003-fluxo-git-hibrido.md).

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
