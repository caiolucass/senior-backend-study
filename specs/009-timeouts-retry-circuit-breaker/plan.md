# Plano 009 — Timeouts, retry, backoff, jitter, circuit breaker

Deriva da [spec.md](spec.md). Sessões de seg a sex, 13:30 às 15:00, no formato da [constituição](../../.specify/memory/constitution.md).

## Abordagem

Construir as defesas em camadas: timeout limita a espera, retry recupera falhas transitórias, circuit breaker e bulkhead contêm falhas persistentes, e load shedding protege o próprio serviço.

## Distribuição por dia

| Dia | Sessão | Tema |
|---|---|---|
| Seg | 01 | Timeouts e propagação de deadline |
| Ter | 02 | Retry, backoff exponencial, jitter e retry budget |
| Qua | 03 | Circuit breaker e bulkhead |
| Qui | 04 | Rate limiting, load shedding, fallback e Resilience4j |
| Sex | 05 | Casos de falha e perguntas de entrevista: retry storm, pool esgotado por dependência lenta, falha em cascata |

## Materiais

- *Release It!* (Michael Nygard): padrões de estabilidade
- Amazon Builders' Library: "Timeouts, retries, and backoff with jitter"
- Documentação oficial: Resilience4j

## Riscos e pontos de atenção

- Retry em todas as camadas, multiplicando a carga.
- Timeouts maiores que o do chamador, que não protegem nada.
