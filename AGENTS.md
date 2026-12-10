# AGENTS.md

Instruções para qualquer agente de IA (Claude Code, Codex, Cursor, Copilot) que trabalhe neste repositório.

## Propósito

Repositório de estudos do Caio, engenheiro backend pleno (Java, Spring, AWS, Redis, Kubernetes), na preparação para nível sênior. Não há código de aplicação: o conteúdo é Markdown, quizzes, um PDF acumulado, o site com animações e vídeos e scripts de apoio em `tools/`.

## Spec-Driven Development

O repositório segue o padrão do GitHub spec-kit. Cada semana de estudo é uma spec, e o fluxo é sempre:

**constituição → spec → plan → tasks → sessão**

Nenhuma sessão começa sem `spec.md` e `plan.md` da semana, e a spec precisa estar aprovada.

## Fontes da verdade

Antes de uma sessão, leia nesta ordem:

1. `.specify/memory/constitution.md`: objetivo, critérios de sucesso, princípios, rotina, convenções e regras de commit. É a fonte maior; em conflito, ela vence.
2. `specs/README.md`: roadmap com o status de cada spec.
3. `specs/NNN-tema/spec.md`: o quê. Objetivo da semana, escopo e critérios de domínio.
4. `specs/NNN-tema/plan.md`: como. Abordagem, tema de cada dia, materiais e riscos.
5. `specs/NNN-tema/tasks.md`: passos. Tarefas `T001…` de cada sessão, com status.
6. `.specify/memory/lacunas.md`: pontos fracos abertos.

O Notion (base "Notas de estudo") é uma cópia de leitura destes arquivos, para busca semântica. Nunca edite lá o que não veio do repo. A sincronização é feita por `tools/notion/exportar.py` (ver `tools/notion/README.md`).

Templates para novas specs: `.specify/templates/`.

## Comandos e skills

Os procedimentos ficam em `.claude/skills/<nome>/SKILL.md`. Agentes que não carregam skills automaticamente devem ler o arquivo correspondente quando o comando aparecer:

| Comando do Caio | Procedimento |
|---|---|
| "preparar semana" | `.claude/skills/preparar-semana/SKILL.md` |
| "começar sessão" | `.claude/skills/iniciar-sessao/SKILL.md` |
| "encerrar sessão" | `.claude/skills/encerrar-sessao/SKILL.md` |
| "system design" | `.claude/skills/system-design/SKILL.md` |
| "simulação" | `.claude/skills/simulacao-entrevista/SKILL.md` |
| "animação" ou "vídeo" | `.claude/skills/gerar-animacoes/SKILL.md` |

## Regras

- Escreva em português.
- Siga as convenções da constituição: notas em `specs/NNN-tema/notas/sessao-YY.md`, quizzes em `specs/NNN-tema/quizzes/sessao-YY.md`, casos em `specs/019-system-design/casos/`, simulações em `specs/020-simulacoes-entrevista/registros/`.
- Mudança de escopo volta para a spec primeiro, depois para o plan e as tasks.
- Não crie laboratórios ou projetos de código sem pedido explícito.
- Faça uma pergunta por vez nas sessões, no quiz e nas simulações.
- Ao encerrar uma sessão, sincronize as notas novas com o Notion; ao começar, busque lá os erros recorrentes do tema.
- Não apague notas antigas; corrija acrescentando.
- Uma branch `feature/<nome>` por entrega e PR para a `master` (o Caio faz o merge). Mensagem `semana XX - sessão YY: tema` (ou `spec NNN: tema`, `system design: caso`, `simulação: formato`). Nunca force-push, nunca commitar segredos.
