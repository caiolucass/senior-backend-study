# Spec 002 — Concorrência em Java

**Status:** aprovada · **Semana:** 2 · **Plano:** [plan.md](plan.md) · **Tarefas:** [tasks.md](tasks.md)

## Objetivo da semana

No fim da semana, eu devo conseguir achar uma race condition no código, dizer qual garantia está faltando (atomicidade ou visibilidade) e justificar a ferramenta mais simples que corrige.

## Por que importa para um sênior

Bugs de concorrência aparecem só sob carga, em produção, e são caros de reproduzir. Um sênior reconhece o padrão no código, escolhe a ferramenta mais simples que resolve e sabe ler um thread dump durante o incidente.

No diagnóstico (spec 000), o erro recorrente foi o mesmo padrão em outra escala: check-then-act no Redis (`SETNX` + `EXPIRE` não atômico, "afinidade de nó" tratada como atomicidade). Esta semana ataca a raiz dentro da JVM, e cada sessão liga o conceito local à versão distribuída do problema.

## Escopo

- Java Memory Model: happens-before, visibilidade, reordenação, `volatile`
- Atomicidade: check-then-act e read-modify-write (`count++`); por que `volatile` não resolve
- `synchronized`, `ReentrantLock` (tryLock, timeout, fairness), `ReadWriteLock`; `StampedLock` só citado
- Atomics e CAS (`AtomicLong`, `LongAdder`, `compareAndSet`), problema ABA citado
- `java.util.concurrent`: `ConcurrentHashMap` (`computeIfAbsent`, `merge`), `BlockingQueue`, `ExecutorService`, `ThreadPoolExecutor` (core, max, fila, política de rejeição)
- `CompletableFuture`: composição, executor padrão (`ForkJoinPool.commonPool`), tratamento de exceção, timeout
- Deadlock, livelock e starvation; leitura de thread dump (`jstack`, `jcmd Thread.print`)
- Dimensionamento de pools: CPU-bound vs. I/O-bound, Little's Law, bulkhead (pool separado por dependência)
- Ponte com o distribuído: check-then-act local vs. no Redis (`SET NX EX`) e no banco (lock otimista, `UPDATE ... WHERE`)

## Fora do escopo

- Estruturas lock-free implementadas do zero.
- Virtual threads e GC (spec 003).
- Locks distribuídos em profundidade (Redlock, fencing tokens): só citados, voltam na 010/011.
- Programação reativa (WebFlux, Reactor).
- Código e laboratórios (constituição, princípio 4). Os exemplos são trechos lidos e discutidos.

## Critérios de domínio

- [ ] Consigo explicar a diferença entre atomicidade e visibilidade com um exemplo de cada
- [ ] Consigo explicar happens-before e por que `volatile` não resolve check-then-act nem `count++`
- [ ] Consigo escolher entre `synchronized`, `ReentrantLock`, atomics/`LongAdder` e `ConcurrentHashMap.compute*`, e justificar
- [ ] Consigo mostrar que o mesmo check-then-act aparece no Redis e no banco, e dizer a correção em cada lugar
- [ ] Consigo identificar um deadlock num thread dump e dizer duas formas de evitar (ordem de locks, `tryLock` com timeout)
- [ ] Consigo dimensionar um pool para trabalho CPU-bound e para I/O-bound, com números
- [ ] Consigo explicar o que acontece com um pool de fila ilimitada num pico de tráfego, e qual configuração eu usaria
- [ ] Consigo explicar por que `CompletableFuture` sem executor próprio pode travar a aplicação
- [ ] Consigo conduzir o system design da semana (reserva de estoque sem vender o mesmo item duas vezes) dizendo requisitos, arquitetura e onde falha

## Perguntas de entrevista-alvo

- Qual a diferença entre `volatile` e `synchronized`?
- Por que um contador com `count++` perde incrementos, e quais as formas de corrigir?
- `ConcurrentHashMap` é thread-safe; então por que este `if (!map.containsKey(k)) map.put(k, v)` está errado?
- Como você detectaria e corrigiria um deadlock em produção?
- Como você dimensiona um thread pool? E se a dependência chamada ficar lenta?
- O que acontece com um `Executors.newFixedThreadPool` quando chega um pico de tráfego?
- Você usa `CompletableFuture.supplyAsync` sem passar executor. Qual o risco?
