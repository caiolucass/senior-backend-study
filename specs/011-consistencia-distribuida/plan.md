# Plano 011 — Consistência distribuída: CAP, sagas, transactional outbox, CDC

Deriva da [spec.md](spec.md). Sessões de seg a sex, 13:30 às 15:00, no formato da [constituição](../../.specify/memory/constitution.md).

## Abordagem

Da teoria para os padrões: entender o que é possível garantir (CAP, modelos, consenso) e depois os padrões práticos que dão consistência suficiente sem transação distribuída.

## Distribuição por dia

| Dia | Sessão | Tema |
|---|---|---|
| Seg | 01 | CAP, PACELC e modelos de consistência |
| Ter | 02 | Consenso (Raft) em alto nível |
| Qua | 03 | Dual write, transactional outbox e CDC; CQRS e event sourcing |
| Qui | 04 | Sagas, compensação e 2PC |
| Sex | 05 | Casos de falha e perguntas de entrevista: evento publicado sem commit, saga sem compensação, split brain |

## System design da semana

Na última sessão, 15 minutos antes do registro (casos de falha ou conteúdo e explicação em voz alta encurtam para caber): pedido, pagamento e estoque em serviços separados: saga, transactional outbox e CDC. O Caio conduz e a IA entrevista, no método da [spec 019](../019-system-design/spec.md), com foco em requisitos, arquitetura e falhas; estimativa só em ordem de grandeza, sem conta.

## Materiais

- *Designing Data-Intensive Applications*: caps. 9 e 11
- microservices.io: padrões Saga e Transactional Outbox
- Documentação oficial: Debezium

## Riscos e pontos de atenção

- Repetir "CAP: escolha 2 de 3", que é a resposta que entrevistador sênior derruba.
- Desenhar saga sem pensar na compensação que também falha.
