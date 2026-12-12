# Documentação

Índice completo da documentação da Codex Society.

A documentação é dividida por **pergunta respondida**, não por formato. Encontre a sua
pergunta abaixo.

---

## Identidade — *o que a Sociedade é e defende*

| Documento | Conteúdo |
|---|---|
| [`manifesto.md`](manifesto.md) | Filosofia, os três pilares e áreas de interesse |
| [`heraldica.md`](heraldica.md) | Significado de cada elemento do emblema oficial |
| [`identidade-visual.md`](identidade-visual.md) | Como a heráldica vira interface: paleta, tipografia, uso do emblema |
| [`glossario.md`](glossario.md) | Vocabulário oficial — termos com significado restrito aqui |
| [`comunicacao.md`](comunicacao.md) | Canais oficiais e o texto com que a Sociedade se apresenta fora daqui |

## Engenharia — *como se trabalha aqui*

| Documento | Conteúdo |
|---|---|
| [`engenharia/principios.md`](engenharia/principios.md) | Filosofia técnica: como decidir e ponderar trade-offs |
| [`engenharia/convencoes.md`](engenharia/convencoes.md) | Regras mecânicas: commits, nomes, Markdown, estrutura |
| [`engenharia/documentacao.md`](engenharia/documentacao.md) | Onde cada informação vive e como escrevê-la |
| [`engenharia/ia.md`](engenharia/ia.md) | Trabalho com agentes de IA e IA como produto |

## Direção — *o que existe e para onde vai*

| Documento | Conteúdo |
|---|---|
| [`arquitetura.md`](arquitetura.md) | Estado atual verificável e restrições permanentes |
| [`roadmap.md`](roadmap.md) | Fases: fundação → landing page → cadastro → ferramentas |

## Decisões — *por que é assim*

| Documento | Conteúdo |
|---|---|
| [`decisoes/README.md`](decisoes/README.md) | Índice de ADRs, quando escrever e como |

---

## Fora de `docs/`

| Documento | Conteúdo |
|---|---|
| [`../README.md`](../README.md) | Porta de entrada do repositório |
| [`../CLAUDE.md`](../CLAUDE.md) | Instruções operacionais para agentes de IA |
| [`../AGENTS.md`](../AGENTS.md) | Ponteiro para o `CLAUDE.md` |
| [`../CONTRIBUTING.md`](../CONTRIBUTING.md) | Fluxo de trabalho, commits e checklist de envio |
| [`../SECURITY.md`](../SECURITY.md) | Relato de vulnerabilidades e regras permanentes |
| [`../LICENSE`](../LICENSE) | Licença MIT |
| [`../CODE_OF_CONDUCT.md`](../CODE_OF_CONDUCT.md) | Código de conduta de quem participa |

---

## Estrutura do repositório

```text
codex-society/
├── README.md                  # porta de entrada
├── CLAUDE.md                  # instruções para agentes (curto, sempre em contexto)
├── AGENTS.md                  # ponteiro para CLAUDE.md
├── CONTRIBUTING.md            # como contribuir
├── SECURITY.md                # política de segurança
├── LICENSE                    # licença MIT
├── CODE_OF_CONDUCT.md         # código de conduta
├── app/                       # aplicação Next.js — a landing page
│   ├── components/            # seções da página
│   ├── conteudo.ts            # texto da página, derivado de docs/manifesto.md
│   ├── globals.css            # tema: paleta e tipografia
│   ├── layout.tsx
│   └── page.tsx
├── docs/
│   ├── README.md              # este índice
│   ├── manifesto.md
│   ├── heraldica.md
│   ├── identidade-visual.md
│   ├── glossario.md
│   ├── comunicacao.md
│   ├── arquitetura.md
│   ├── roadmap.md
│   ├── engenharia/
│   │   ├── principios.md
│   │   ├── convencoes.md
│   │   ├── documentacao.md
│   │   └── ia.md
│   └── decisoes/
│       ├── README.md          # índice e processo de ADR
│       └── NNNN-*.md          # um arquivo por decisão
├── public/
│   └── codex-society.png      # emblema oficial
├── .github/
│   ├── ISSUE_TEMPLATE/
│   ├── scripts/               # verificação de links
│   └── workflows/
└── .claude/
    └── settings.json          # permissões de ferramenta
```

---

## Por onde começar

**Novo Membro:** [`manifesto.md`](manifesto.md) →
[`engenharia/principios.md`](engenharia/principios.md) →
[`../CONTRIBUTING.md`](../CONTRIBUTING.md).

**Vai escrever documentação:** [`engenharia/documentacao.md`](engenharia/documentacao.md).

**Vai construir algo:** [`arquitetura.md`](arquitetura.md) →
[`engenharia/convencoes.md`](engenharia/convencoes.md) →
[`decisoes/0005-stack-da-plataforma.md`](decisoes/0005-stack-da-plataforma.md).

**Vai mexer na aparência:** [`identidade-visual.md`](identidade-visual.md) →
[`heraldica.md`](heraldica.md).

**Agente de IA:** [`../CLAUDE.md`](../CLAUDE.md) → [`engenharia/ia.md`](engenharia/ia.md).

---

## Manutenção deste índice

Todo documento em `docs/` aparece aqui. **Documento fora do índice não existe**: ninguém
o encontra e ninguém o mantém.

Ao adicionar, mover ou remover um documento, atualize este arquivo no mesmo commit. As
regras completas estão em [`engenharia/documentacao.md`](engenharia/documentacao.md).
