---
name: encerrar-sessao
description: Use quando o Caio disser "encerrar sessão" para registrar a sessão, gerar o quiz e publicar no GitHub.
---

1. Crie `specs/NNN-tema/notas/sessao-YY.md` com as seções: Resumo, Conceitos-chave, Armadilhas comuns, Perguntas de entrevista (com resposta modelo curta), Dúvidas e lacunas do Caio.
2. Crie `specs/NNN-tema/quizzes/sessao-YY.md` com até 10 perguntas (mistas: conceito, cenário de falha, trade-off; pelo menos 2 sobre erros recorrentes do Notion) e, no fim, um gabarito comentado com o que o Caio respondeu.
3. Aplique o quiz ao Caio **uma pergunta por vez** (pergunte, espere, corrija com 1, ½ ou 0, só então a próxima). Se ele pedir para refazer, registre a 1ª tentativa e o refazimento separados. Corrija e registre os erros em `.specify/memory/lacunas.md`, com a spec e a sessão de origem.
4. Em `specs/NNN-tema/tasks.md`, marque as tarefas da sessão como `[x]` com a data. Se for a última sessão, marque os critérios de domínio atingidos no `spec.md` e mude o status em `specs/README.md` para "concluída".
5. Atualize o "Índice das sessões" no `README.md` com links para as notas e o quiz.
6. Regere `pdf/estudo-acumulado.pdf` concatenando todas as `specs/*/notas/sessao-*.md`, em ordem de spec e de sessão (ex.: `pandoc` ou outro conversor disponível). Se não houver conversor, avise e siga sem o PDF.
7. Regere o site: `node site/build.mjs` (atualiza `site/data.js` com as notas, o quiz e o progresso). Se não houver Node, avise e siga.
8. **Animação:** ajuste a animação do tema do dia em `site/animacoes/index.html` com o que a sessão mostrou (passos que ele errou viram destaque; preencha `slip` com os erros do quiz). Se o tema ainda não tiver animação, crie seguindo `.claude/skills/gerar-animacoes/SKILL.md`. Rode `python tools/roadmap/gerar.py`.
9. **Notion (base de consulta):** rode `python tools/notion/exportar.py <arquivos novos ou alterados>` (notas, quiz, `lacunas.md`; ex.: os de `git status --porcelain`). Para cada entrada do JSON, procure na base "Notas de estudo" (página "Base de estudo — senior-backend-study" no Notion do Caio) a linha com o mesmo `Caminho`: se existir, troque o conteúdo e as propriedades; se não, crie a linha com `properties` e `content`. O repo é a fonte da verdade; nunca edite no Notion o que não veio do repo. Sem conector do Notion, avise e siga.
10. Commit numa branch `feature/<nome>` e PR para a `master`: `git checkout -b feature/sessao-YY-tema && git add . && git commit -m "semana XX - sessão YY: tema" && git push -u origin HEAD && gh pr create --base master`. O Caio faz o merge. Sem force-push.
11. Responda com um resumo de 3 linhas: o que foi estudado, a nota do quiz e a próxima sessão.
