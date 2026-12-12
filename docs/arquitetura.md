# Arquitetura

Este documento descreve o **estado atual** do sistema e as restrições que qualquer
arquitetura futura terá de respeitar.

Ele não descreve o que pretendemos construir — isso é o [roadmap](roadmap.md).

---

## Estado atual

O repositório contém a **landing page institucional** e a documentação da Sociedade.

Não existem ainda: autenticação, banco de dados, área restrita, dado de Membro
armazenado nem processamento no servidor.

```text
codex-society/
├── app/             # aplicação Next.js (a landing page)
│   ├── components/  # seções da página
│   ├── conteudo.ts  # texto da página, derivado de docs/manifesto.md
│   ├── globals.css  # tema: paleta e tipografia
│   ├── layout.tsx   # metadata, fontes, <html lang="pt-BR">
│   └── page.tsx     # composição das seções
├── docs/            # documentação (ver docs/README.md)
├── public/          # emblema oficial
├── .github/         # templates e verificação de links
└── .claude/         # configuração de agentes de IA
```

### Aplicação

| Aspecto | Escolha |
|---|---|
| Framework | Next.js 16, App Router ([ADR 0006](decisoes/0006-nextjs-e-vercel.md)) |
| Linguagem | TypeScript, modo `strict` |
| Estilo | Tailwind CSS v4, tema em `app/globals.css` |
| Fontes | `next/font`, auto-hospedadas no build |
| Renderização | **estática** — a página é pré-renderizada; nenhuma capacidade de servidor é usada |
| Hospedagem | Vercel |

Comandos: `npm run dev`, `npm run build`, `npm run lint`.

### Propriedades que a aplicação preserva

- **Estática de ponta a ponta.** Sem rota dinâmica, sem API, sem estado de servidor.
- **Sem dado pessoal.** O contato é `mailto:`; não há formulário nem armazenamento.
- **Sem rastreamento.** Nenhum analytics, pixel ou cookie.
- **Sem recurso proprietário de plataforma.** Roda em qualquer host com Node.js — o
  caminho de saída da Vercel permanece aberto.

### Automações

- `.github/workflows/docs.yml` — verifica que todo link relativo da documentação aponta
  para um arquivo existente.
- `.github/workflows/ci.yml` — lint e build em todo push e Pull Request.
- `.github/dependabot.yml` — propõe atualizações de dependência por Pull Request, para
  revisão humana.

---

## Restrições permanentes

Decorrem do que a Sociedade é e valem para qualquer implementação futura.

### Fronteira entre público e fechado

A landing page e este repositório são públicos
([ADR 0007](decisoes/0007-abertura-publica-licenca-mit.md)). A Sociedade e a futura
área de Membros são fechadas.

Essa fronteira precisa ser **explícita na arquitetura** — separação clara entre o que é
servido a qualquer visitante e o que exige autenticação. Não pode ser resultado emergente
de regras de rota espalhadas.

Hoje a fronteira é trivial: tudo o que existe é público, porque só existe a landing
page e a documentação. A Fase 2 é que a torna real — e dado de Membro nunca vive neste
repositório público.

### Acesso por convite

Não há auto-cadastro aberto. Um **Membro** existe porque foi admitido
([glossário](glossario.md)).

Todo modelo de autenticação considerado precisa suportar admissão controlada e
**revogação** — o acesso de Membro e o acesso de escrita ao repositório são revogáveis
por definição.

### Dados pessoais e LGPD

Qualquer cadastro implica tratamento de dado pessoal. Antes do primeiro registro real,
precisam estar definidos:

- a base legal do tratamento;
- o conjunto **mínimo** de dados coletados;
- o prazo de retenção;
- a via de exclusão a pedido do titular;
- onde os dados residem fisicamente.

Coletar "por precaução" um dado sem uso é o oposto de minimização.

### Um mantenedor

Enquanto houver um único mantenedor ativo, custo operacional e superfície de manutenção
pesam mais do que flexibilidade.

Na prática: serviço gerenciado tende a vencer infraestrutura própria; o cenário de projeto
ocioso entra no cálculo de custo; e todo componente adicionado precisa ter responsável
identificável.

### Documentação versionada junto

A documentação vive no repositório e muda no mesmo commit que a implementação
([ADR 0004](decisoes/0004-arquitetura-da-documentacao.md)).

### Licença MIT

O repositório é público e distribuído sob a licença MIT
([ADR 0007](decisoes/0007-abertura-publica-licenca-mit.md)). Dependências precisam ter
licença compatível com essa distribuição. Copyleft forte exige avaliação antes da
adoção.

---

## Princípios arquiteturais

Derivados de [`engenharia/principios.md`](engenharia/principios.md):

- **Comece pequeno e explícito.** A primeira versão de um componente deve caber na cabeça
  de uma pessoa.
- **Adie o que pode ser adiado.** Componente adicionado antes do requisito vira restrição
  arbitrária quando o requisito chega.
- **Toda fronteira precisa de dono.** Se dois componentes se falam, está documentado o
  que trafega e quem valida.
- **Nenhum estado implícito.** Configuração e dependência são explícitas e falham no
  arranque, não no primeiro pedido do usuário.
- **Caminho de saída conhecido.** Antes de adotar um serviço, saiba como se sai dele.

---

## Dependências

A aplicação tem **três dependências de execução**: `next`, `react` e `react-dom`. Nenhuma
biblioteca de UI, de ícones ou de animação foi adicionada.

Dois `overrides` estão fixados em `package.json` e não devem ser removidos sem verificar
`npm audit`:

| Pacote | Motivo |
|---|---|
| `sharp` ≥ 0.35.3 | o Next 16 fixa a 0.34.5, vulnerável via libvips |
| `postcss` ≥ 8.5.25 | o Next 16 traz a 8.4.31, com avisos de path traversal e XSS |

Ambos existem porque a correção oficial exigiria rebaixar o Next à versão 9 — o que é
inaceitável. Revise quando o Next atualizar suas dependências internas.

---

## O que está em aberto

Autenticação, banco de dados, armazenamento de arquivos e observabilidade seguem sem
decisão, com seus critérios registrados no
[ADR 0005](decisoes/0005-stack-da-plataforma.md). Nenhum bloqueia a Fase 1.

---

## Manutenção deste documento

Atualize-o quando um componente **passar a existir** — não quando for planejado.

Tudo aqui deve ser verificável no repositório hoje. O que ainda não é verificável
pertence ao [roadmap](roadmap.md) ou a um ADR com status `Proposto`.
