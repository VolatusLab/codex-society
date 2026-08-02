# 0006 — Next.js e Vercel para a Fase 1

- **Status:** Aceito
- **Data:** 2026-08-02

## Contexto

A Fase 1 do [roadmap](../roadmap.md) exige uma landing page pública: página única,
institucional, responsiva e acessível, **sem cadastro e sem dado pessoal armazenado**.

O [ADR 0005](0005-stack-da-plataforma.md) deixou seis perguntas de stack em aberto e
determinou que fossem fechadas quando houvesse requisito real. A Fase 1 fornece requisito
para as duas primeiras — framework e hospedagem — e para nenhuma das outras.

Restrições que valiam na decisão:

- **um único mantenedor**, com custo operacional e superfície de manutenção pesando mais
  que flexibilidade;
- a Fase 2 vai exigir área autenticada, o que demanda framework de aplicação — não apenas
  gerador de site estático;
- a Fase 1 **não pode criar acoplamento** que force as decisões de autenticação e banco
  da Fase 2;
- os demais projetos do mesmo workspace usam Next.js na Vercel.

## Decisão

**Framework:** Next.js 16 com App Router, React 19 e TypeScript em modo `strict`.
Estilização com Tailwind CSS v4. Sem biblioteca de componentes.

**Hospedagem:** Vercel.

**Fontes:** carregadas por `next/font`, auto-hospedadas no build. Nenhuma requisição a
serviço de terceiro em tempo de execução.

**Domínio:** ainda não existe. A página é publicada em URL da Vercel até que um domínio
seja adquirido.

Isso fecha as perguntas **1 e 2** do [ADR 0005](0005-stack-da-plataforma.md). As
perguntas 3 a 6 — autenticação, banco de dados, armazenamento de arquivos e
observabilidade — **permanecem abertas** e só ganham requisito na Fase 2.

## Consequências

- A Fase 1 entrega uma página inteiramente estática. Nenhuma capacidade de servidor é
  usada, e nenhuma é impedida na Fase 2.
- Familiaridade é o ganho principal: com um mantenedor, a stack já conhecida reduz o
  custo de manutenção mais do que qualquer vantagem técnica marginal.
- Next.js é mais maquinário do que uma página estática exige. É o custo aceito para não
  trocar de framework na Fase 2 — migração custa mais do que o excedente de hoje.
- `next/image` serve o emblema como AVIF/WebP redimensionado. Os 2,1 MB do PNG original
  não chegam ao navegador.
- **A Fase 1 não fecha.** Seu critério de saída exige o domínio definitivo. Enquanto ele
  não existir, a fase fica entregue-parcial — registrado no [roadmap](../roadmap.md).
- A Vercel passa a ser dependência operacional. O caminho de saída é conhecido: uma
  aplicação Next.js sem recurso proprietário de plataforma roda em qualquer host com
  Node.js. Manter essa propriedade é requisito, não coincidência.
- Nenhum analytics ou rastreamento de visitante é adicionado. Traria dado pessoal para
  uma fase definida por não ter nenhum.

## Alternativas consideradas

**Astro.** Tecnicamente o melhor ajuste para a Fase 1: uma página institucional estática
envia muito menos JavaScript ao navegador. Descartada porque a Fase 2 exige área
autenticada, e adotar Astro significaria ou uma segunda stack para manter, ou uma
migração poucos meses depois. Com um mantenedor, duas stacks é o custo mais caro dos três.

**HTML e CSS estáticos, sem build.** A opção mais coerente com "a melhor dependência é a
que não é necessária" ([princípios](../engenharia/principios.md)). Descartada pelo mesmo
motivo: reescrita completa na Fase 2. A economia de hoje é menor que o retrabalho.

**Adiar a decisão.** Descartada porque a Fase 1 não avança sem ela — e, ao contrário das
perguntas 3 a 6, esta já tem requisito concreto. Adiar decisão com requisito na mão é
apenas atraso.
