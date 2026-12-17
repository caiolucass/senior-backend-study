# Plano 008 — Comunicação entre serviços: REST, gRPC, filas, Kafka/SQS

Deriva da [spec.md](spec.md). Sessões de seg a sex, 13:30 às 15:00, no formato da [constituição](../../.specify/memory/constitution.md).

## Abordagem

Do síncrono para o assíncrono: contratos REST e gRPC primeiro, depois filas e logs, e por fim os padrões de arquitetura orientada a eventos e a evolução dos contratos.

## Distribuição por dia

| Dia | Sessão | Tema |
|---|---|---|
| Seg | 01 | REST: design, versionamento e erros; GraphQL (N+1 e custo de consulta) |
| Ter | 02 | gRPC e Protobuf; tempo real: WebSockets, SSE e long polling |
| Qua | 03 | Filas vs logs: SQS e Kafka |
| Qui | 04 | Padrões event-driven, coreografia vs orquestração e evolução de schema |
| Sex | 05 | Casos de falha e perguntas de entrevista: consumer lag crescendo, eventos fora de ordem, breaking change em contrato |

## System design da semana

Na última sessão, 15 minutos antes do registro (casos de falha ou conteúdo e explicação em voz alta encurtam para caber): sistema de notificações (versão curta do caso 03): fila, garantias de entrega e consumidores. O Caio conduz e a IA entrevista, no método da [spec 019](../019-system-design/spec.md), com foco em requisitos, arquitetura e falhas; estimativa só em ordem de grandeza, sem conta.

## Materiais

- *Designing Data-Intensive Applications*: caps. 4 e 11
- Documentação oficial: Apache Kafka (Design); Amazon SQS; gRPC

## Riscos e pontos de atenção

- Usar assíncrono para tudo e perder a visibilidade do fluxo.
- Ignorar a evolução de schema, que é onde integrações quebram em produção.
