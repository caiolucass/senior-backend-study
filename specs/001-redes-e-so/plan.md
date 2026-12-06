# Plano 001 — Fundamentos de redes e SO

Deriva da [spec.md](spec.md). Sessões de seg a sex, 13:30 às 15:00, no formato da [constituição](../../.specify/memory/constitution.md).

## Abordagem

Seguir uma requisição de ponta a ponta, uma camada por dia, sempre ligando cada camada a uma métrica observável (tempo de DNS, connect, TLS, TTFB) e a uma falha típica.

## Distribuição por dia

| Dia | Sessão | Tema |
|---|---|---|
| Seg | 01 | DNS e o caminho de uma requisição |
| Ter | 02 | TCP: handshake, controle de fluxo, TIME_WAIT e portas efêmeras |
| Qua | 03 | TLS e HTTP/1.1, HTTP/2, HTTP/3, keep-alive e connection pooling |
| Qui | 04 | SO: processos, threads, file descriptors, I/O bloqueante vs epoll |
| Sex | 05 | Casos de falha e perguntas de entrevista: DNS em cache após failover, portas esgotadas, too many open files |

## Materiais

- *Designing Data-Intensive Applications*: cap. 8 (redes não confiáveis)
- *High Performance Browser Networking* (Ilya Grigorik, gratuito online): capítulos de TCP, TLS e HTTP/2
- Documentação oficial: Java HttpClient, RestClient/WebClient do Spring, `networkaddress.cache.ttl`

## Riscos e pontos de atenção

- Descer demais no nível de pacote. O foco é o efeito em latência e falhas.
- Pular a parte de SO, que é onde aparecem os limites de file descriptors e threads.
