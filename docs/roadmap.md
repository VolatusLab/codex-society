# Roadmap

Direção pretendida da Codex Society, em fases.

**Este documento descreve intenção, não compromisso.** O que já existe está em
[`arquitetura.md`](arquitetura.md).

Não há datas. Uma fase termina quando seu critério de saída é satisfeito — não quando um
prazo vence.

---

## Fase 0 — Fundação *(concluída)*

Estabelecer identidade, princípios e documentação antes do código.

- [x] Repositório criado, privado
- [x] Identidade visual e heráldica documentadas
- [x] Manifesto e pilares registrados
- [x] Princípios de engenharia, convenções e padrão de documentação
- [x] Licença proprietária — substituída pela abertura pública sob MIT
      ([ADR 0007](decisoes/0007-abertura-publica-licenca-mit.md), 2026-12-12)
- [x] Registro de decisões (ADR) em funcionamento
- [x] Instruções operacionais para agentes de IA

**Critério de saída:** um novo membro entende o que a Sociedade é, como se trabalha aqui
e por que as decisões são o que são — lendo apenas o repositório.

---

## Fase 1 — Landing page *(entregue em parte)*

Presença pública da Sociedade. Conteúdo institucional, sem área autenticada.

**Escopo:**

- [x] página única, pública, com manifesto, identidade e forma de contato
- [x] responsiva e acessível (WCAG AA verificado em 360, 768 e 1440 px)
- [x] sem cadastro, sem banco de dados, sem dado pessoal armazenado
- [x] perguntas 1 e 2 do ADR 0005 fechadas pelo
      [ADR 0006](decisoes/0006-nextjs-e-vercel.md)
- [ ] **domínio próprio** — ainda não existe

**Restrição de projeto — cumprida:** a página é inteiramente estática e não usa nenhuma
capacidade de servidor, portanto não força as decisões de autenticação e banco da Fase 2.

**Critério de saída:** página no ar, **no domínio definitivo**, sem dependência de
serviço não decidido.

> **A fase não fecha.** A página está publicada e funcional, mas em URL da Vercel. O
> domínio é o único item pendente — enquanto ele não existir, o critério de saída não é
> satisfeito e a fase permanece aberta.
>
> Adquirir o domínio é uma decisão sua, com custo recorrente. Nada é comprado sem
> aprovação explícita.

---

## Fase 2 — Site com cadastro de membros

Área autenticada, restrita ao grupo.

**Escopo:**

- admissão por convite, com revogação de acesso;
- perfil de Membro ([glossário](glossario.md));
- fronteira explícita entre conteúdo público e restrito;
- conformidade com LGPD operante: base legal, dado mínimo, retenção e via de exclusão.

**Pré-requisito:** fechar as perguntas 3, 4 e 6 do
[ADR 0005](decisoes/0005-stack-da-plataforma.md) — autenticação, banco de dados,
observabilidade e backup. O framework já está decidido
([ADR 0006](decisoes/0006-nextjs-e-vercel.md)).

**Restrição:** nenhum dado pessoal real é armazenado antes de a via de exclusão existir e
funcionar. Coletar primeiro e regularizar depois não é aceitável.

**Critério de saída:** um convite emitido resulta em Membro com acesso; a revogação
funciona; um titular consegue solicitar e obter exclusão.

---

## Fase 3 — Ferramentas

Artefatos de software construídos pela Sociedade para uso dos seus Membros
([glossário](glossario.md)).

**Escopo:** ainda não definido. Uma ferramenta entra no escopo quando houver **um caso de
uso real de um Membro real** — não por parecer útil em abstrato.

**Pré-requisitos por ferramenta:**

- necessidade declarada por quem vai usar;
- ADR quando introduzir dependência estrutural nova;
- documentação no mesmo commit da implementação;
- responsável identificado pela manutenção.

**Restrição:** ferramenta sem dono é débito. Se ninguém se responsabiliza por mantê-la,
ela não é construída.

**Critério de saída:** não há. A fase é contínua.

---

## Fora do roadmap

Registrado para evitar rediscussão:

- **Abertura de ferramentas internas e de dado de Membro.** O repositório foi aberto ao
  público sob licença MIT por decisão registrada no
  [ADR 0007](decisoes/0007-abertura-publica-licenca-mit.md). Isso não se estende
  automaticamente a ferramentas internas, e dado de Membro nunca vive em repositório
  público.
- **Documentação bilíngue.** Reconsiderável apenas se houver público externo real
  ([ADR 0001](decisoes/0001-idioma-pt-br.md)).
- **Crescimento do grupo por adesão aberta.** A Sociedade é fechada por convite; isso é
  característica, não limitação temporária.

---

## Manutenção deste documento

Ao concluir uma fase, marque-a como concluída e mova o que ela produziu para
[`arquitetura.md`](arquitetura.md) — que descreve o que **existe**.

Ao mudar o escopo de uma fase, edite a fase. Ao mudar a **direção**, escreva um
[ADR](decisoes/README.md): mudança de rumo é decisão, e decisões se registram.
