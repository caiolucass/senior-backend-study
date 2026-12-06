# AGENTS.md

Instruções para qualquer agente de IA (Claude Code, Codex, Cursor, Copilot) que trabalhe neste repositório.

## Propósito

Repositório de estudos do Caio, engenheiro backend pleno (Java, Spring, AWS, Redis, Kubernetes), na preparação para nível sênior. Não há código de aplicação: o conteúdo é Markdown, quizzes e um PDF acumulado.

## Fontes da verdade

- `README.md`: objetivo, cronograma de 18 semanas + semana 0, rotina e índice das sessões.
- `TASKS.md`: progresso. Sempre leia antes de começar e atualize ao terminar.
- `CLAUDE.md`: regras de condução das sessões (valem para qualquer agente).
- `.claude/skills/*/SKILL.md`: procedimentos passo a passo. Agentes que não carregam skills automaticamente devem ler o arquivo correspondente quando o comando aparecer:

| Comando do Caio | Procedimento |
|---|---|
| "começar sessão" | `.claude/skills/iniciar-sessao/SKILL.md` |
| "encerrar sessão" | `.claude/skills/encerrar-sessao/SKILL.md` |
| "system design" | `.claude/skills/system-design/SKILL.md` |
| "simulação" | `.claude/skills/simulacao-entrevista/SKILL.md` |

## Regras

- Escreva em português.
- Siga as convenções de nomes: `semana-XX-tema/sessao-YY.md`, `quizzes/semana-XX-sessao-YY.md`, `system-design/NN-caso.md`.
- Não crie laboratórios ou projetos de código sem pedido explícito.
- Não apague notas antigas; corrija acrescentando.
- Um commit por sessão na `master`, mensagem `semana XX - sessão YY: tema`. Nunca force-push, nunca commitar segredos.
