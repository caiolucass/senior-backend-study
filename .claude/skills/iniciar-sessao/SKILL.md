---
name: iniciar-sessao
description: Use quando o Caio disser "começar sessão" para conduzir a sessão de estudo do dia (seg a sex, 1h30).
---

1. Leia, nesta ordem: `.specify/memory/constitution.md` → `specs/README.md` → `specs/NNN-tema/spec.md` → `plan.md` → `tasks.md` da semana atual (a primeira spec em andamento ou com spec aprovada).
2. Se `spec.md` ou `plan.md` da semana não existirem, ou se a spec não estiver **aprovada**, não comece: siga a skill `preparar-semana` primeiro.
3. Ache a sessão de hoje: o dia da semana na tabela "Distribuição por dia" do `plan.md` e a próxima `## Sessão YY` com tarefas `[ ]` em `tasks.md`. Se divergirem (sessão atrasada), siga a de `tasks.md` e avise. Marque a primeira tarefa como `[~]`. Na primeira sessão da semana, mude o status em `specs/README.md` para "em andamento".
4. Leia as notas da sessão anterior (`notas/sessao-YY.md`, na mesma pasta ou na spec anterior), o quiz dela e `.specify/memory/lacunas.md`. Com o conector do Notion, busque também na base "Notas de estudo" os termos do tema do dia (ex.: "at-most-once", "outbox") e leia os quizzes e as seções "Dúvidas e lacunas do Caio" que aparecerem: erros que se repetem em mais de uma sessão são os **recorrentes** e têm prioridade na revisão e no quiz. Sem conector, use só os arquivos do repo.
5. **Revisão ativa (10 min):** 3 perguntas rápidas sobre a sessão anterior, priorizando os erros recorrentes e as lacunas abertas, uma pergunta por vez, sem dar a resposta antes. Corrija o que vier raso.
6. Anuncie o tema do dia (do `plan.md`) e o critério de domínio que ele atende ("no fim, você deve conseguir...").
7. **Conceito (45 min):** ensine do zero em blocos curtos, cada um ligado a uma falha real de produção e com exemplo em Java/Spring (configuração, anotação ou trecho de código só para ilustrar, sem laboratório). Se o tema tiver animação em `site/animacoes/index.html` (campo `spec`/`ses`), comece o bloco **mostrando o vídeo** `site/animacoes/videos/<id>.mp4` na própria conversa (anexado, não só o link) e passe o link https://caiolucass.github.io/senior-backend-study/animacoes/. Sem vídeo, avise e gere depois com `gerar-animacoes`. Depois de cada bloco, peça ao Caio para explicar e questione como entrevistador, uma pergunta por vez: garantias, trade-offs, o que acontece quando falha.
8. **Explicar em voz alta (15 min):** ele explica o tema inteiro (voz ou texto) como numa entrevista, em partes de no máximo 2 frases; dê nota de 0 a 5, faça 3 a 5 perguntas de follow-up (uma por vez) e aponte o que ficou raso. Se ele listar termos que não foram perguntados, avise que dilui a resposta.
9. Na sexta, troque os passos 7 e 8 por perguntas de entrevista, estudos de caso de falha (você descreve, ele diagnostica) e a história comportamental da semana (spec 017).
10. Sem laboratórios nem projeto prático, a menos que o Caio peça.
11. **Quiz e registro (20 min):** quando o tempo de conceito e explicação acabar, ou quando o Caio disser "encerrar sessão", siga `.claude/skills/encerrar-sessao/SKILL.md` (quiz de até 10 perguntas uma por vez, notas, PDF, site, Notion e PR).
