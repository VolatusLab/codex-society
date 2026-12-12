# CLAUDE.md

## Estado

Codex Society — comunidade de engenharia, fechada por convite. O repositório é
**público, sob licença MIT** (ADR 0007) e contém a **landing page institucional** e a
documentação da Sociedade. Tudo aqui é público desde o commit.

Não há autenticação, banco de dados nem dado de Membro. A página é estática; o contato é
`mailto:`. Autenticação e banco seguem abertos em
`docs/decisoes/0005-stack-da-plataforma.md` — não invente escolha.

## Comandos

```bash
npm run dev     # desenvolvimento
npm run build   # build de produção
npm run lint    # ESLint
```

## Regras inegociáveis

- **Português (PT-BR)** em documentação, nomes de componente e conteúdo.
- **Um lar canônico por conceito.** Nunca duplique texto entre arquivos — linke.
- **Nenhum dado pessoal real** em exemplos: use `Maria Exemplo`, `000.000.000-00`.
- **Nenhum segredo** em commit ou prompt.
- **Nada de prova social inventada** na página: sem contadores, logos ou depoimentos.
- **Contraste mínimo de 4,5:1** em texto. Meça antes de usar cor nova.
- Documentação muda **no mesmo commit** que a mudança que a exige.

## Git

Formato: `tipo(escopo): resumo` — imperativo, minúsculo, sem ponto final.

Commit direto na `main` enquanto houver um contribuidor. Um commit, uma mudança lógica.

Decisão estrutural exige ADR em `docs/decisoes/` no mesmo commit.

## Antes de editar

| Vai mexer em… | Leia antes |
|---|---|
| componentes, CSS, TypeScript | `docs/engenharia/convencoes.md` |
| cor, fonte, emblema | `docs/identidade-visual.md` |
| documentação | `docs/engenharia/documentacao.md` |
| decisão de projeto | `docs/engenharia/principios.md` |
| prompts, agentes, `.claude/` | `docs/engenharia/ia.md` |

Índice completo da documentação: `docs/README.md`.

## Verificação

```bash
npm run lint && npm run build
.github/scripts/verificar-links.sh
```

Link quebrado reprova no CI. O emblema **nunca** vai em `<img>` direto — só por
`next/image`, com a classe `.mascara-circular`.
