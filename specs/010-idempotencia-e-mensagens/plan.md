# Plano 010 — Idempotência e entrega de mensagens

Deriva da [spec.md](spec.md). Sessões de seg a sex, 13:30 às 15:00, no formato da [constituição](../../.specify/memory/constitution.md).

## Abordagem

Partir das garantias reais de entrega, mostrar que a duplicidade é inevitável e construir a idempotência nos dois lados: na API que recebe e no consumidor que processa.

## Distribuição por dia

| Dia | Sessão | Tema |
|---|---|---|
| Seg | 01 | Garantias de entrega: at-most-once, at-least-once, exactly-once |
| Ter | 02 | Idempotência em APIs e chaves de idempotência |
| Qua | 03 | Consumidores idempotentes e deduplicação |
| Qui | 04 | DLQ, poison messages, ordem e exactly-once no Kafka; backpressure e consumer lag |
| Sex | 05 | Casos de falha e perguntas de entrevista: cobrança dupla, poison message travando a partição, reprocessamento duplicado |

## System design da semana

Na última sessão, 15 minutos antes do registro (casos de falha ou conteúdo e explicação em voz alta encurtam para caber): processamento de webhooks de pagamento sem duplicar: chave de idempotência e consumidor idempotente. O Caio conduz e a IA entrevista, no método da [spec 019](../019-system-design/spec.md), com foco em requisitos, arquitetura e falhas; estimativa só em ordem de grandeza, sem conta.

## Materiais

- *Designing Data-Intensive Applications*: cap. 11
- Amazon Builders' Library: "Making retries safe with idempotent APIs"
- Documentação oficial: Stripe (Idempotent requests); Apache Kafka (exactly-once semantics)

## Riscos e pontos de atenção

- Acreditar que a infraestrutura resolve exactly-once sozinha.
- Esquecer a janela de deduplicação e o custo de armazenar chaves.
