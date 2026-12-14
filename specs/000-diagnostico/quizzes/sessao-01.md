# Quiz · Semana 00 · Sessão 01

Data: 2026-12-07 · Resultado: **1 de 8**

1. Redis Cluster resolve uma hot key? Por quê?
2. Como criar uma sessão no Redis de forma que só uma de duas requisições simultâneas vença?
3. O que o transactional outbox garante, e o que ele não garante?
4. Por que um consumidor at-least-once precisa ser idempotente?
5. Por que uma réplica lenta piora o p99 mais do que uma réplica morta?
6. Onde fica o circuit breaker quando A chama B, e o que ele protege?
7. Qual é o risco de retry sem backoff e sem jitter?
8. 10.000 eventos por dia são quantos por segundo, aproximadamente?

## Gabarito comentado

1. **Não.** A chave vive em um slot, num nó só. Contra hot key: cache local, réplica de leitura, dividir a chave. *Atenção:* citar cache local e réplica sem dizer por quê; o porquê é que a chave mora num nó só.
2. `SET session:{id} v NX EX 7200`: atômico, a segunda recebe nil. Barreira final: unique constraint no banco. *Atenção:* persistir no banco antes de checar não evita a corrida; a criação tem que ser atômica.
3. Garante que o dado e o registro do evento são gravados na **mesma transação**; um relay publica depois (at-least-once). Não garante entrega única nem sincroniza Redis. *Atenção:* outbox não tem relação com threads do SQS; é a transação local que junta dado e evento.
4. Porque a mesma mensagem pode chegar mais de uma vez (falha antes do commit do offset/ack). Reprocessar não pode duplicar o efeito: mesmo id é ignorado. *Atenção:* o motivo é a reentrega: sem idempotência, a mesma mensagem aplica o efeito duas vezes.
5. A morta sai pelo health check; a lenta continua recebendo sua fatia do tráfego e segura requisições, e isso aparece na cauda.
6. Em A. Protege A de ficar preso esperando um B doente e dá a B espaço para se recuperar. *Atenção:* o CB fica em quem chama (A) e protege A; não o contrário.
7. Tempestade de retries: clientes repetem juntos e multiplicam a carga em um serviço já degradado. *Atenção:* sem backoff e jitter os clientes repetem juntos e derrubam o serviço que já estava fraco.
8. ≈ 0,12/s (10.000 / 86.400). Atalho: 100 mil/dia ≈ 1/s. *Atenção:* 1 por segundo é 86.400 por dia; 10 mil por dia é bem menos que 1 por segundo.
