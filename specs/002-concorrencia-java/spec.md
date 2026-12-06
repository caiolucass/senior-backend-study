# Spec 002 — Concorrência em Java

**Status:** rascunho · **Semana:** 2 · **Plano:** [plan.md](plan.md) · **Tarefas:** [tasks.md](tasks.md)

## Objetivo da semana

No fim da semana, eu devo conseguir corrigir race conditions e justificar a ferramenta escolhida.

## Por que importa para um sênior

Bugs de concorrência aparecem só sob carga, em produção, e são caros de reproduzir. Um sênior reconhece o padrão no código e escolhe a ferramenta mais simples que resolve.

## Escopo

- Java Memory Model: happens-before, visibilidade, `volatile`
- `synchronized`, `ReentrantLock`, `ReadWriteLock`, `StampedLock`
- Atomics e CAS
- `java.util.concurrent`: `ConcurrentHashMap`, `BlockingQueue`, `ExecutorService`, `CompletableFuture`
- Deadlock, livelock e starvation; leitura de thread dump
- Dimensionamento de thread pools

## Fora do escopo

- Estruturas lock-free implementadas do zero.
- Virtual threads (ficam para a spec 003).

## Critérios de domínio

- [ ] Consigo corrigir race conditions e justificar a ferramenta escolhida
- [ ] Consigo explicar happens-before e por que `volatile` não resolve check-then-act
- [ ] Consigo escolher entre `synchronized`, `ReentrantLock`, atomics e coleções concorrentes, e justificar
- [ ] Consigo identificar um deadlock num thread dump
- [ ] Consigo dimensionar um pool para trabalho CPU-bound e para I/O-bound
- [ ] Consigo explicar o que acontece com um pool de fila ilimitada num pico de tráfego

## Perguntas de entrevista-alvo

- Qual a diferença entre `volatile` e `synchronized`?
- Como você detectaria e corrigiria um deadlock em produção?
- Por que um contador com `count++` perde incrementos, e quais as formas de corrigir?
- Como você dimensiona um thread pool?
