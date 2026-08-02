# Identidade Visual na Web

Como a heráldica da Codex Society se traduz em interface.

Este documento cobre a **aplicação**: cores, tipografia e uso do emblema em tela. O
**significado** de cada elemento está em [`heraldica.md`](heraldica.md), que é a fonte
canônica — se houver divergência, ele prevalece.

---

## Paleta

Todas as cores derivam do emblema. Nenhuma foi inventada para a web.

| Token | Valor | Contraste sobre o fundo | Uso |
|---|---|---|---|
| `--color-fundo` | `#0D0D0D` | — | fundo da página |
| `--color-fundo-elevado` | `#141414` | — | seções que precisam se destacar do fundo |
| `--color-bronze` | `#B08D57` | 6,29:1 | **superfícies**, bordas e botões — não texto corrido |
| `--color-bronze-claro` | `#D4B483` | 9,86:1 | destaques em itálico, títulos, links |
| `--color-texto` | `#EDEDED` | 16,60:1 | texto principal |
| `--color-texto-suave` | `#A3A3A3` | 7,70:1 | corpo secundário |
| `--color-texto-tenue` | `#858585` | 5,27:1 | rótulos e miudezas |

### Regra de contraste

**Todo par de cores usado em texto precisa atingir 4,5:1**, o mínimo do WCAG AA para
texto normal. Isso não é meta: é requisito de aceitação da página.

Dois valores foram corrigidos por reprovarem na medição:

- `--color-texto-tenue` era `#6B6B6B` (3,65:1). Passou para `#858585`.
- O parágrafo sobre a faixa bronze usava 75% de opacidade (4,37:1). Passou para 85%.

O bronze `#B08D57` **passa** para texto (6,29:1), mas é reservado a superfícies: sobre
ele o texto é escuro, o que rende contraste melhor e preserva a hierarquia.

Ao introduzir uma cor nova, meça antes de usar. A conta é a fórmula de luminância
relativa do WCAG.

---

## Tipografia

Espelha o contraste tipográfico do emblema — serifada para o conhecimento registrado,
sans para o método:

| Papel | Fonte | Origem na heráldica |
|---|---|---|
| Display e itálicos | Cormorant Garamond | a serifada de `CODEX` — permanência |
| Corpo | Inter | a sans espaçada de `SOCIETY` — organização e método |
| Rótulos e miudezas | JetBrains Mono | linguagem técnica; já usada no `README.md` |

Carregadas por `next/font`, **auto-hospedadas no build**. Nenhuma requisição a serviço de
terceiro em tempo de execução — a página não depende de um host externo estar no ar.

### O destaque em itálico

Palavras-chave em serifada itálica e bronze claro (classe `.destaque`) são o principal
recurso de ênfase da página.

**O itálico carrega a ênfase; a cor apenas reforça.** Quem não distingue a cor ainda
percebe o destaque pela forma da letra. Nenhuma informação pode depender só de cor.

---

## O emblema

Arquivo: [`public/codex-society.png`](../public/codex-society.png) — 1254×1254, PNG.

Três propriedades condicionam o uso:

1. **É um render com textura, não um vetor.** Não converta para SVG: o resultado perde o
   material de bronze, que é parte da identidade.
2. **Não tem canal alfa.** O fundo preto está embutido e é mais claro que o da página, o
   que deixaria uma borda quadrada visível. A classe `.mascara-circular` recorta a imagem
   no próprio selo — use-a sempre que o emblema aparecer sobre o fundo.
3. **Pesa 2,1 MB.** Sirva sempre por `next/image`, que entrega AVIF/WebP redimensionado.
   Medido: **17 KB em 640 px**, contra 2,1 MB do original. Nunca referencie o PNG
   diretamente em `<img>`.

O emblema não pode ser recolorido, distorcido, girado nem recomposto — ver
[`LICENSE`](../LICENSE), cláusula 4.

---

## Direção de composição

A página segue uma referência de layout deliberada: **fundo escuro, respiro vertical
generoso, serifada leve em tamanho grande e corpo pequeno e discreto**.

O que sustenta essa escolha, além da estética: o preto fosco da heráldica existe para
"privilegiar o conteúdo em vez da aparência". Espaço em branco e tipografia contida são a
tradução disso em tela.

### Honestidade na composição

O layout de referência reserva espaço para prova social — contadores de membros, logos de
parceiros, depoimentos. **A Codex Society não tem nada disso**, e esses blocos não foram
preenchidos com conteúdo inventado.

No lugar dos números, o mesmo tratamento visual (serifada grande, divisores verticais)
apresenta os três pilares. O ritmo da página é preservado sem afirmar o que não é
verdade.

Essa regra permanece: **nenhum elemento visual pode sugerir escala, adesão ou
endosso que a Sociedade não tenha.**
