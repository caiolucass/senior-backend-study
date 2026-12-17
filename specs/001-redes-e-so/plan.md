# Plano 001 — Fundamentos de redes e SO

Deriva da [spec.md](spec.md). Sessões de seg a sex, 13:30 às 15:00, no formato da [constituição](../../.specify/memory/constitution.md).

## Abordagem

Seguir uma requisição de ponta a ponta, uma camada por dia, sempre ligando cada camada a uma métrica observável (tempo de DNS, connect, TLS, TTFB, threads ocupadas, file descriptors abertos) e a uma falha típica. Toda explicação em voz alta termina com "o que quebra aqui e como eu vejo isso".

Ajustes vindos do diagnóstico:

- **Aquecimento:** 2 minutos de estimativa de carga no começo de cada sessão (dividir por 100.000).
- **Cobrar o mecanismo:** não basta citar o termo (TIME_WAIT, mTLS, epoll). Cada resposta precisa dizer o que acontece e o que garante.
- **Sexta:** casos de falha, perguntas de entrevista e a primeira história comportamental escrita (spec 017).

## Distribuição por dia

Semana de 14 a 18/12/2026.

| Dia | Sessão | Tema |
|---|---|---|
| Seg | 01 | O caminho da requisição e DNS |
| Ter | 02 | TCP: handshake, RTT, congestionamento, TIME_WAIT e portas efêmeras |
| Qua | 03 | TLS, mTLS e HTTP/1.1, HTTP/2, HTTP/3, connection pooling |
| Qui | 04 | Do load balancer ao controller: Tomcat, threads, file descriptors e epoll |
| Sex | 05 | Casos de falha, perguntas de entrevista e história comportamental 1 |

## Conteúdo por sessão

- **01:** mapa completo da requisição (servirá de índice da semana); DNS recursivo vs. autoritativo, TTL, cache da JVM e do SO; failover que não acontece por causa de cache. Animações: `navegador` (mapa) e `dns-failover` (gerada na sessão 01, voz ElevenLabs). Ajuste de 2026-12-14: incluir pool preso no IP antigo, sintoma read-only, cache curto vs. zero e medição por etapa com `curl -w`.
- **02:** handshake de 3 vias e custo em RTT; retransmissão e perda de pacote como fonte de p99; slow start; TIME_WAIT (quem fecha primeiro fica com ele); portas efêmeras e o limite por destino; backlog. Animação: `tcp` (ajuste de 2026-12-17, criada na sessão 02).
- **03:** handshake TLS 1.2 (2 RTT) vs. 1.3 (1 RTT); certificado e cadeia; terminação de TLS; mTLS e rotação de certificado; HTTP/1.1 keep-alive, HTTP/2 multiplexação, HTTP/3 sobre QUIC; pool de conexões no cliente HTTP.
- **04:** LB L4 vs. L7 e onde o TLS termina; Ingress; Tomcat: acceptor, `maxConnections`, `acceptCount`, `maxThreads`; filtros e DispatcherServlet; file descriptors e `ulimit -n`; bloqueante vs. epoll (conector NIO).
- **05:** cinco casos para diagnosticar: DNS em cache após failover, portas efêmeras esgotadas, too many open files, timeout com CPU baixa (threads ou pool esgotados), certificado mTLS expirado. Depois, a história da discordância técnica (versão única, 3 min).

## System design da semana

Na última sessão, 15 minutos antes do registro (casos de falha ou conteúdo e explicação em voz alta encurtam para caber): checkout de e-commerce (caso 00): caminho da requisição, pool de conexões, provedor externo lento e cobrança única. O Caio conduz e a IA entrevista, no método da [spec 019](../019-system-design/spec.md), com foco em requisitos, arquitetura e falhas; estimativa só em ordem de grandeza, sem conta.

## Materiais

- *High Performance Browser Networking* (Ilya Grigorik, gratuito em hpbn.co): cap. 1 (latência), 2 (TCP), 4 (TLS), 9 a 12 (HTTP/1.1 e HTTP/2)
- *Designing Data-Intensive Applications*: cap. 8, seção "Unreliable Networks"
- *Site Reliability Engineering* (Google): cap. 22, "Addressing Cascading Failures" (para o caso de timeout com CPU baixa)
- Documentação oficial: Java Networking Properties (`networkaddress.cache.ttl`), Apache Tomcat HTTP Connector, Spring Boot `server.tomcat.*`, Spring Security (arquitetura de filtros)
- Man pages do Linux: `ss`, `ulimit`, `ip-sysctl` (`ip_local_port_range`)

## Riscos e pontos de atenção

- Descer demais no nível de pacote. O foco é o efeito em latência e falhas.
- Pular a parte de SO, que é onde aparecem os limites de file descriptors e threads.
- Sessão 04 é densa. Se atrasar, LB fica só em L4 vs. L7 e terminação de TLS (o resto vai para a spec 007).
- Repetir o padrão do diagnóstico: citar o termo sem o mecanismo. Corrigir na hora.
