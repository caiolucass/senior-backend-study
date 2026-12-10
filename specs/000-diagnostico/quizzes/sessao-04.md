# Quiz · Semana 00 · Sessão 04

Data: 2026-12-10 · Resultado: **3 de 8** (1ª tentativa) · **5 de 8** no refazimento, uma pergunta por vez (Caio avalia 5,5 de 8)

1. Consumidor aplicou o efeito e caiu antes de commitar o offset. O que acontece e qual garantia é essa?
2. Defina at-most-once em uma frase.
3. Por que o `event_id` precisa ser gerado pelo publicador?
4. Por que "SELECT se existe, senão processa" não basta para dedup?
5. O consumidor grava o `event_id` numa transação e o efeito em outra, e cai entre as duas. O que acontece?
6. Como evitar cobrança dupla num provedor de pagamento externo depois de um timeout?
7. Lock com `SET k pod-A NX EX 10`, pausa de 15 s, depois `DEL k`. Qual é o problema e como liberar certo?
8. Downstream lento, timeout de 10 s com 3 retries. O que acontece com o seu serviço e quais as duas primeiras correções?

## Gabarito comentado

1. A mensagem é reentregue (o offset não andou) e o efeito duplica: at-least-once. *(Caio: errou, disse que a mensagem se perde.)*
2. Entrega 0 ou 1 vez: pode perder, nunca duplica. *(Caio: errou, descreveu at-least-once.)*
3. O ID tem que ser o mesmo em todas as reentregas; se o consumidor gerasse, cada duplicata teria ID novo e passaria pela dedup. *(Caio: ½, falou em propagar, sem o "mesmo ID nas reentregas".)*
4. Check-then-act: dois pods leem "não existe" ao mesmo tempo e os dois processam. A chave única é atômica. *(Caio: não respondeu.)*
5. Se o `event_id` foi gravado primeiro, a reentrega é vista como processada e o efeito se perde; se o efeito veio primeiro, duplica. Por isso, mesma transação. *(Caio: ½, disse duplicata e citou outbox, que é do produtor.)*
6. Mandar o `event_id` como `Idempotency-Key` e, depois do timeout, repetir com a mesma chave (ou consultar o status). *(Caio: acertou.)*
7. O TTL venceu em 10 s, outro pod pegou o lock e os dois trabalharam juntos; o `DEL` apagou o lock do outro. Liberar só se o valor for o seu (Lua), e garantir com chave única no banco/fencing token. *(Caio: ½, viu o DEL errado, faltou o trabalho em dobro e a liberação certa.)*
8. As threads ficam presas esperando (~10 s × 4), o pool esgota e o serviço inteiro para; o downstream leva até 4× a carga. Primeiro: timeout curto e circuit breaker; depois bulkhead e menos retries com backoff + jitter. *(Caio: ½, disse "volume" e incluiu load balancer.)*

## Refazimento (uma pergunta por vez, cenários novos)

1. Mensagem 42: efeito gravado, pod morto antes do commit do offset → reentregue, duplica, at-least-once. **1**
2. Mensagem 43: commit antes do efeito, pod morto → perdida, at-most-once. **½** (não disse o nome; "vai gerar um novo")
3. UUID gerado no consumidor → cada duplicata ganha ID novo e a dedup nunca acha igual. **½** (completa só depois da dica)
4. SELECT antes de processar com dois pods → os dois processam; chave única resolve. **½** (primeiro chamou check-then-act de solução)
5. `event_id` numa transação e efeito em outra → a reentrega é descartada e o estoque nunca baixa; mesma transação. **½** (primeiro propôs outbox)
6. Timeout no provedor → repetir com a mesma `Idempotency-Key` (ou consultar status). **½** (primeiro só retry com jitter)
7. Lock expirou na pausa, outro pod entrou, `DEL` apagou o lock dele. **1** (faltou compare-and-delete)
8. Downstream lento → threads presas esperando, pool esgota; timeout curto + circuit breaker. **½** (disse "volume", faltou CB)
