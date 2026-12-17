# Plano 003 — JVM, GC e virtual threads

Deriva da [spec.md](spec.md). Sessões de seg a sex, 13:30 às 15:00, no formato da [constituição](../../.specify/memory/constitution.md).

## Abordagem

Começar pela memória e pelo ciclo de vida dos objetos, passar pelos coletores e pelo diagnóstico, e fechar com virtual threads como decisão de arquitetura, não de moda.

## Distribuição por dia

| Dia | Sessão | Tema |
|---|---|---|
| Seg | 01 | Memória da JVM, JIT e warm-up |
| Ter | 02 | Coletores (G1, ZGC, Parallel) e leitura de logs de GC |
| Qua | 03 | Diagnóstico: JFR, jcmd, heap dump e memory leak |
| Qui | 04 | Virtual threads: modelo, pinning e uso no Spring |
| Sex | 05 | Casos de falha e perguntas de entrevista: pausas longas de GC, leak, OOMKilled em contêiner |

## System design da semana

Na última sessão, 15 minutos antes do registro (casos de falha ou conteúdo e explicação em voz alta encurtam para caber): API de cotação com p99 baixo: pausas de GC, tamanho de heap no contêiner e virtual threads. O Caio conduz e a IA entrevista, no método da [spec 019](../019-system-design/spec.md), com foco em requisitos, arquitetura e falhas; estimativa só em ordem de grandeza, sem conta.

## Materiais

- Documentação oficial: HotSpot Garbage Collection Tuning Guide; JEP 444 (Virtual Threads); Spring Boot e virtual threads
- JDK Flight Recorder e JDK Mission Control

## Riscos e pontos de atenção

- Decorar flags de JVM sem entender o trade-off.
- Tratar virtual threads como solução para código CPU-bound.
