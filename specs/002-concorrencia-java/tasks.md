# Tarefas 002 — Concorrência em Java

Deriva do [plan.md](plan.md). Marcadores: `[ ]` a fazer · `[~]` em andamento · `[x]` feito (com data, ex.: `[x] 2026-12-07`).

Semana de 4 sessões (25/12 é feriado). O drill diário de estimativa segue pausado a pedido do Caio.

## Sessão 01 — Java Memory Model: atomicidade vs. visibilidade, happens-before e volatile

- [ ] T001 Revisão ativa da semana 1: caminho da requisição e o que acontece quando as 200 threads do Tomcat estão ocupadas (10 min)
- [ ] T002 Conteúdo: atomicidade vs. visibilidade; reordenação e cache de CPU; regras de happens-before; `volatile` resolve flag, não resolve `count++` nem check-then-act; publicação segura; ponte com `SETNX` + `EXPIRE` (45 min)
- [ ] T003 Explicação em voz alta: "diferença entre `volatile` e `synchronized`" e "por que `count++` perde incrementos" (15 min)
- [ ] T004 Quiz da sessão (10 min)
- [ ] T005 Registro: notas, quiz, lacunas e commit (10 min)

## Sessão 02 — synchronized, ReentrantLock, atomics (CAS) e deadlock

- [ ] T006 Revisão ativa: atomicidade vs. visibilidade e happens-before, com um trecho de código para dizer qual garantia falta (10 min)
- [ ] T007 Conteúdo: `synchronized` e o que garante; `ReentrantLock` (`tryLock`, timeout, fairness); `ReadWriteLock`; CAS, `AtomicLong` vs. `LongAdder`; `ConcurrentHashMap.computeIfAbsent`/`merge`; deadlock e leitura de thread dump; ponte com lock otimista no banco (45 min)
- [ ] T008 Explicação em voz alta: "`ConcurrentHashMap` é thread-safe, por que este `containsKey` + `put` está errado?" e "como você acha um deadlock em produção?" (15 min)
- [ ] T009 Quiz da sessão (10 min)
- [ ] T010 Registro: notas, quiz, lacunas e commit (10 min)

## Sessão 03 — Executors, filas, CompletableFuture e dimensionamento de pools

- [ ] T011 Revisão ativa: escolher a ferramenta para três trechos (flag, contador sob contenção, cache por chave) e dizer o que ela garante (10 min)
- [ ] T012 Conteúdo: `ThreadPoolExecutor` (core, max, fila, rejeição); fila ilimitada num pico; `CallerRunsPolicy` como backpressure; dimensionamento CPU-bound vs. I/O-bound com Little's Law; bulkhead; `CompletableFuture` (composição, `exceptionally`, `orTimeout`) e o risco do `commonPool`; ponte com Tomcat e HikariCP (45 min)
- [ ] T013 Explicação em voz alta: "como você dimensiona um pool que chama uma API de 200 ms a 100 req/s?" e "o que acontece com `newFixedThreadPool` num pico?" (15 min)
- [ ] T014 Quiz da sessão (10 min)
- [ ] T015 Registro: notas, quiz, lacunas e commit (10 min)

## Sessão 04 — Casos de falha, perguntas de entrevista e história comportamental 2

- [ ] T016 Revisão ativa: revisão rápida das sessões 01 a 03 (10 min)
- [ ] T017 Casos de falha: contador perdendo incrementos, cadastro duplicado por check-then-act, deadlock com thread dump, pool com fila ilimitada e OOM, `CompletableFuture` no `commonPool`. Para cada um: hipótese, evidência, correção (20 min)
- [ ] T018 História comportamental 2: incidente de sessões (TTL de 24h, cache auxiliar), versão única com números consistentes, situação → dados → decisão → resultado, em 3 min. Salvar em `specs/017-comportamental-e-lideranca/historias/02-incidente-sessoes.md` (15 min)
- [ ] T019 Explicação em voz alta: simulação curta com as perguntas de entrevista-alvo da spec (10 min)
- [ ] T020 Quiz da semana: até 10 perguntas misturando as quatro sessões (10 min)
- [ ] T020a System design da semana (15 min): reserva de estoque sem vender o mesmo item duas vezes: check-then-act, lock otimista e SET NX EX. O Caio conduz no método da spec 019, focando em requisitos, arquitetura e falhas; estimativa só em ordem de grandeza, sem conta.
- [ ] T021 Registro: notas, quiz, lacunas, critérios de domínio da spec, status "concluída" e commit (10 min)

## Saídas

Geradas pela skill `encerrar-sessao`.

| Sessão | Notas | Quiz |
|---|---|---|
| 01 | [notas/sessao-01.md](notas/sessao-01.md) | [quizzes/sessao-01.md](quizzes/sessao-01.md) |
| 02 | [notas/sessao-02.md](notas/sessao-02.md) | [quizzes/sessao-02.md](quizzes/sessao-02.md) |
| 03 | [notas/sessao-03.md](notas/sessao-03.md) | [quizzes/sessao-03.md](quizzes/sessao-03.md) |
| 04 | [notas/sessao-04.md](notas/sessao-04.md) | [quizzes/sessao-04.md](quizzes/sessao-04.md) |
| 04 | História: [02-incidente-sessoes.md](../017-comportamental-e-lideranca/historias/02-incidente-sessoes.md) | — |
