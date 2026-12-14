# Quiz · Semana 00 · Sessão 02

Data: 2026-12-08 · Resultado: **4 de 10**

1. 3 milhões de requisições por dia: quantas por segundo em média, e quantas num pico de 4x?
2. Complete: "O outbox não garante que ___, por isso o consumidor precisa ser ___."
3. Quais são as 3 etapas de rede antes de o `GET /pedidos` sair do navegador?
4. Onde normalmente o TLS é terminado num ambiente com Kubernetes?
5. Qual índice serve para `WHERE cliente_id = ? AND status = ? ORDER BY criado_em DESC`, e por que nessa ordem?
6. Como criar esse índice no Postgres sem travar as escritas?
7. Lentidão logo depois de um deploy: qual é a primeira ação?
8. Por que a média de latência pode estar ok enquanto os usuários reclamam?
9. Se o Redis cai e a sessão também está no Mongo, o que o serviço deveria fazer?
10. Qual é a estrutura de uma resposta comportamental de discordância?

## Gabarito comentado

1. ≈ 30/s de média e 120/s no pico (corte 5 zeros). *Atenção:* divida por 100.000 (cerca de 86.400 segundos no dia), não multiplique.
2. O evento ser publicado uma vez só; idempotente. Outbox é do publicador, idempotência é do consumidor.
3. DNS, TCP (handshake de 3 vias), TLS.
4. No load balancer ou Ingress (às vezes no gateway). TLS é criptografia do canal, não autenticação. *Atenção:* TLS cifra o canal; não autentica o usuário.
5. `(cliente_id, status, criado_em DESC)`: igualdade primeiro, ordenação por último, então o banco lê já ordenado e para no LIMIT.
6. `CREATE INDEX CONCURRENTLY`. *Atenção:* sem `CONCURRENTLY`, o `CREATE INDEX` bloqueia as escritas na tabela.
7. Rollback; investigar depois.
8. A média esconde a cauda: poucas requisições muito lentas quase não mexem na média. Olhe p95/p99. *Atenção:* a resposta está na distribuição da latência (p95/p99), não na fila.
9. Degradar: ler do Mongo; o cache é repopulado quando o Redis volta.
10. Situação → levantei com dados → ouvi o outro lado → decidimos (ou discordei e me comprometi) → resultado. *Atenção:* discordar não é "impor o argumento": é levar dados e ouvir o outro lado.
