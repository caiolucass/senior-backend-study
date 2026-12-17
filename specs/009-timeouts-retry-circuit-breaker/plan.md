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

## System design da semana

Na última sessão, 15 minutos antes do registro (casos de falha ou conteúdo e explicação em voz alta encurtam para caber): integração com provedor de pagamento lento: timeouts, retry com backoff e jitter, circuit breaker. O Caio conduz e a IA entrevista, no método da [spec 019](../019-system-design/spec.md), com foco em requisitos, arquitetura e falhas; estimativa só em ordem de grandeza, sem conta.

## Materiais

- *Release It!* (Michael Nygard): padrões de estabilidade
- Amazon Builders' Library: "Timeouts, retries, and backoff with jitter"
- Documentação oficial: Resilience4j

## Riscos e pontos de atenção

- Retry em todas as camadas, multiplicando a carga.
- Timeouts maiores que o do chamador, que não protegem nada.
