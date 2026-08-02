# Convenções

Regras mecânicas do repositório. Aplicáveis sem julgamento.

O raciocínio por trás delas está em [`principios.md`](principios.md).

---

## Idioma

Documentação em **português do Brasil** ([ADR 0001](../decisoes/0001-idioma-pt-br.md)).

Permanecem em inglês: nomes de arquivos convencionais (`README.md`, `CLAUDE.md`,
`LICENSE`, …), tipos de commit, identificadores de código e termos técnicos consagrados.

---

## Nomeação de arquivos

| Onde | Regra | Exemplo |
|---|---|---|
| Raiz do repositório | Convenção do ecossistema, em maiúsculas | `README.md`, `CONTRIBUTING.md` |
| `docs/` | kebab-case minúsculo, em português | `glossario.md`, `arquitetura.md` |
| `docs/decisoes/` | `NNNN-descricao-da-decisao.md` | `0003-fluxo-git-hibrido.md` |
| `.github/` | minúsculo, exceto `ISSUE_TEMPLATE/` | `pull_request_template.md` |

Sem acentos e sem espaços em nomes de arquivo. O conteúdo é acentuado normalmente.

Nomeie pelo assunto, não pelo tipo: `arquitetura.md`, não `doc-arquitetura.md`.

---

## Commits

### Formato

```
tipo(escopo): resumo
```

- **tipo** — obrigatório, da tabela abaixo;
- **escopo** — obrigatório, a área afetada, em uma palavra minúscula;
- **resumo** — imperativo, minúsculo, sem ponto final, até 72 caracteres.

### Tipos

| Tipo | Uso |
|---|---|
| `feat` | nova funcionalidade |
| `fix` | correção de defeito |
| `docs` | documentação |
| `refactor` | mudança interna sem alterar comportamento |
| `test` | testes |
| `chore` | infraestrutura, configuração, tarefas de manutenção |
| `perf` | melhoria de desempenho medida |

### Exemplos

```
docs(decisoes): registra ADR do fluxo Git híbrido
feat(auth): adiciona convite por token de uso único
fix(parser): trata documento vazio sem lançar exceção
chore(github): adiciona verificação de links na documentação
```

### Regras

- **Um commit, uma mudança lógica.** Se o resumo precisa de "e", provavelmente são dois
  commits.
- O corpo do commit é opcional; use-o para o **porquê**, nunca para repetir o *o quê*.
- Decisão estrutural exige [ADR](../decisoes/README.md) no mesmo commit que a implementa.
- Nunca faça commit de segredos — ver [`SECURITY.md`](../../SECURITY.md).

---

## Branches

Enquanto vigorar o regime de um contribuidor, o trabalho vai direto na `main`
([ADR 0003](../decisoes/0003-fluxo-git-hibrido.md)).

Quando houver branch, o nome segue o tipo do commit:

```
tipo/descricao-curta
```

Exemplos: `feat/cadastro-de-membros`, `docs/glossario`, `fix/link-quebrado`.

---

## Markdown

- Um `# H1` por arquivo, na primeira linha (exceto quando houver bloco visual de abertura,
  como no `README.md`).
- Linhas com no máximo **100 colunas**, quebradas em limite de palavra.
- Listas com `-`; numeradas apenas quando a ordem importar.
- Links relativos entre documentos, sempre com a extensão: `[texto](../decisoes/README.md)`.
- Blocos de código sempre com a linguagem declarada: ` ```bash `, ` ```json `.
- Sem HTML, exceto para centralizar elementos visuais.

Todo link relativo é verificado no CI (`.github/workflows/docs.yml`). Link quebrado
reprova.

---

## Código

### TypeScript

- Modo `strict`, com `noUncheckedIndexedAccess`, `noUnusedLocals` e
  `noUnusedParameters`. Não afrouxe para fazer algo compilar.
- Sem `any`. Sem `@ts-ignore` e sem `@ts-expect-error` sem comentário explicando o
  porquê.
- Sem `as` para forçar um tipo que não se sustenta — corrija a origem.

### Componentes React

- Um componente por arquivo, em `app/components/`, com nome em `PascalCase` e português:
  `Rodape.tsx`, não `Footer.tsx`.
- **Server Components por padrão.** `"use client"` só quando houver estado, efeito ou
  evento do navegador — e a página atual não tem nenhum.
- Exportação nomeada (`export function Nav()`), exceto `page.tsx` e `layout.tsx`, que o
  Next.js exige como `default`.
- Componente recebe dados, não os busca. O texto da página vive em `app/conteudo.ts`.

### CSS

- Tailwind utilitário direto no JSX.
- Cor sempre por token do tema (`text-texto-suave`), **nunca** valor literal
  (`text-[#a3a3a3]`). Token novo entra em `@theme`, em `app/globals.css`.
- Padrão que se repete em três ou mais lugares vira classe em `@layer components`
  (`.botao-primario`, `.destaque`). Abaixo disso, utilitário no lugar.
- Toda cor de texto precisa atingir **4,5:1** de contraste — ver
  [`../identidade-visual.md`](../identidade-visual.md).

### Dependências

A aplicação tem três dependências de execução: `next`, `react`, `react-dom`. Adicionar
uma quarta exige a avaliação de [`principios.md`](principios.md) e, se for estrutural,
um [ADR](../decisoes/README.md).

Rode `npm audit` após qualquer mudança em `package.json`. O repositório está em zero
vulnerabilidades e deve continuar assim.

---

## Estrutura de diretórios

```text
.
├── app/                  # aplicação Next.js
│   └── components/       # seções da página
├── docs/                 # documentação (ver docs/README.md)
│   ├── engenharia/       # como se trabalha aqui
│   └── decisoes/         # ADRs
├── public/               # ativos públicos (emblema)
└── .github/              # templates e automações
```

Um diretório novo em `docs/` só se justifica quando houver **três ou mais** documentos do
mesmo tipo. Abaixo disso, arquivo na raiz de `docs/`.

---

## Ativos

Ativos de identidade ficam em `public/`, com nome descritivo e minúsculo.

Não substitua o emblema oficial ([`public/codex-society.png`](../../public/codex-society.png))
sem decisão registrada — ele é elemento de identidade protegido pela
[`LICENSE`](../../LICENSE), cláusula 4.
