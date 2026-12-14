# Quiz · Semana 01 · Sessão 01

Data: 2026-12-14 · Resultado: **6 de 8**

1. O que é o visibility timeout do SQS, quando o relógio começa, e o que acontece se o processamento passa dele?
2. O consumidor do Kafka commita o offset primeiro e depois executa o efeito. O pod cai entre os dois. O que acontece, e qual garantia é essa?
3. A primeira chamada leva 300 ms e as seguintes 50 ms. Onde está a diferença, e o que faz as seguintes ficarem rápidas?
4. Fizemos failover. Por que, mesmo com o cache de DNS já atualizado, a app continua falando com o banco antigo?
5. O banco antigo virou réplica somente leitura e a app segue conectada nele. O que ela vê, e por que o health check não pega?
6. O curl mostra `dns=0,002 connect=0,007 tls=0,022 primeiro_byte=1,850`. Onde está o tempo e de que lado é o problema?
7. Por que não configurar o cache de DNS da JVM em zero?
8. No caminho do servidor, onde o TLS termina e o que acontece até a requisição ganhar uma thread?

## Gabarito comentado

1. Tempo em que a mensagem fica invisível depois que um consumidor a recebe; sem delete no prazo, a mesma mensagem volta a ficar visível e outro consumidor a recebe (reentrega, duplicata). *Atenção:* o relógio começa no recebimento, e ninguém "publica de novo": é a mesma mensagem reentregue.
2. O Kafka acha que a mensagem já foi processada e não reentrega; o efeito nunca acontece, a mensagem se perde. At-most-once. *Atenção:* commit → efeito perde; efeito → commit duplica. Não inverter.
3. A primeira paga handshake TCP + TLS (2 a 3 RTTs); as seguintes reaproveitam a conexão aberta do pool (keep-alive). *Atenção:* o DNS normalmente vem do cache e não explica a diferença. Responda só o cenário: TTL e `maxLifetime` são de outra pergunta.
4. Conexão já aberta não consulta o DNS; o pool segue no IP antigo até a conexão cair ou vencer o `maxLifetime`.
5. Leitura funciona e escrita falha com erro de read-only; o health check só lê, então passa e o pod parece saudável. *Atenção:* o health check fica verde; é isso que torna a falha enganosa.
6. DNS, connect e TLS normais; o tempo está entre a requisição e o primeiro byte: servidor. Olhar threads do Tomcat, pool do banco e latência das queries.
7. Zero faz uma consulta DNS por conexão nova: mais latência, carga no resolver e, se o DNS cair, nenhuma conexão nova abre. Cache curto (ex.: 30 s) é o meio-termo. Além disso, zero não resolve as conexões já abertas.
8. O TLS termina no LB/Ingress, que decifra, escolhe uma instância saudável e repassa; no pod, o Tomcat dá uma thread do pool. *Atenção:* "terminar o TLS" é onde o tráfego é decifrado, não o fim do handshake; e quem valida o certificado do servidor é o cliente.
