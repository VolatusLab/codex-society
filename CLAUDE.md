# CLAUDE.md

Instruções operacionais para agentes neste repositório.

## Estado

Codex Society — comunidade de engenharia. O repositório contém **apenas documentação e
identidade visual**. Não há código de aplicação, dependência nem build.

Não invente stack: as escolhas estão abertas em `docs/decisoes/0005-stack-da-plataforma.md`.

## Regras inegociáveis

- **Português (PT-BR)** em toda a documentação.
- **Um lar canônico por conceito.** Nunca duplique texto entre arquivos — linke.
- **Nenhum dado pessoal real** em exemplos: use `Maria Exemplo`, `000.000.000-00`.
- **Nenhum segredo** em commit ou prompt.
- Documentação muda **no mesmo commit** que a mudança que a exige.

## Git

Formato: `tipo(escopo): resumo` — imperativo, minúsculo, sem ponto final.

Commit direto na `main` enquanto houver um contribuidor. Um commit, uma mudança lógica.

Decisão estrutural exige ADR em `docs/decisoes/` no mesmo commit.

## Antes de editar

| Vai mexer em… | Leia antes |
|---|---|
| documentação | `docs/engenharia/documentacao.md` |
| nomes, commits, Markdown | `docs/engenharia/convencoes.md` |
| decisão de projeto | `docs/engenharia/principios.md` |
| prompts, agentes, `.claude/` | `docs/engenharia/ia.md` |

## Mapa

| Quer saber… | Leia |
|---|---|
| o que a Sociedade defende | `docs/manifesto.md` |
| significado de um termo | `docs/glossario.md` |
| o que existe hoje | `docs/arquitetura.md` |
| o que vem depois | `docs/roadmap.md` |
| por que algo é assim | `docs/decisoes/README.md` |
| índice completo | `docs/README.md` |

## Verificação

Antes de encerrar uma mudança em documentação:

```bash
.github/scripts/verificar-links.sh
```

Link quebrado reprova no CI.
