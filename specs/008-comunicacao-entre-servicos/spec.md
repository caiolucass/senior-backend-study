# Spec 008 — Comunicação entre serviços: REST, gRPC, filas, Kafka/SQS

**Status:** rascunho · **Semana:** 8 · **Plano:** [plan.md](plan.md) · **Tarefas:** [tasks.md](tasks.md)

## Objetivo da semana

No fim da semana, eu devo conseguir escolher entre síncrono e assíncrono e justificar.

## Por que importa para um sênior

A forma como os serviços conversam define acoplamento, latência e o que acontece quando um deles cai. Um sênior escolhe o estilo de integração pelo requisito, não pelo hábito.

## Escopo

- REST: design de recursos, versionamento, códigos de erro
- gRPC e Protobuf
- Filas (SQS) vs logs (Kafka)
- Kafka: partições, consumer groups, offsets, ordenação, consumer lag
- Padrões: request-reply, pub/sub, event-driven; coreografia vs orquestração
- Contratos e evolução de schema
- GraphQL: quando faz sentido frente a REST, problema N+1 e limite de custo de consulta
- Tempo real: WebSockets, SSE e long polling; conexões longas atrás do load balancer

## Fora do escopo

- Garantias de entrega e idempotência (ficam para a spec 010).

## Critérios de domínio

- [ ] Consigo escolher entre síncrono e assíncrono e justificar
- [ ] Consigo justificar síncrono vs assíncrono para um fluxo de negócio
- [ ] Consigo comparar SQS e Kafka e escolher para um caso
- [ ] Consigo explicar ordenação e paralelismo por partição no Kafka
- [ ] Consigo versionar uma API sem quebrar clientes
- [ ] Consigo explicar consumer lag e como reagir
- [ ] Consigo conduzir o system design da semana (sistema de notificações (versão curta do caso 03)) dizendo requisitos, arquitetura e onde falha

## Perguntas de entrevista-alvo

- Quando usar gRPC em vez de REST?
- SQS ou Kafka? Por quê?
- Como garantir a ordem dos eventos de um mesmo pedido?
- Como você evolui o schema de um evento sem quebrar consumidores?
