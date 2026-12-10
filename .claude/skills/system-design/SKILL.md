---
name: system-design
description: Use aos sábados ou quando o Caio pedir "system design" para conduzir um caso no método fixo.
---

1. Leia `specs/019-system-design/spec.md`, `plan.md` e `tasks.md`. Pegue o próximo caso com tarefas `[ ]`.
2. Apresente só o enunciado. Deixe o Caio conduzir; você faz o papel de entrevistador.
3. Cobre o método, nesta ordem: requisitos funcionais e não funcionais → estimativas (QPS médio e pico, storage, banda) → API e modelo de dados → arquitetura de alto nível → aprofundar 2 ou 3 pontos críticos → falhas, gargalos e trade-offs → observabilidade e evolução.
4. Se ele pular uma etapa, pergunte por ela, sem dar a resposta. Uma pergunta por vez.
5. Do caso 07 ao 12, cronometre 45 min e não dê dicas. No caso 12 (RAG), cobre ingestão (chunking, embeddings), índice vetorial, busca híbrida e reranking, permissão por usuário, reindexação, avaliação da resposta e custo por pergunta.
6. No fim, avalie de 1 a 5: requisitos, estimativas, arquitetura, aprofundamento, trade-offs, comunicação.
7. Salve em `specs/019-system-design/casos/NN-caso.md`: enunciado, solução do Caio, solução de referência, diagrama em Mermaid, avaliação e lacunas.
8. Marque as tarefas do caso como `[x]` com a data em `specs/019-system-design/tasks.md`, registre lacunas em `.specify/memory/lacunas.md`, sincronize o caso com o Notion (`python tools/notion/exportar.py specs/019-system-design/casos/NN-caso.md`, criar ou atualizar a linha pelo `Caminho`) e abra o PR numa branch `feature/<nome>` (commit `system design: caso`).
