# Glossário

Vocabulário oficial da Codex Society.

Existe para que um mesmo termo signifique a mesma coisa na documentação, no código, na
interface do futuro site e nas conversas do grupo. Quando um termo daqui virar tipo,
tabela ou rota, ele deve usar exatamente este nome.

Termos em ordem alfabética.

---

### ADR

*Architecture Decision Record.* Registro de uma decisão estrutural, com o contexto que a
motivou e as consequências que ela impõe.

Preserva o **porquê**, que é a primeira informação a se perder. Ver
[`decisoes/`](decisoes/README.md).

---

### Artefato

Qualquer resultado concreto produzido a partir do conhecimento: software, documento,
automação, modelo, script ou infraestrutura.

É a unidade de saída da Sociedade. Uma ideia discutida e não materializada em artefato
não produziu valor — é a tradução prática do pilar **Construir**.

---

### Codex

O corpo de conhecimento preservado da Sociedade — o conjunto de tudo que foi registrado
de forma duradoura.

Não é um arquivo nem um sistema específico. Hoje o Codex é este repositório; no futuro
pode incluir outros acervos.

Distinto de **Codex Society**, que é a comunidade.

---

### Convidado

Pessoa que recebeu convite para ingressar na Sociedade e ainda não teve o acesso
efetivado.

Não é Membro e não possui acesso de escrita a repositórios nem acesso a ferramentas
internas.

---

### Ferramenta

Artefato de software construído pela Sociedade para uso dos seus Membros.

Difere de um projeto qualquer por dois critérios: destina-se ao uso interno do grupo e é
mantido pela Sociedade, não por um indivíduo.

---

### Fundador

Membro responsável pela criação da Sociedade, pela concessão de acesso e pela guarda da
identidade e da licença.

Enquanto houver um único Fundador, é ele quem executa as decisões descritas em
[`CONTRIBUTING.md`](../CONTRIBUTING.md) que exigem autoridade sobre o repositório.

---

### Grupo Seleto

Conjunto de Membros ativos. O acesso é fechado e concedido por convite.

O termo descreve o critério de entrada — seleção — e não hierarquia interna.

---

### Lema

*Ex Codice, Aedificamus* — "do códice nasce aquilo que construímos".

Ver [`manifesto.md`](manifesto.md).

---

### Membro

Pessoa admitida na Codex Society, com acesso concedido pelo Fundador.

O acesso de Membro e o acesso de escrita ao repositório são pessoais, intransferíveis
e revogáveis. O conteúdo do repositório, por sua vez, é público sob licença MIT
([ADR 0007](decisoes/0007-abertura-publica-licenca-mit.md)).

Quando o site tiver cadastro, **Membro** é a entidade que representa essa pessoa no
sistema — e deve usar este nome, não "usuário", "user" ou "conta".

---

### Pilares

Os três compromissos da Sociedade: **Preservar**, **Construir** e **Compartilhar**.

Definidos em [`manifesto.md`](manifesto.md).

---

### Sociedade

A Codex Society como instituição — o grupo de pessoas, seus princípios e seu Codex.

Usado com inicial maiúscula quando se refere à Codex Society especificamente.

---

## Como adicionar um termo

Adicione quando o termo for **específico da Sociedade** ou quando uma palavra comum
receber aqui um significado restrito (o caso de *Membro* e *Ferramenta*).

Não adicione termos técnicos de uso geral — `commit`, `branch`, `deploy` e afins não
pertencem a este glossário.

Mantenha a ordem alfabética, defina em uma frase antes de qualquer elaboração e linke o
documento canônico quando ele existir.
