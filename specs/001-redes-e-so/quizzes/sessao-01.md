# Quiz · Semana 01 · Sessão 01

Data: 2026-12-14 · Resultado: **6 de 8** pela leitura do Caio (ajuste porque a sessão saiu da ordem do SDD e parte dos conceitos não foi ensinada antes de ser cobrada) · leitura do Claude **4,5 de 8** na 1ª tentativa, **5,5** com o refazimento da Q2.

Revisão ativa (antes do conceito): efeito → commit **1**; outbox **¾** (Caio: 1); visibility timeout **½** (refazimento **1**). Total 2,25 de 3 (2,5 pela leitura do Caio).

1. O que é o visibility timeout do SQS, quando o relógio começa, e o que acontece se o processamento passa dele?
2. O consumidor do Kafka commita o offset primeiro e depois executa o efeito. O pod cai entre os dois. O que acontece, e qual garantia é essa?
3. A primeira chamada leva 300 ms e as seguintes 50 ms. Onde está a diferença, e o que faz as seguintes ficarem rápidas?
4. Fizemos failover. Por que, mesmo com o cache de DNS já atualizado, a app continua falando com o banco antigo?
5. O banco antigo virou réplica somente leitura e a app segue conectada nele. O que ela vê, e por que o health check não pega?
6. O curl mostra `dns=0,002 connect=0,007 tls=0,022 primeiro_byte=1,850`. Onde está o tempo e de que lado é o problema?
7. Por que não configurar o cache de DNS da JVM em zero?
8. No caminho do servidor, onde o TLS termina e o que acontece até a requisição ganhar uma thread?

## Gabarito comentado

1. Tempo em que a mensagem fica invisível depois que um consumidor a recebe; sem delete no prazo, a mesma mensagem volta a ficar visível e outro consumidor a recebe (reentrega, duplicata). *(Caio: ½ na leitura do Claude, 1 na dele. Disse que o relógio começa quando a mensagem é "disponibilizada" e que outros nós "publicam de novo".)*
2. O Kafka acha que a mensagem já foi processada e não reentrega; o efeito nunca acontece, a mensagem se perde. At-most-once. *(Caio: 0, disse "duplica, at-least-once" (ordem inversa); 1 no refazimento.)*
3. A primeira paga handshake TCP + TLS (2 a 3 RTTs); as seguintes reaproveitam a conexão aberta do pool (keep-alive). *(Caio: ½. Reaproveitamento certo; atribuiu a diferença ao DNS e acrescentou TTL/cache/`maxLifetime`, que não foram perguntados.)*
4. Conexão já aberta não consulta o DNS; o pool segue no IP antigo até a conexão cair ou vencer o `maxLifetime`. *(Caio: 1. Primeira frase sobre cache não vencido contradizia o cenário.)*
5. Leitura funciona e escrita falha com erro de read-only; o health check só lê, então passa e o pod parece saudável. *(Caio: 1. Disse "health check inválido" no lugar de "passa".)*
6. DNS, connect e TLS normais; o tempo está entre a requisição e o primeiro byte: servidor. Olhar threads do Tomcat, pool do banco e latência das queries. *(Caio: 1.)*
7. Zero faz uma consulta DNS por conexão nova: mais latência, carga no resolver e, se o DNS cair, nenhuma conexão nova abre. Cache curto (ex.: 30 s) é o meio-termo. *(Caio: ½. Deu um argumento válido, zero não resolve conexões já abertas, mas não o custo.)*
8. O TLS termina no LB/Ingress, que decifra, escolhe uma instância saudável e repassa; no pod, o Tomcat dá uma thread do pool. *(Caio: 0. Disse que termina "no handshake" e que valida o certificado do cliente.)*
