# Plano 020 — Simulações de entrevista por áudio

Deriva da [spec.md](spec.md). Conduzido pela skill `simulacao-entrevista`.

## Abordagem

Feita no modo de voz do app Claude, com este prompt:

> Você é um engenheiro sênior entrevistando um candidato para Senior Backend Engineer (Java, Spring, AWS). Faça uma pergunta por vez e espere minha resposta. Aprofunde com follow-ups, questionando garantias, trade-offs e falhas. Não dê dicas durante a entrevista. Ao final, ou quando eu disser "encerrar", dê feedback estruturado: pontos fortes, lacunas técnicas, clareza de comunicação e nota de 1 a 5 por tema.

Acrescente o foco conforme o formato: "foque em <tema da semana>", "me peça para desenhar <caso>" ou "foque em decisões técnicas, conflitos e impacto, cobrando números concretos".

Depois de cada simulação, os pontos onde travei viram exercícios para as semanas seguintes e entram em `.specify/memory/lacunas.md`. O registro também é sincronizado com o Notion (base "Notas de estudo").

Nas semanas finais (17 e 18), a opção é um agente de voz no ElevenLabs com a base do Notion como knowledge base, para que o entrevistador pergunte justamente sobre os meus erros recorrentes. Depende de créditos, por isso fica para o fim.

## Distribuição

| Simulação | Sábado | Formato |
|---|---|---|
| 01 | Semana 1 | Técnica |
| 02 | Semana 3 | Técnica |
| 03 | Semana 5 | Comportamental |
| 04 | Semana 7 | Técnica |
| 05 | Semana 9 | System design |
| 06 | Semana 10 | Técnica |
| 07 | Semana 11 | Comportamental |
| 08 | Semana 12 | System design |
| 09 | Semana 13 | Técnica |
| 10 | Semana 14 | System design |
| 11 | Semana 15 | Técnica |
| 12 | Semana 16 | Comportamental |
| 13 | Semana 17 | Técnica |
| 14 | Semana 18 | System design |

A semana 18 também tem as três simulações completas da [spec 018](../018-revisao-final/spec.md).

## Materiais

- Spec da semana correspondente (perguntas-alvo)
- [Spec 019](../019-system-design/spec.md) (casos)
- [Spec 017](../017-comportamental-e-lideranca/spec.md) (histórias)

## Riscos e pontos de atenção

- Ler respostas em vez de falar.
- Não registrar o feedback, perdendo o ciclo de melhoria.
