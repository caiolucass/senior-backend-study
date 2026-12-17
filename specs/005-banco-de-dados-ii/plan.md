# Plano 005 — Banco de dados II: transações, isolamento, replicação, sharding, NoSQL

Deriva da [spec.md](spec.md). Sessões de seg a sex, 13:30 às 15:00, no formato da [constituição](../../.specify/memory/constitution.md).

## Abordagem

Primeiro as garantias dentro de um nó (transações e isolamento), depois o que muda quando os dados se espalham (replicação e particionamento), e por fim os modelos NoSQL como trade-offs dessas garantias.

## Distribuição por dia

| Dia | Sessão | Tema |
|---|---|---|
| Seg | 01 | Transações, níveis de isolamento e anomalias |
| Ter | 02 | MVCC e locks otimista e pessimista |
| Qua | 03 | Replicação e lag de réplica; quórum (W + R > N) e eleição de líder |
| Qui | 04 | Particionamento, sharding e modelos NoSQL |
| Sex | 05 | Casos de falha e perguntas de entrevista: venda dupla, leitura desatualizada em réplica, hot partition |

## System design da semana

Na última sessão, 15 minutos antes do registro (casos de falha ou conteúdo e explicação em voz alta encurtam para caber): carteira com saldo: transação e isolamento, leitura em réplica e o que muda com sharding. O Caio conduz e a IA entrevista, no método da [spec 019](../019-system-design/spec.md), com foco em requisitos, arquitetura e falhas; estimativa só em ordem de grandeza, sem conta.

## Materiais

- *Designing Data-Intensive Applications*: caps. 5, 6 e 7
- Documentação oficial: PostgreSQL (Transaction Isolation, Explicit Locking); Amazon DynamoDB best practices

## Riscos e pontos de atenção

- Decorar a tabela de anomalias sem saber reproduzir um exemplo.
- Escolher NoSQL por moda e não pelo padrão de acesso.
