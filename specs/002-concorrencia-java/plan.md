# Plano 002 — Concorrência em Java

Deriva da [spec.md](spec.md). Sessões de seg a sex, 13:30 às 15:00, no formato da [constituição](../../.specify/memory/constitution.md).

## Abordagem

Do modelo de memória para as ferramentas: primeiro entender por que o bug acontece (visibilidade e atomicidade), depois cada ferramenta como resposta a um tipo de problema, terminando em pools e composição assíncrona.

## Distribuição por dia

| Dia | Sessão | Tema |
|---|---|---|
| Seg | 01 | Java Memory Model: visibilidade, happens-before e volatile |
| Ter | 02 | synchronized, locks e atomics (CAS) |
| Qua | 03 | java.util.concurrent: coleções concorrentes, filas e executors |
| Qui | 04 | CompletableFuture, composição assíncrona e dimensionamento de pools |
| Sex | 05 | Casos de falha e perguntas de entrevista: deadlock, pool saturado com fila ilimitada, contador perdido |

## Materiais

- *Java Concurrency in Practice* (Brian Goetz): caps. 2, 3, 5, 8 e 10
- Documentação oficial: Javadoc de `java.util.concurrent`, JLS cap. 17 (Threads and Locks)

## Riscos e pontos de atenção

- Confundir atomicidade com visibilidade.
- Saber as APIs sem saber ler um thread dump, que é o que se usa num incidente.
