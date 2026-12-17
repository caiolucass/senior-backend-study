---
name: preparar-semana
description: Use antes da primeira sessão de uma semana, ou quando o Caio disser "preparar semana".
---

1. Leia `.specify/memory/constitution.md`, `specs/README.md` e `.specify/memory/lacunas.md`.
2. Identifique a próxima spec em `specs/README.md` (a primeira que não está concluída). Se a pasta `specs/NNN-tema/` não existir, crie-a a partir dos templates em `.specify/templates/`.
3. **Spec:** revise `specs/NNN-tema/spec.md` com o Caio. Ajuste escopo e critérios de domínio a partir das lacunas abertas e do que ele já domina. Não avance enquanto a spec não fizer sentido para ele.
4. **Plan:** ajuste `plan.md` à spec revisada: abordagem, um tema por dia (sexta sempre com casos de falha e perguntas de entrevista), a seção "System design da semana" (um mini-caso de 15 min na última sessão, com os temas da semana), materiais e riscos.
5. **Tasks:** ajuste `tasks.md` ao plano: tarefas `T001…` para cada etapa de cada sessão (revisão, conteúdo, explicação, quiz, registro), a tarefa de system design da semana na última sessão (antes do registro) e a tabela de saídas.
6. **Animações:** siga `.claude/skills/gerar-animacoes/SKILL.md` e crie uma animação para cada tema de seg a qui do `plan.md` (sexta é revisão). Os vídeos podem ser gerados depois, no projeto do Claude, se a máquina não tiver as ferramentas.
7. Mude o status da spec para **aprovada** no topo do `spec.md` e para "spec aprovada" no `specs/README.md`.
8. Publicar (padrões em `GUARDRAILS.md`): `git switch -c feature/spec-NNN-tema`, `git add` dos arquivos da spec, `git commit -m "spec NNN: tema"`, `git push -u origin feature/spec-NNN-tema` e abra o PR para a `master`. O merge é do Caio. Sem force-push.
9. Responda com o objetivo da semana em uma frase, o tema de cada dia e o link das animações.
