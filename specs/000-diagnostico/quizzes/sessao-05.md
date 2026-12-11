# Quiz · Semana 00 · Sessão 05

Data: 2026-12-11 · Resultado: **4 de 6** (1ª tentativa, após revisão da Q6) · **5 de 6** com refazimentos (Q4 e Q5). Leitura inicial do Claude: 3,5 e 4,5; o Caio contestou a Q6 e a revisão deu razão a ele.

Revisão ativa (antes do conceito): at-most-once **1**; efeito → commit e queda **0** (refazimento **1**); commit → efeito e queda **1**.

1. O que é o visibility timeout do SQS e o que acontece quando o processamento passa dele?
2. "Estabeleci uma política de at-least-once" para resolver duplicata: por que está errado e qual a frase certa?
3. Chave de dedup = ID + timestamp de disparo. Quando uma duplicata passa?
4. Por que o ID do evento precisa ser gerado na origem e não no consumidor?
5. Por que SQS delay não servia para o lembrete de 2h?
6. Números fixos da discordância: sessões por mês, vivas ao mesmo tempo, peso do cache auxiliar.

## Gabarito comentado

1. Tempo em que a mensagem fica invisível depois que um consumidor a recebe; se o delete não vem a tempo, ela volta a ficar visível e outro consumidor a recebe: duplicata. *(Caio: 1. Disse "publicar novamente" em vez de "outro consumidor recebe".)*
2. At-least-once causa duplicata (nunca perde, pode duplicar); o SQS standard já é. Certo: dedup da FIFO com o ID do evento + chave única no consumidor na mesma transação do efeito. *(Caio: ½, lembrou que o SQS já é at-least-once, segunda parte vaga.)*
3. Quando o timestamp é do reenvio: cada reenvio vira chave nova. Timestamp do evento original é estável. *(Caio: 1, mas generalizou para "todas passavam".)*
4. A duplicata precisa chegar com o mesmo ID da original; se o consumidor gerasse, cada reentrega teria ID novo e a dedup nunca acharia igual. *(Caio: ½ na 1ª; 1 no refazimento.)*
5. SQS delay vai só até 15 min; para 2h seria preciso encadear mensagens ou outro agendador. *(Caio: 0, trocou pela regra de 24h da Meta, que é o motivo de não reduzir o TTL; 1 no refazimento.)*
6. ~1 milhão/mês; no fim do mês acumulavam ~40 mil sessões vivas (as travadas); auxiliar só em fluxos receptivos, impacto pequeno. *(Caio: 1 após revisão. Os 33 mil eram uma conta do Claude, não dado do Caio; os números da história são os que ele lembra. Dica: dizer "40 mil" com o "mil" e dar uma ordem de grandeza para o peso do auxiliar.)*
