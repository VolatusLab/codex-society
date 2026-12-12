# Política de Segurança

## Como reportar uma vulnerabilidade

**Não abra issue nem Pull Request para relatar vulnerabilidade.** O repositório é
público: issues e Pull Requests são visíveis a qualquer pessoa e expõem o problema
antes que exista correção.

Reporte por um destes canais privados, nesta ordem de preferência:

1. **GitHub** — aba *Security* → *Report a vulnerability* (divulgação privada);
2. **E-mail** — leandroporka@gmail.com, com `[SEGURANÇA]` no assunto.

### O que incluir

- o componente afetado e a versão ou commit;
- os passos para reproduzir;
- o impacto que você consegue demonstrar;
- se aplicável, uma sugestão de correção.

Descreva o impacto **observado**, não o hipotético. E não inclua dado pessoal real nem
credencial no relato — descreva o formato, não o valor.

### O que esperar

Confirmação de recebimento em até 72 horas, seguida de uma avaliação com prazo estimado
de correção. Você é informado quando a correção for publicada.

Enquanto não houver correção, mantenha o relato em sigilo.

---

## Escopo

O repositório contém a **landing page institucional** — aplicação Next.js estática, sem
autenticação, banco de dados ou dado de Membro — e a documentação da Sociedade
([`docs/arquitetura.md`](docs/arquitetura.md)). A versão suportada é a branch `main`
atual; correções são aplicadas nela, sem manutenção de versões anteriores.

São relatos válidos neste momento:

- segredo, credencial ou token exposto no repositório ou no histórico do Git;
- dado pessoal real presente em documentação, exemplo ou ativo;
- permissão excessiva na configuração do repositório ou em `.claude/settings.json`;
- vulnerabilidade na landing page ou em suas dependências;
- dependência de conteúdo externo que possa ser usada para injetar código.

Conforme as fases do [roadmap](docs/roadmap.md) forem entregues, o escopo se estende à
aplicação, à autenticação e ao tratamento de dados de Membros.

---

## Regras permanentes

Valem para todo Membro, contribuidor externo e agente que opere neste repositório.

### Segredos

- Nunca faça commit de credencial, chave, token ou arquivo `.env`.
- Nunca cole segredo em prompt de agente de IA
  ([`docs/engenharia/ia.md`](docs/engenharia/ia.md)).
- Segredo que chegou ao repositório deve ser tratado como **comprometido**: rotacione a
  credencial primeiro, remova do histórico depois. Remover sem rotacionar não resolve — o
  valor já foi distribuído a cada clone.

### Dados pessoais

- Nunca use dado pessoal real em documentação, exemplo, teste ou fixture.
- Use marcadores óbvios: `Maria Exemplo`, `000.000.000-00`, `membro@exemplo.org`.
- Dado de Membro só passa a existir quando as exigências de LGPD da Fase 2 do
  [roadmap](docs/roadmap.md) estiverem satisfeitas.

### Acesso

- O conteúdo do repositório é público, sob licença MIT
  ([ADR 0007](docs/decisoes/0007-abertura-publica-licenca-mit.md)). Trate tudo o que
  entra aqui como público desde o commit — em qualquer branch.
- O acesso de **escrita** é pessoal, intransferível e revogável. Não compartilhe
  credenciais nem conceda escrita fora do processo de admissão.
- Ao remover um Membro, revogue o acesso de escrita e rotacione todo segredo ao qual
  ele teve alcance.

### Dependências e conteúdo externo

- Avalie histórico de segurança antes de adotar uma dependência
  ([`docs/engenharia/principios.md`](docs/engenharia/principios.md)).
- Conteúdo servido por terceiro pode mudar sem aviso. O `README.md` e a página usam
  apenas ativos locais do repositório, como
  [`public/codex-society.png`](public/codex-society.png) — não introduza imagem,
  script ou fonte servidos por terceiro sem avaliação registrada.

---

## Divulgação

Vulnerabilidades são corrigidas antes de serem divulgadas. A divulgação é coordenada
com quem reportou: após a correção publicada, o relato pode ser tornado público, com
crédito a quem o fez, se essa pessoa concordar.
