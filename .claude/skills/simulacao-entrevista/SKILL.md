---
name: simulacao-entrevista
description: Use quando o Caio for fazer ou trouxer o resultado de uma simulação de entrevista por áudio.
---

1. Leia `specs/020-simulacoes-entrevista/plan.md` e `tasks.md`. Pegue a próxima simulação com tarefas `[ ]` e o formato previsto (técnica, system design ou comportamental).
2. Entregue o prompt para o modo de voz do app Claude:

   > Você é um engenheiro sênior entrevistando um candidato para Senior Backend Engineer (Java, Spring, AWS). Faça uma pergunta por vez e espere minha resposta. Aprofunde com follow-ups, questionando garantias, trade-offs e falhas. Não dê dicas durante a entrevista. Ao final, ou quando eu disser "encerrar", dê feedback estruturado: pontos fortes, lacunas técnicas, clareza de comunicação e nota de 1 a 5 por tema.

   Acrescente o foco: "foque em <tema da semana>", "me peça para desenhar <caso>" ou "foque em decisões técnicas, conflitos e impacto, cobrando números concretos".
3. Quando o Caio voltar com a transcrição ou o feedback, extraia as lacunas e transforme cada uma em 1 ou 2 exercícios.
4. Registre em `specs/020-simulacoes-entrevista/registros/NN-formato.md` (data, formato, notas, lacunas, exercícios), marque as tarefas como `[x]` com a data em `tasks.md` e adicione as lacunas em `.specify/memory/lacunas.md`.
5. Publique numa branch `feature/simulacao-NN-formato` com commit `simulação: formato` e abra o PR (padrões em `GUARDRAILS.md`).
