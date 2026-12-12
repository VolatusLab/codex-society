<div align="center">

<img src="public/codex-society.png" alt="Emblema oficial da Codex Society" width="320" />

**Ex Codice, Aedificamus.**

*Conhecimento preservado • Engenharia aplicada • Legado construído*

</div>

---

# Codex Society

> **Ex Codice, Aedificamus.**
>
> *Do códice nasce aquilo que construímos.*

A **Codex Society** é uma comunidade de engenharia dedicada a preservar conhecimento e
transformá-lo em software, automação, inteligência artificial, infraestrutura e sistemas
digitais.

> **O conhecimento só alcança seu valor pleno quando é transformado em algo que as
> pessoas possam usar.**

O manifesto completo, os três pilares e as áreas de interesse estão em
**[`docs/manifesto.md`](docs/manifesto.md)**.

---

## Estado atual

Este repositório contém a **landing page institucional** e a documentação da Sociedade.

A página é estática: sem cadastro, sem banco de dados, sem rastreamento e sem nenhum dado
pessoal armazenado. O contato é por e-mail.

### Como rodar

Pré-requisitos: **Node.js 20.9 ou superior** e npm.

```bash
npm install
npm run dev      # desenvolvimento, em http://localhost:3000
npm run build    # build de produção
npm run start    # serve o build de produção
npm run lint     # ESLint
```

O que vem a seguir — site com cadastro de membros e ferramentas internas — está descrito
em **[`docs/roadmap.md`](docs/roadmap.md)**.

---

## Documentação

O mapa completo está em **[`docs/README.md`](docs/README.md)**. Os pontos de entrada mais
usados:

| Quero… | Leia |
|---|---|
| entender o que a Sociedade defende | [`docs/manifesto.md`](docs/manifesto.md) |
| entender o emblema e a identidade | [`docs/heraldica.md`](docs/heraldica.md) |
| mexer em cor, fonte ou no emblema | [`docs/identidade-visual.md`](docs/identidade-visual.md) |
| saber o significado exato de um termo | [`docs/glossario.md`](docs/glossario.md) |
| contribuir com o repositório | [`CONTRIBUTING.md`](CONTRIBUTING.md) |
| conhecer os princípios de engenharia | [`docs/engenharia/principios.md`](docs/engenharia/principios.md) |
| saber por que algo é como é | [`docs/decisoes/`](docs/decisoes/README.md) |
| trabalhar aqui com agentes de IA | [`CLAUDE.md`](CLAUDE.md) |

---

## Acesso e licença

Este repositório é **público** e o seu conteúdo é distribuído sob a **licença MIT** — ver
[`LICENSE`](LICENSE). Contribuições externas são bem-vindas por Pull Request; o fluxo
está em [`CONTRIBUTING.md`](CONTRIBUTING.md) e a conduta esperada, no
[`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md).

A **Sociedade**, por sua vez, é um grupo fechado: a admissão de Membros é por convite e
não há inscrição aberta. Abrir o repositório não abre o grupo — são fronteiras
diferentes, registradas no
[ADR 0007](docs/decisoes/0007-abertura-publica-licenca-mit.md).

A licença MIT não concede direito de marca: o nome "Codex Society", o lema
*Ex Codice, Aedificamus* e o emblema identificam a Sociedade e não devem ser usados para
identificar outros projetos, produtos ou grupos.

Para relatar uma vulnerabilidade, ver [`SECURITY.md`](SECURITY.md).

---

<div align="center">

### *Ex Codice, Aedificamus.*

Preservar conhecimento não é o objetivo final.

**Construir a partir dele é.**

</div>
