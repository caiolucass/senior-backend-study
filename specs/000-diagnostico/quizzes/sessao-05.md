# Quiz · Semana 00 · Sessão 05

Data: 2026-12-11 · Resultado: **5 de 6**

1. O que é o visibility timeout do SQS e o que acontece quando o processamento passa dele?
2. "Estabeleci uma política de at-least-once" para resolver duplicata: por que está errado e qual a frase certa?
3. Chave de dedup = ID + timestamp de disparo. Quando uma duplicata passa?
4. Por que o ID do evento precisa ser gerado na origem e não no consumidor?
5. Por que SQS delay não servia para o lembrete de 2h?
6. Números fixos da discordância: sessões por mês, vivas ao mesmo tempo, peso do cache auxiliar.

## Gabarito comentado

1. Tempo em que a mensagem fica invisível depois que um consumidor a recebe; se o delete não vem a tempo, ela volta a ficar visível e outro consumidor a recebe: duplicata. *Atenção:* não há republicação: a mesma mensagem volta a ficar visível e outro consumidor a recebe.
2. At-least-once causa duplicata (nunca perde, pode duplicar); o SQS standard já é. Certo: dedup da FIFO com o ID do evento + chave única no consumidor na mesma transação do efeito. *Atenção:* at-least-once é a causa da duplicata; a solução é dedup + chave única.
3. Quando o timestamp é do reenvio: cada reenvio vira chave nova. Timestamp do evento original é estável. *Atenção:* só o timestamp do reenvio quebra a dedup; o do evento original é estável.
4. A duplicata precisa chegar com o mesmo ID da original; se o consumidor gerasse, cada reentrega teria ID novo e a dedup nunca acharia igual.
5. SQS delay vai só até 15 min; para 2h seria preciso encadear mensagens ou outro agendador. *Atenção:* a regra de 24h da Meta explica o TTL; o limite de 15 min é do SQS delay.
6. ~1 milhão/mês; no fim do mês acumulavam ~40 mil sessões vivas (as travadas); auxiliar só em fluxos receptivos, impacto pequeno. *Atenção:* nas histórias, diga o número com a unidade ("40 mil") e dê uma ordem de grandeza para o impacto.
