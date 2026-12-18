# Quiz · Semana 01 · Sessão 03

Data: 2026-12-18 · Resultado: **8 de 9**

1. Qual é a diferença entre o handshake do TLS 1.2 e o do 1.3, em idas e voltas, e por que isso importa para a primeira chamada?
2. Por que o load balancer ou o Ingress normalmente termina o TLS? O que ele consegue fazer depois de decifrar?
3. Qual é a diferença entre TLS e mTLS, e o que o mTLS prova que o TLS comum não prova?
4. Todas as chamadas para um serviço com mTLS falham ao mesmo tempo, à meia-noite, e o serviço não tem nenhum log. Qual é a causa provável, e como você evita que isso se repita?
5. No HTTP/1.1 com keep-alive, a conexão é reaproveitada. Por que uma resposta lenta ainda atrasa as outras requisições?
6. O que o HTTP/3 muda em relação ao HTTP/2, e em que tipo de rede essa diferença aparece mais?
7. Sua app dá `Timeout waiting for connection from pool` ao chamar um parceiro, com CPU baixa. O que está acontecendo?
8. Os clientes veem `connect timeout` e o servidor não tem nenhum log dessas requisições. Onde elas se perderam, e por que não há log?
9. No SQS, quando o relógio do visibility timeout começa a contar, e o que acontece se o processamento passa do prazo?

## Gabarito comentado

1. TLS 1.2: 2 idas e voltas (2 RTT); TLS 1.3: 1, porque o cliente já manda o material de chave na primeira mensagem (ClientHello). Importa porque é custo pago em toda conexão nova antes do primeiro byte; as chamadas seguintes reusam a conexão do pool e não pagam de novo. *Atenção:* a unidade é a ida e volta, não "caminho de ida".
2. Porque, com a conexão cifrada, ele não enxerga o HTTP. Depois de decifrar, ele lê path, host e headers e roteia por isso (L7). Para trás vai HTTP puro ou uma nova conexão TLS. *Atenção:* ele decifra para **ler** o HTTP, não para "estabelecer a conexão HTTP".
3. No TLS comum só o servidor prova quem é. No mTLS os dois lados apresentam certificado e um valida o outro (autenticação mútua): prova qual serviço está chamando, não qual usuário.
4. Certificado vencido: o handshake falha, a requisição nunca chega à aplicação (sem log) e todos caem ao mesmo tempo. Evita com rotação automática, alerta de dias até vencer e recarga sem restart. *Atenção:* leia as pistas (mTLS, horário exato, sem log); não é pool.
5. Cada conexão leva uma requisição por vez e a próxima só sai quando a resposta anterior termina: head-of-line blocking do HTTP. Por isso o cliente abre várias conexões. *Atenção:* é por requisição, não "por pacote TCP".
6. HTTP/3 roda sobre QUIC em UDP: streams independentes (a perda trava só a stream afetada) e um handshake só para transporte e TLS 1.3. Aparece mais em rede com perda (celular, wifi ruim) e na troca de rede.
7. O parceiro ficou lento, todas as conexões do pool estão ocupadas esperando resposta e as chamadas novas esperam uma conexão livre até o timeout. Correção (não perguntada): read timeout curto e circuit breaker; pool maior só cria mais conexões presas. *Atenção:* o pool está cheio, não "lento"; diga a causa antes da correção.
8. No backlog do kernel do servidor: a aplicação não aceitou as conexões a tempo, a fila encheu e o kernel descartou o SYN. Não há log porque a requisição nunca chegou à aplicação. *Atenção:* são conexões na fila, não mensagens.
9. Quando um consumidor recebe a mensagem; sem delete no prazo, ela volta a ficar visível e outro consumidor a recebe: duplicata. *Atenção:* "recebe", não "consumida".
