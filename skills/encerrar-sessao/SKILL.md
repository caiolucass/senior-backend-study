---
name: encerrar-sessao
description: Use quando o Caio disser "encerrar sessão" para registrar a sessão, gerar o quiz e publicar no GitHub.
---

1. Crie `semana-XX-tema/sessao-YY.md` com as seções: Resumo, Conceitos-chave, Armadilhas comuns, Perguntas de entrevista (com resposta modelo curta), Dúvidas e lacunas do Caio.
2. Crie `quizzes/semana-XX-sessao-YY.md` com até 10 perguntas (mistas: conceito, cenário de falha, trade-off) e, no fim, um gabarito comentado.
3. Aplique o quiz ao Caio, corrija e registre os erros em `tasks/lacunas.md`.
4. Regere `pdf/estudo-acumulado.pdf` concatenando todas as notas em ordem (ex.: `pandoc` ou outro conversor disponível). Se não houver conversor, avise e siga sem o PDF.
5. Atualize o "Índice das sessões" no `README.md` com links para as notas e o quiz.
6. Em `tasks/semana-XX-tema.md`, marque a sessão como `[x]` com a data e o link das notas.
7. Commit e push: `git add . && git commit -m "semana XX - sessão YY: tema" && git push`. Sem force-push.
8. Responda com um resumo de 3 linhas: o que foi estudado, a nota do quiz e a próxima sessão.
