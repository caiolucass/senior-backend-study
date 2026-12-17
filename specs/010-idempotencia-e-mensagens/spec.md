# Spec 010 — Idempotência e entrega de mensagens

**Status:** rascunho · **Semana:** 10 · **Plano:** [plan.md](plan.md) · **Tarefas:** [tasks.md](tasks.md)

## Objetivo da semana

No fim da semana, eu devo conseguir garantir que uma operação não execute duas vezes.

## Por que importa para um sênior

Com retries e mensageria at-least-once, duplicidade é certa. Um sênior desenha operações idempotentes para que a duplicidade não vire cobrança dupla ou estoque errado.

## Escopo

- Garantias de entrega: at-most-once, at-least-once, exactly-once (e o que é possível de fato)
- Chaves de idempotência em APIs
- Deduplicação em consumidores
- DLQ, poison messages e reprocessamento
- Mensagens fora de ordem e reentregas
- Kafka: producer idempotente e transações
- Backpressure: filas limitadas, consumer lag, pausar o consumo e descartar carga

## Fora do escopo

- Consistência entre serviços com sagas e outbox (fica para a spec 011).

## Critérios de domínio

- [ ] Consigo garantir que uma operação não execute duas vezes
- [ ] Consigo implementar chave de idempotência numa API de pagamento
- [ ] Consigo tornar idempotente um consumidor at-least-once
- [ ] Consigo explicar por que exactly-once de ponta a ponta é difícil
- [ ] Consigo tratar poison messages com DLQ e reprocessamento
- [ ] Consigo lidar com mensagens fora de ordem
- [ ] Consigo conduzir o system design da semana (processamento de webhooks de pagamento sem duplicar) dizendo requisitos, arquitetura e onde falha

## Perguntas de entrevista-alvo

- O cliente fez retry de um pagamento. Como você evita a cobrança dupla?
- O Kafka garante exactly-once?
- O que você faz com uma mensagem que sempre falha?
- Como deduplicar sem guardar uma tabela infinita?
