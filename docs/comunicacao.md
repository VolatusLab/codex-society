# Comunicação

Canais oficiais da Codex Society e como a Sociedade se apresenta fora deste repositório.

O texto de qualquer canal é **derivado** de [`manifesto.md`](manifesto.md). Quando
divergirem, o manifesto é a fonte canônica — a mesma relação que
[`app/conteudo.ts`](../app/conteudo.ts) mantém com ele.

---

## Canais oficiais

| Canal | Função | Quem alcança |
|---|---|---|
| Site institucional | Apresenta a Sociedade a quem chega de fora | Qualquer visitante |
| Repositório no GitHub | Código e documentação, públicos sob licença MIT | Qualquer visitante |
| E-mail | Única via de solicitação de convite | Qualquer visitante |
| Grupo no WhatsApp | Conversa entre Membros | Fechado |

O endereço de e-mail vive em [`app/conteudo.ts`](../app/conteudo.ts) e é usado apenas como
`mailto:` — o site não tem formulário nem armazena o contato.

Não há outro canal oficial. Perfil em rede social, servidor de chat ou lista de e-mail que
não estejam nesta tabela não representam a Sociedade.

---

## O grupo não é a Sociedade

O grupo é um canal. Quem pertence à Sociedade é **Membro**, e o conjunto de Membros ativos
é o **Grupo Seleto** — ambos definidos no [glossário](glossario.md).

A distinção tem consequência prática: estar no grupo não concede acesso de escrita a
repositórios nem acesso a ferramentas internas, e sair do grupo não revoga a condição
de Membro. Contribuir no repositório público também não concede a condição de
Membro.

---

## Admissão

O convite é enviado diretamente por um Membro à pessoa convidada.

Não existe link de adesão público, formulário nem lista de espera. A restrição vale para
qualquer canal, presente ou futuro, e está registrada em
[`arquitetura.md`](arquitetura.md).

Quem recebeu convite e ainda não teve o acesso efetivado é **Convidado**, não Membro
([glossário](glossario.md)).

---

## Descrição vigente do grupo

Texto para aplicar literalmente na descrição do grupo no WhatsApp.

O bloco abaixo é a única parte deste repositório que ignora o limite de 100 colunas: no
WhatsApp toda quebra de linha é literal, e quebrar aqui produziria frases partidas lá.
Copie cada parágrafo inteiro.

```text
◼️ *Codex Society*

_Ex Codice, Aedificamus_ — do códice nasce aquilo que construímos.

Comunidade de engenharia que preserva conhecimento técnico e o transforma em software, automação, inteligência artificial e infraestrutura.

*Áreas*: IA e Agentes • Engenharia de Software • Arquitetura de Sistemas • Automação • Código Aberto • OSINT • Segurança Pública • Gestão de Conhecimento • Documentação Técnica

Não colecionamos prompts. Construímos ferramentas. O código é nosso idioma; a execução, nosso critério.

⚙️ *Permanência*: a Sociedade se mede em artefatos. Preserve o que importa, construa o que é útil, compartilhe o que eleva a comunidade.

🔒 *Acesso*: por convite. Não há inscrição aberta.
```

Cada trecho tem origem rastreável:

| Trecho | Origem |
|---|---|
| Lema e tradução | [`manifesto.md`](manifesto.md) |
| Definição da Sociedade | [`manifesto.md`](manifesto.md), abertura |
| Lista de áreas | [`manifesto.md`](manifesto.md), *Áreas de interesse* |
| Linha de permanência | *Síntese* do manifesto + **Artefato** no [glossário](glossario.md) |
| Linha de acesso | Restrição *Acesso por convite* em [`arquitetura.md`](arquitetura.md) |

As duas frases sobre prompts e critério não vêm de outro documento: nasceram aqui e este é
o lar canônico delas.

---

## Como escrever para um canal externo

**Derive do manifesto.** Nenhum canal define o que a Sociedade é. Se um texto de canal
precisa afirmar algo que o manifesto não afirma, o manifesto muda primeiro.

**Use o vocabulário do glossário.** Um termo novo em canal externo vira jargão que
ninguém consegue aplicar. Se o conceito é real, ele ganha verbete antes de ganhar
audiência.

**Português, inclusive nos rótulos.** Vale a mesma regra do repositório
([ADR 0001](decisoes/0001-idioma-pt-br.md)).

**Sem prova social.** Nenhum contador de Membros, logo de empresa ou depoimento — a mesma
proibição que vale para a página.

**Sem promessa de coisa inexistente.** Descreva o que a Sociedade faz hoje. Intenção
pertence ao [roadmap](roadmap.md).

**O começo carrega o peso.** O WhatsApp corta a descrição depois das primeiras linhas e
esconde o resto atrás de "ler mais". Lema e definição vêm antes de qualquer detalhe.

---

## O que não vai neste documento

- **O link de convite do grupo.** Ele é rotacionável, e publicá-lo converte convite em
  adesão aberta — exatamente o que a restrição de acesso proíbe.
- **Credenciais de administração de qualquer canal.** Nenhum segredo em commit
  ([`SECURITY.md`](../SECURITY.md)).
- **Nome ou telefone de Membro.** O repositório não registra dado pessoal.
