# Quiz · Semana 00 · Sessão 03

Data: 2026-12-09 · Resultado: **4,5 de 8**

1. Por que `SETNX` seguido de `EXPIRE` é pior que `SET ... NX EX`?
2. Qual é o nome do problema que o outbox resolve?
3. O que é gravado na mesma transação local, no outbox?
4. Qual a garantia de entrega do outbox: at-most-once, at-least-once ou exactly-once?
5. O relay publicou e caiu antes de marcar como enviado. O que acontece?
6. Como o consumidor detecta uma duplicata, e onde grava isso?
7. Por que o `@Transactional` em volta do `save` e do `kafkaTemplate.send()` não resolve?
8. Para que serve o `FOR UPDATE SKIP LOCKED` no relay por polling: correção ou vazão?

## Gabarito comentado

1. Falta de atomicidade: se o processo cair entre os dois comandos, a chave fica sem TTL para sempre (lock nunca liberado). `SET NX EX` é um comando só. *(Caio: errou.)*
2. Dual write. *(Caio: ½, descreveu o problema certo, mas chamou de "transactional outbox".)*
3. A operação de negócio e uma linha na tabela outbox com o evento (`event_id`, tipo, payload). *(Caio: acertou.)*
4. At-least-once. At-most-once pode perder e nunca duplica; exactly-once não existe na entrega. *(Caio: ½, definiu at-least-once certo, mas não escolheu e trocou at-most-once.)*
5. O banco tem o registro; o relay reinicia, vê a linha não enviada e publica de novo → duplicata no consumidor. *(Caio: errou no quiz, disse que o banco fica sem registro; explicou certo depois.)*
6. Pelo `event_id`, numa tabela de eventos processados com chave única, gravada na mesma transação do efeito. *(Caio: ½, faltou chave única e mesma transação.)*
7. A transação cobre só o banco; o broker fica fora (rollback não despublica; send pode falhar depois do commit). *(Caio: acertou.)*
8. Vazão: cada instância pega linhas diferentes. Sem `FOR UPDATE`, duplicata (tolerada); com `FOR UPDATE` sem `SKIP LOCKED`, espera. *(Caio: acertou.)*
