# Spec 001 — Fundamentos de redes e SO

**Status:** aprovada · **Semana:** 1 · **Plano:** [plan.md](plan.md) · **Tarefas:** [tasks.md](tasks.md)

## Objetivo da semana

No fim da semana, eu devo conseguir explicar o caminho completo de uma requisição, do DNS até o controller do Spring, e dizer em que camada olhar quando ela fica lenta ou falha.

## Por que importa para um sênior

Latência alta, timeouts e conexões esgotadas quase sempre passam por rede e sistema operacional. Um sênior sabe em que camada olhar primeiro e qual métrica confirma a hipótese.

No diagnóstico (spec 000, sessão 02), a resposta "do navegador até o controller" pulou TCP, TLS, load balancer, Tomcat e filtros (nota 2 de 5). Esta semana fecha essa lacuna e ganhou mais profundidade no ajuste do plano.

## Escopo

- Caminho completo: DNS → TCP → TLS → HTTP → LB/Ingress → Tomcat → filtros → DispatcherServlet → controller
- DNS: resolução recursiva, TTL, cache da JVM (`networkaddress.cache.ttl`) e do SO, efeito no failover
  - Ajuste de 2026-12-14 (sessão 01): o que é failover (réplica promovida, endpoint DNS aponta para ela); pool de conexões preso no IP antigo (`maxLifetime`); sintoma quando o antigo vira réplica (leitura funciona, escrita falha com read-only, health check passa); por que cache curto e não zero; medir o tempo por etapa (`curl -w`: dns, connect, tls, primeiro byte)
- TCP: handshake de 3 vias e custo em RTT, retransmissão, controle de fluxo e de congestionamento (slow start), TIME_WAIT, portas efêmeras, backlog
- TLS 1.2 e 1.3: handshake e custo em RTT, certificados e cadeia, terminação de TLS, mTLS, expiração de certificado
- HTTP/1.1, HTTP/2 e HTTP/3: keep-alive, multiplexação, head-of-line blocking, connection pooling no cliente
- Lado do servidor: LB L4 vs L7 (só o necessário, a spec 007 aprofunda), Tomcat (`maxConnections`, `acceptCount`, `maxThreads`), filtros do Spring Security, DispatcherServlet
- SO: processos e threads, file descriptors e `ulimit`, syscalls, I/O bloqueante vs. não bloqueante (epoll, conector NIO do Tomcat)

## Fora do escopo

- Implementação de protocolos e tuning avançado de kernel.
- Algoritmos de balanceamento, health check e outlier detection (spec 007).
- Timeouts, retry e circuit breaker em profundidade (spec 009). Aqui só aparecem como sintoma.

## Critérios de domínio

- [ ] Consigo explicar o caminho completo de uma requisição, do DNS ao controller, citando o que pode falhar em cada etapa
- [ ] Consigo estimar quantos RTTs custa uma requisição nova (DNS + TCP + TLS 1.2 ou 1.3) e quanto o connection pooling economiza
- [ ] Consigo explicar por que um TTL de DNS alto (ou o cache de DNS da JVM) atrasa um failover
- [ ] Consigo diagnosticar esgotamento de portas efêmeras e excesso de TIME_WAIT, e dizer a correção (reuso de conexão, não tuning de kernel primeiro)
- [ ] Consigo comparar HTTP/1.1, HTTP/2 e HTTP/3 e dizer onde cada um resolve head-of-line blocking
- [ ] Consigo explicar onde o TLS termina (LB, Ingress ou pod) e a diferença entre TLS e autenticação
- [ ] Consigo explicar o que acontece no Tomcat quando as 200 threads estão ocupadas (fila de `acceptCount`, recusa de conexão, timeout)
- [ ] Consigo explicar "too many open files" e como corrigir
- [ ] Consigo conduzir o system design da semana (checkout de e-commerce (caso 00)) dizendo requisitos, arquitetura e onde falha

## Perguntas de entrevista-alvo

- O que acontece quando você digita uma URL no navegador e aperta Enter? (versão de backend: até o controller)
- Sob carga, seu serviço começa a dar timeout com CPU baixa. O que você investiga?
- Fizemos failover do banco e a aplicação continuou tentando o IP antigo por minutos. Por quê?
- Qual a diferença entre HTTP/2 e HTTP/3, e o que é head-of-line blocking?
- Como funciona mTLS entre serviços e o que acontece quando um certificado expira?
- Por que abrir uma conexão HTTP nova a cada chamada é caro?
