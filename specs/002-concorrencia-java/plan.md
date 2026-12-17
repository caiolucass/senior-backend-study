# Plano 002 — Concorrência em Java

Deriva da [spec.md](spec.md). Sessões de seg a qui, 13:30 às 15:00, no formato da [constituição](../../.specify/memory/constitution.md).

## Abordagem

Do problema para a ferramenta: primeiro entender por que o bug acontece (visibilidade e atomicidade), depois cada ferramenta como resposta a um tipo de problema, terminando em pools, composição assíncrona e diagnóstico em produção.

Ajustes vindos do diagnóstico e das sessões de reforço:

- **Ponte com o distribuído:** cada sessão fecha com "onde esse mesmo bug aparece fora da JVM" (Redis, banco, consumidor de fila). É a lacuna de `SET NX EX` e check-then-act vista de outro ângulo.
- **Cobrar a garantia, não o termo:** para cada ferramenta, dizer o que ela garante (atomicidade, visibilidade, ordem) e o que não garante.
- **Estimativa:** o drill de req/s segue pausado a pedido do Caio (2026-12-09). Só entra a conta de dimensionamento de pool, que é conteúdo da semana.
- **Semana de 4 sessões:** sexta, 25/12, é Natal. O formato de sexta (casos de falha, perguntas de entrevista e história comportamental) passa para a quinta, 24/12.

## Distribuição por dia

Semana de 21 a 24/12/2026 (25/12 feriado).

| Dia | Sessão | Tema |
|---|---|---|
| Seg | 01 | Java Memory Model: atomicidade vs. visibilidade, happens-before e volatile |
| Ter | 02 | synchronized, ReentrantLock, atomics (CAS) e deadlock |
| Qua | 03 | Executors, filas, CompletableFuture e dimensionamento de pools |
| Qui | 04 | Casos de falha, perguntas de entrevista e história comportamental 2 |

## Conteúdo por sessão

- **01:** as duas garantias que faltam num bug de concorrência (atomicidade e visibilidade); cache de CPU e reordenação em linguagem simples; regras de happens-before (lock, `volatile`, start/join de thread); flag `volatile boolean running` (resolve) vs. `count++` e check-then-act (não resolve); publicação segura e imutabilidade. Ponte: `SETNX` + `EXPIRE` é o mesmo check-then-act.
- **02:** `synchronized` (monitor, reentrância, o que ele garante: exclusão mútua + visibilidade); `ReentrantLock` (`tryLock` com timeout, fairness, `Condition`); `ReadWriteLock`; CAS, `AtomicLong`, `LongAdder` sob contenção, ABA citado; `ConcurrentHashMap.computeIfAbsent`/`merge` vs. `containsKey` + `put`; deadlock (4 condições, ordem de locks, `tryLock`) e como ele aparece num thread dump. Ponte: lock otimista no banco (`UPDATE ... WHERE version = ?`) como CAS.
- **03:** `ThreadPoolExecutor` por dentro (core, max, fila, quando cria thread nova, política de rejeição); por que `newFixedThreadPool` com fila ilimitada vira memória cheia e latência alta num pico; `CallerRunsPolicy` como backpressure; dimensionamento CPU-bound (≈ núcleos) e I/O-bound (Little's Law: vazão × tempo de espera); bulkhead por dependência; `CompletableFuture` (`thenCompose`, `thenCombine`, `allOf`, `exceptionally`, `orTimeout`) e o risco do `commonPool`. Ponte: pool do Tomcat (semana 1) e pool de conexões do banco (HikariCP) como o mesmo problema.
- **04:** cinco casos para diagnosticar: contador de métrica perdendo incrementos, cadastro duplicado por check-then-act, deadlock entre dois serviços internos (thread dump dado), pool com fila ilimitada e OOM num pico, `CompletableFuture` no `commonPool` travando chamadas não relacionadas. Para cada um: hipótese, evidência (métrica ou thread dump), correção. Depois, história 2: incidente de sessões (TTL de 24h, cache auxiliar), versão única com números consistentes, 3 min.

## System design da semana

Na última sessão, 15 minutos antes do registro (casos de falha ou conteúdo e explicação em voz alta encurtam para caber): reserva de estoque sem vender o mesmo item duas vezes: check-then-act, lock otimista e SET NX EX. O Caio conduz e a IA entrevista, no método da [spec 019](../019-system-design/spec.md), com foco em requisitos, arquitetura e falhas; estimativa só em ordem de grandeza, sem conta.

## Materiais

- *Java Concurrency in Practice* (Brian Goetz): cap. 2 (thread safety), 3 (compartilhamento de objetos), 5 (blocos de construção), 8 (thread pools), 10 (deadlock) e 16 (Java Memory Model)
- *Designing Data-Intensive Applications*: cap. 7, seções "Preventing Lost Updates" e "Write Skew" (a ponte com o banco)
- *Site Reliability Engineering* (Google): cap. 22, "Addressing Cascading Failures" (pools saturados e filas)
- Documentação oficial: Javadoc de `java.util.concurrent` (resumo do pacote, "Memory Consistency Properties"), `ThreadPoolExecutor`, `CompletableFuture`; JLS cap. 17 (Threads and Locks); `jcmd` e `jstack`
- Redis: documentação do comando `SET` (opções `NX`, `EX`)

## Riscos e pontos de atenção

- Confundir atomicidade com visibilidade. Corrigir na hora, sempre pedindo "qual das duas falta aqui?".
- Saber as APIs sem saber ler um thread dump, que é o que se usa num incidente. A sessão 02 tem um dump real para ler.
- Semana curta e com feriado: a sessão 03 é densa. Se atrasar, `CompletableFuture` fica em composição + executor próprio + timeout, e o resto vai para a revisão da 003.
- Detalhes de baixo nível (barreiras de memória, cache line) podem parecer profundos demais para entrevista. Tratar como extra; o obrigatório é a garantia.
