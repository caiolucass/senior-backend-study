# Spec 005 — Banco de dados II: transações, isolamento, replicação, sharding, NoSQL

**Status:** rascunho · **Semana:** 5 · **Plano:** [plan.md](plan.md) · **Tarefas:** [tasks.md](tasks.md)

## Objetivo da semana

No fim da semana, eu devo conseguir escolher o banco e o isolamento certos para um caso.

## Por que importa para um sênior

Dinheiro cobrado duas vezes, estoque negativo e leituras desatualizadas vêm de isolamento errado ou de réplicas atrasadas. Um sênior sabe que garantia cada configuração dá.

## Escopo

- ACID e níveis de isolamento; anomalias: dirty read, non-repeatable read, phantom, lost update, write skew
- MVCC
- Lock pessimista (`SELECT ... FOR UPDATE`) vs otimista (`@Version`)
- Replicação: líder-seguidor, multi-líder, leaderless; lag de réplica e read-your-writes
- Particionamento e sharding: escolha de chave, hot partitions, rebalanceamento
- NoSQL: chave-valor, documento, colunar (DynamoDB, MongoDB, Cassandra) e quando usar
- Quórum (W + R > N) e eleição de líder: como a replicação decide quem escreve e quando a leitura é consistente

## Fora do escopo

- Consenso e transações distribuídas entre serviços (ficam para a spec 011).

## Critérios de domínio

- [ ] Consigo escolher o banco e o isolamento certos para um caso
- [ ] Consigo explicar write skew e qual isolamento evita
- [ ] Consigo escolher entre lock otimista e pessimista para um caso
- [ ] Consigo explicar os efeitos do lag de réplica e como garantir read-your-writes
- [ ] Consigo escolher uma chave de partição e apontar risco de hot partition
- [ ] Consigo justificar PostgreSQL vs DynamoDB num caso concreto
- [ ] Consigo conduzir o system design da semana (carteira com saldo) dizendo requisitos, arquitetura e onde falha

## Perguntas de entrevista-alvo

- Qual a diferença entre Read Committed e Repeatable Read no PostgreSQL?
- Como você evita vender o mesmo ingresso duas vezes?
- Uma leitura na réplica retorna um dado antigo logo depois da escrita. O que fazer?
- Quando você escolheria DynamoDB em vez de PostgreSQL?
