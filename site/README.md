# Site do plano

Versão navegável do plano de estudo, gerada a partir dos markdowns do repositório (constituição, `specs/*/spec.md`, `plan.md`, `tasks.md`, notas, quizzes, casos e registros).

## Atualizar

Na raiz do repositório:

```
node site/build.mjs
```

Isso regera `site/data.js`. Rode depois de cada sessão (a skill `encerrar-sessao` já faz isso) e commite junto.

## Ver localmente

Abra `site/index.html` no navegador. Não precisa de servidor.

## Publicar

O workflow `.github/workflows/pages.yml` roda `node site/build.mjs` e publica a pasta `site/` no GitHub Pages a cada push na master. Não precisa de Node local: o `data.js` é regerado na nuvem. Ativação única: Settings → Pages → Source: GitHub Actions. Endereço: https://caiolucass.github.io/senior-backend-study/

## Como o site lê o progresso

- Uma sessão conta como feita quando todas as tarefas dela estão `[x]` no `tasks.md`.
- O que você marca no site (tarefas, critérios, sinais nas perguntas) fica salvo só no seu navegador. O estado oficial continua sendo o dos arquivos.
- As datas partem de `INICIO` em `site/build.mjs` (segunda-feira da semana 0). Se o plano atrasar, ajuste e regere.
