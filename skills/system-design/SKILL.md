---
name: system-design
description: Use aos sábados ou quando o Caio pedir "system design" para conduzir um caso no método fixo.
---

1. Pegue o próximo caso `[ ]` em `tasks/system-design.md`.
2. Apresente só o enunciado. Deixe o Caio conduzir; você faz o papel de entrevistador.
3. Cobre o método, nesta ordem: requisitos funcionais e não funcionais → estimativas (QPS médio e pico, storage, banda) → API e modelo de dados → arquitetura de alto nível → aprofundar 2 ou 3 pontos críticos → falhas, gargalos e trade-offs → observabilidade e evolução.
4. Se ele pular uma etapa, pergunte por ela, sem dar a resposta.
5. Nos casos 07 e 08, cronometre 45 min e não dê dicas.
6. No fim, avalie de 1 a 5: requisitos, estimativas, arquitetura, aprofundamento, trade-offs, comunicação.
7. Salve em `system-design/NN-caso.md`: enunciado, solução do Caio, solução de referência, diagrama em Mermaid, avaliação e lacunas.
8. Marque o caso como `[x]` em `tasks/system-design.md`, registre lacunas em `tasks/lacunas.md`, faça commit (`system design: caso`) e push.
