# Spec 001 — Fundamentos de redes e SO

**Status:** rascunho · **Semana:** 1 · **Plano:** [plan.md](plan.md) · **Tarefas:** [tasks.md](tasks.md)

## Objetivo da semana

No fim da semana, eu devo conseguir explicar o caminho de uma requisição: DNS → TCP → TLS → HTTP → aplicação.

## Por que importa para um sênior

Latência alta, timeouts e conexões esgotadas quase sempre passam por rede e sistema operacional. Um sênior sabe em que camada olhar primeiro e qual métrica confirma a hipótese.

## Escopo

- DNS: resolução, TTL, cache em JVM e no SO
- TCP: handshake, controle de fluxo e congestionamento, retransmissão, TIME_WAIT, portas efêmeras
- TLS 1.2 e 1.3: handshake, certificados, mTLS
- HTTP/1.1, HTTP/2 e HTTP/3; keep-alive e connection pooling
- SO: processos, threads, file descriptors, syscalls, I/O bloqueante vs não bloqueante (epoll), memória virtual

## Fora do escopo

- Implementação de protocolos e tuning avançado de kernel.

## Critérios de domínio

- [ ] Consigo explicar o caminho de uma requisição: DNS → TCP → TLS → HTTP → aplicação
- [ ] Consigo explicar por que um TTL de DNS alto (ou o cache de DNS da JVM) atrasa um failover
- [ ] Consigo diagnosticar esgotamento de portas efêmeras e excesso de TIME_WAIT
- [ ] Consigo comparar HTTP/1.1, HTTP/2 e HTTP/3 e dizer onde cada um resolve head-of-line blocking
- [ ] Consigo explicar o custo do handshake TLS e como connection pooling reduz latência
- [ ] Consigo explicar "too many open files" e como corrigir

## Perguntas de entrevista-alvo

- O que acontece quando você digita uma URL no navegador e aperta Enter?
- Sob carga, seu serviço começa a dar timeout com CPU baixa. O que você investiga?
- Qual a diferença entre HTTP/2 e HTTP/3, e o que é head-of-line blocking?
- Como funciona mTLS entre serviços e o que acontece quando um certificado expira?
