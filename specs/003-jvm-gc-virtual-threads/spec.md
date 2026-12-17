# Spec 003 — JVM, GC e virtual threads

**Status:** rascunho · **Semana:** 3 · **Plano:** [plan.md](plan.md) · **Tarefas:** [tasks.md](tasks.md)

## Objetivo da semana

No fim da semana, eu devo conseguir decidir quando usar virtual threads e diagnosticar pausas de GC.

## Por que importa para um sênior

Picos de p99, consumo de memória e pods mortos por OOMKilled muitas vezes vêm da JVM. Um sênior lê um log de GC e sabe se virtual threads vão ajudar ou atrapalhar.

## Escopo

- Memória da JVM: heap, metaspace, stacks, off-heap
- JIT e warm-up
- Coletores: G1, ZGC e Parallel; trade-off entre throughput e latência
- Diagnóstico: logs de GC, JFR, `jcmd`, heap dump
- Virtual threads (Java 21): modelo, pinning, uso com Spring
- JVM em contêiner: limites de memória, `MaxRAMPercentage`, OOMKilled

## Fora do escopo

- Internals de implementação dos coletores.

## Critérios de domínio

- [ ] Consigo decidir quando usar virtual threads e diagnosticar pausas de GC
- [ ] Consigo ler um log de GC e dizer se a pausa vem de alocação, promoção ou heap pequeno
- [ ] Consigo escolher entre G1 e ZGC para um serviço sensível a p99
- [ ] Consigo explicar pinning em virtual threads e como evitar
- [ ] Consigo explicar por que um pod é morto com OOMKilled sem lançar `OutOfMemoryError`
- [ ] Consigo investigar um memory leak a partir de um heap dump
- [ ] Consigo conduzir o system design da semana (API de cotação com p99 baixo) dizendo requisitos, arquitetura e onde falha

## Perguntas de entrevista-alvo

- Quando virtual threads não ajudam?
- Seu p99 tem picos a cada poucos minutos. Como você investiga?
- Qual a diferença entre `OutOfMemoryError` e OOMKilled?
- Como você dimensiona o heap de uma aplicação Java num pod Kubernetes?
