# Lacunas abertas

Pontos fracos vindos de quizzes e simulações, para revisar.

| Lacuna | Origem | Spec que resolve |
|---|---|---|
| Garantias de entrega: at-least-once, por que o consumidor precisa ser idempotente | 000 · sessão 01 | 008, 010 |
| Transactional outbox: o que garante e o que não garante (não sincroniza Redis) | 000 · sessão 01 | 011 |
| Criação atômica no Redis (`SET NX EX`); afinidade de nó não é atomicidade; race check-then-act | 000 · sessão 01 | 006, 010 |
| Redis Cluster: sharding por slots, não resolve hot key; quando se justifica | 000 · sessão 01 | 006 |
| Estimativa de capacidade (eventos/dia → por segundo) | 000 · sessão 01 | 007, 019 |
| Réplica lenta vs. morta no load balancer, latência p99, outlier detection | 000 · sessão 01 | 007 |
| Retry em cascata, backoff + jitter, retry budget; lugar do circuit breaker | 000 · sessão 01 | 009 |
| Virtual threads não resolvem pausa de GC | 000 · sessão 01 | 003 |
| Histórias comportamentais: estrutura de 3 min, números consistentes | 000 · sessão 01 | 017 |
