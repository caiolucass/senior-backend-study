# Quiz · Semana 01 · Sessão 02

Data: 2026-12-17 · Resultado: **7 de 8**

1. A primeira chamada para uma API é bem mais lenta que as seguintes. Onde está esse custo extra, e o que deixa as seguintes rápidas?
2. O consumidor do Kafka executa o efeito primeiro e depois commita o offset. O pod cai entre os dois. O que acontece, e qual garantia é essa?
3. No SQS, quando o relógio do visibility timeout começa a contar, e o que acontece se o processamento passa do prazo?
4. Por que uma perda pequena de pacotes quase não muda a latência média, mas piora o p99?
5. O que é TIME_WAIT, quem fica com ele, e por que ele existe?
6. O log mostra `Cannot assign requested address` nas chamadas para um único destino. Qual é a causa, como você confirma e como corrige?
7. Num pico, os clientes veem timeout ao conectar, mas o servidor não tem nenhum log dessas requisições. O que aconteceu, e por que não há log?
8. Por que uma resposta grande é mais lenta numa conexão TCP nova do que numa conexão já em uso?

## Gabarito comentado

1. A primeira paga o handshake TCP e o TLS antes do primeiro byte; as seguintes reaproveitam a conexão aberta do pool (keep-alive) e vão direto ao HTTP. *Atenção:* diga o mecanismo ("reaproveita a conexão do pool"), não só "não refaz o processo".
2. A mensagem é reentregue e o efeito pode duplicar: at-least-once. A proteção é o consumidor idempotente. *Atenção:* quem executa o efeito é o consumidor, não o Kafka.
3. Quando um consumidor recebe a mensagem; sem delete no prazo, a mesma mensagem volta a ficar visível na fila e outro consumidor a recebe: duplicata. *Atenção:* "recebe", não "consumida" (soa como processada).
4. A requisição que perde um pacote espera a retransmissão do TCP (RTO, no mínimo 200 ms no Linux). São poucas, então a média dilui; o p99 mostra exatamente essa cauda. *Atenção:* o termo é retransmissão.
5. Estado da conexão depois de fechada, em quem fecha primeiro, por 60 s no Linux; segura a porta local para que pacotes atrasados não caiam numa conexão nova.
6. Portas efêmeras esgotadas no cliente: uma conexão por chamada e portas presas em TIME_WAIT. Confirma com `ss -s` (milhares em TIME_WAIT para aquele destino); corrige reusando conexões (cliente compartilhado, pool, keep-alive). *Atenção:* não é backlog (servidor, connect timeout), e o `ss` lista conexões e estados, não tempo de processamento.
7. O backlog do servidor encheu: a aplicação não aceitou (`accept()`) as conexões a tempo e o kernel descartou o SYN. O cliente vê connect timeout e não há log porque a requisição nunca chegou à aplicação.
8. Slow start: conexão nova começa com janela pequena e aumenta a cada ida e volta; numa conexão em uso a janela já cresceu. *Atenção:* o handshake também pesa, mas a pergunta é sobre resposta grande.
