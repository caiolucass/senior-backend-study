# Quiz · Semana 00 · Sessão 04

Data: 2026-12-10 · Resultado: **5,5 de 8**

1. Consumidor aplicou o efeito e caiu antes de commitar o offset. O que acontece e qual garantia é essa?
2. Defina at-most-once em uma frase.
3. Por que o `event_id` precisa ser gerado pelo publicador?
4. Por que "SELECT se existe, senão processa" não basta para dedup?
5. O consumidor grava o `event_id` numa transação e o efeito em outra, e cai entre as duas. O que acontece?
6. Como evitar cobrança dupla num provedor de pagamento externo depois de um timeout?
7. Lock com `SET k pod-A NX EX 10`, pausa de 15 s, depois `DEL k`. Qual é o problema e como liberar certo?
8. Downstream lento, timeout de 10 s com 3 retries. O que acontece com o seu serviço e quais as duas primeiras correções?

## Gabarito comentado

1. A mensagem é reentregue (o offset não andou) e o efeito duplica: at-least-once. *Atenção:* efeito antes do commit não perde: reentrega e duplica.
2. Entrega 0 ou 1 vez: pode perder, nunca duplica. *Atenção:* at-most-once é "no máximo uma vez": pode perder, nunca duplica.
3. O ID tem que ser o mesmo em todas as reentregas; se o consumidor gerasse, cada duplicata teria ID novo e passaria pela dedup. *Atenção:* o ponto é o mesmo ID em todas as reentregas.
4. Check-then-act: dois pods leem "não existe" ao mesmo tempo e os dois processam. A chave única é atômica. *Atenção:* SELECT antes de processar é o próprio check-then-act; não é a solução.
5. Se o `event_id` foi gravado primeiro, a reentrega é vista como processada e o efeito se perde; se o efeito veio primeiro, duplica. Por isso, mesma transação. *Atenção:* outbox é do produtor; aqui a resposta é efeito e `event_id` na mesma transação.
6. Mandar o `event_id` como `Idempotency-Key` e, depois do timeout, repetir com a mesma chave (ou consultar o status).
7. O TTL venceu em 10 s, outro pod pegou o lock e os dois trabalharam juntos; o `DEL` apagou o lock do outro. Liberar só se o valor for o seu (Lua), e garantir com chave única no banco/fencing token. *Atenção:* além do `DEL` errado, os dois pods trabalharam ao mesmo tempo; libere com compare-and-delete.
8. As threads ficam presas esperando (~10 s × 4), o pool esgota e o serviço inteiro para; o downstream leva até 4× a carga. Primeiro: timeout curto e circuit breaker; depois bulkhead e menos retries com backoff + jitter. *Atenção:* o problema é o tempo de espera das threads, não o volume; load balancer não resolve.
