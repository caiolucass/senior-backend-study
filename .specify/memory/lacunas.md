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
| Estimativa de carga: dividir por 100.000 (errou 3 vezes) | 000 · sessão 02 | aquecimento diário, 007 |
| Caminho da requisição: TCP, TLS, LB/Ingress, Tomcat, filtros, DispatcherServlet | 000 · sessão 02 | 001 |
| `EXPLAIN ANALYZE`, índice composto (igualdade antes da ordenação), `CREATE INDEX CONCURRENTLY` | 000 · sessão 02 | 004 |
| Latência de cauda: a média esconde o p99; rollback primeiro após deploy | 000 · sessão 02 | 012 |
| Cache como ponto único de falha; degradar para o banco; cache local vs. remoto | 000 · sessão 02 | 006 |
| System design: responder o que satura com 10x, com números | 000 · sessão 02 | 019 |
| Comportamental: discordar sem "impor"; estrutura situação → dados → ouvir → decisão → resultado | 000 · sessão 02 | 017 |
| Outbox fica no publicador (não no consumidor); o problema se chama dual write | 000 · sessão 03 | 011 |
| Relay cai após publicar: banco tem o registro, republica, duplicata | 000 · sessão 03 | 010, 011 |
| At-most-once vs. at-least-once (definições trocadas) | 000 · sessão 03 | 008, 010 |
| `SETNX` + `EXPIRE` não é atômico (chave sem TTL); usar `SET NX EX` | 000 · sessão 03 | 006, 010 |
| Ordem no consumidor: efeito → commit = reentrega/duplica (errou no quiz de novo, disse "perde") | 000 · sessão 04 | 008, 010 |
| At-most-once (definição trocada pela 3ª vez) | 000 · sessão 04 | 008, 010 |
| Dedup por SELECT antes de processar é check-then-act; usar chave única | 000 · sessão 04 | 010 |
| `Idempotency-Key` em provedor externo; repetir com a mesma chave após timeout (confunde com API Gateway) | 000 · sessão 04 | 010 |
| Lock com TTL vencido: dois pods trabalham juntos; liberar com compare-and-delete; chave única/fencing como garantia | 000 · sessão 04 | 006, 010 |
| Downstream lento: diminuir timeout (não aumentar); threads presas por espera esgotam o pool; CB abre | 000 · sessão 04 | 009 |
| Responder só o que foi perguntado (lista de termos dilui a resposta) | 000 · sessão 04 | 017, 020 |
| Visibility timeout do SQS: tempo invisível após o recebimento (não "disponível"); estoura por tempo de processamento de uma mensagem, não por volume | 000 · sessão 05 | 008, 013 |
| "At-least-once" como solução de duplicata (é a causa); dedup FIFO (5 min) + chave única no consumidor | 000 · sessão 05 | 008, 010 |
| Chave de dedup determinística: ID gerado na origem, mesmo ID em toda reentrega (sem timestamp do reenvio) | 000 · sessão 05 | 010 |
| SQS delay vai até 15 min (trocou pela regra de 24h da Meta) | 000 · sessão 05 | 013 |
| Histórias: números fixos, sempre com a unidade ("40 mil", não "40"); sempre citar alternativas pesadas; alerta por métrica de negócio | 000 · sessão 05 | 017 |
| Visibility timeout: relógio começa quando um consumidor recebe; é reentrega da mesma mensagem, não "publicar de novo" (3ª vez) | 001 · sessão 01 | 008, 013 |
| Commit → efeito = perde (at-most-once); trocou pela ordem inversa no quiz | 001 · sessão 01 | 008, 010 |
| Primeira chamada lenta: custo é o handshake TCP + TLS (RTTs), não o DNS (em cache) | 001 · sessão 01 | 001 (sessões 02 e 03) |
| Caminho do servidor: LB/Ingress termina o TLS → Tomcat → filtros → DispatcherServlet (pulou de novo) | 001 · sessão 01 | 001 (sessão 04) |
| Cache de DNS curto, não zero: latência, carga no resolver e dependência total do DNS | 001 · sessão 01 | 001 |
| Responder só o cenário perguntado (colou TTL/cache/maxLifetime fora de contexto) | 001 · sessão 01 | 017, 020 |
| Portas efêmeras esgotadas (cliente, `Cannot assign requested address`) vs. backlog cheio (servidor, `connect timeout`): misturou os dois | 001 · sessão 02 | 001 (sessões 04 e 05) |
| Confirmar portas esgotadas com `ss -s` (milhares em TIME_WAIT), não pelo p99 | 001 · sessão 02 | 001, 012 |
| Perda de pacote e p99: dizer o mecanismo (retransmissão do TCP); p99 é a cauda, não a média | 001 · sessão 02 | 001, 012 |
| Slow start é o começo de toda conexão nova, não servidor lento | 001 · sessão 02 | 001 |
| Primeira chamada lenta atribuída ao DNS (2ª vez); custo é TCP + TLS, seguintes reusam a conexão do pool | 001 · sessão 02 | 001 |
| Portas efêmeras vs. backlog: trocou de novo na revisão (3ª vez); certo no refazimento e no quiz | 001 · sessão 03 | 001 (sessões 04 e 05) |
| Nomear os dois handshakes antes do HTTP (TCP abre a conexão; TLS combina chaves e valida o certificado) | 001 · sessão 03 | 001 |
| TIME_WAIT segura a porta depois do fechamento (não "por processamento") | 001 · sessão 03 | 001 |
| TLS 1.2 = 2 RTT, 1.3 = 1 RTT (unidade é a ida e volta); LB termina o TLS para ler o HTTP (L7) | 001 · sessão 03 | 001, 007 |
| mTLS: os dois lados mostram certificado; prova o serviço, não o usuário | 001 · sessão 03 | 001, 015 |
| Pool esgotado: causa é o parceiro lento com o pool cheio; dizer a causa antes da correção | 001 · sessão 03 | 001, 009 |
| Responder só o cenário perguntado: colou a resposta do pool na pergunta do certificado vencido | 001 · sessão 03 | 017, 020 |
