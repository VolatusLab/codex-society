# Arquitetura

Este documento descreve o **estado atual** do sistema e as restrições que qualquer
arquitetura futura terá de respeitar.

Ele não descreve o que pretendemos construir — isso é o [roadmap](roadmap.md) — nem
escolhe tecnologia, o que está em aberto no
[ADR 0005](decisoes/0005-stack-da-plataforma.md).

---

## Estado atual

**Não há código de aplicação.** O repositório contém documentação e identidade visual.

Consequentemente, não existem hoje: dependências, processo de build, ambiente de
execução, banco de dados, autenticação ou dado de membro armazenado.

```text
codex-society/
├── docs/            # documentação (ver docs/README.md)
├── public/          # emblema oficial
├── .github/         # templates e verificação de links
└── .claude/         # configuração de agentes de IA
```

A única automação existente é a verificação de links da documentação
(`.github/workflows/docs.yml`).

Isso é uma escolha, não um atraso: a documentação e as decisões vêm antes do código, para
que o código nasça dentro de restrições conhecidas.

---

## Restrições permanentes

Estas restrições decorrem do que a Sociedade é e valem para qualquer implementação
futura. Elas não dependem da tecnologia escolhida.

### Fronteira entre público e fechado

A landing page é pública. Tudo o mais é fechado.

Essa fronteira precisa ser **explícita na arquitetura** — uma separação clara entre o que
é servido a qualquer visitante e o que exige autenticação. Não pode ser resultado
emergente de regras de rota espalhadas.

### Acesso por convite

Não há auto-cadastro aberto. Um **Membro** existe porque foi admitido
([glossário](glossario.md)).

Todo modelo de autenticação considerado precisa suportar admissão controlada e
**revogação** — o acesso é revogável por definição ([`LICENSE`](../LICENSE), cláusula 3).

### Dados pessoais e LGPD

Qualquer cadastro de membros implica tratamento de dado pessoal. Antes de existir o
primeiro registro real, precisam estar definidos:

- a base legal do tratamento;
- o conjunto **mínimo** de dados coletados;
- o prazo de retenção;
- a via de exclusão a pedido do titular;
- onde os dados residem fisicamente.

Coletar "por precaução" um dado que ainda não tem uso é o oposto de minimização.

### Um mantenedor

Enquanto a Sociedade tiver um único mantenedor ativo, custo operacional e superfície de
manutenção pesam mais do que flexibilidade.

Na prática: serviço gerenciado tende a vencer infraestrutura própria; o cenário de
projeto ocioso entra no cálculo de custo; e qualquer componente adicionado precisa ter um
responsável identificável.

### Documentação versionada junto

A documentação vive no repositório e muda no mesmo commit que a implementação
([ADR 0004](decisoes/0004-arquitetura-da-documentacao.md)).

Nenhuma stack que exija mover a documentação para fora do controle de versão é aceitável.

### Licença proprietária

Dependências precisam ter licença compatível com a distribuição fechada
([ADR 0002](decisoes/0002-licenca-proprietaria.md)). Copyleft forte exige avaliação antes
da adoção, não depois.

---

## Princípios arquiteturais

Derivados de [`engenharia/principios.md`](engenharia/principios.md), aplicados a
arquitetura:

- **Comece pequeno e explícito.** A primeira versão de um componente deve caber na cabeça
  de uma pessoa.
- **Adie o que pode ser adiado.** Componente adicionado antes do requisito é restrição
  arbitrária quando o requisito chega.
- **Toda fronteira precisa de dono.** Se dois componentes se falam, está documentado o
  que trafega e quem valida.
- **Nenhum estado implícito.** Configuração e dependência são explícitas e verificáveis
  na inicialização — falhe alto no arranque, não no primeiro pedido do usuário.
- **Caminho de saída conhecido.** Antes de adotar um serviço, saiba como se sai dele.

---

## O que está em aberto

Framework, hospedagem, autenticação, banco de dados, armazenamento de arquivos e
observabilidade — todos listados, com seus critérios de decisão, no
[ADR 0005](decisoes/0005-stack-da-plataforma.md).

Esse ADR deve ser fechado antes da primeira linha de código de aplicação.

---

## Manutenção deste documento

Atualize-o quando um componente **passar a existir** — não quando for planejado.

O teste é simples: tudo aqui deve ser verificável no repositório hoje. O que ainda não é
verificável pertence ao [roadmap](roadmap.md) ou a um ADR com status `Proposto`.
