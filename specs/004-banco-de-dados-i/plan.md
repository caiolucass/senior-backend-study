# Plano 004 — Banco de dados I: modelagem, índices, planos de execução

Deriva da [spec.md](spec.md). Sessões de seg a sex, 13:30 às 15:00, no formato da [constituição](../../.specify/memory/constitution.md).

## Abordagem

Do modelo para a execução: como os dados são organizados, como os índices funcionam por dentro e como o planner decide. Toda sessão termina com um plano de execução real para ler.

## Distribuição por dia

| Dia | Sessão | Tema |
|---|---|---|
| Seg | 01 | Modelagem relacional, normalização e desnormalização |
| Ter | 02 | Índices: B-tree, compostos, cobertura e parciais |
| Qua | 03 | EXPLAIN ANALYZE, estatísticas e algoritmos de join |
| Qui | 04 | JPA/Hibernate: N+1, fetch e paginação keyset |
| Sex | 05 | Casos de falha e perguntas de entrevista: índice ignorado, N+1 em produção, paginação profunda |

## Materiais

- *Designing Data-Intensive Applications*: caps. 2 e 3
- *Use The Index, Luke* (Markus Winand, gratuito online)
- Documentação oficial: PostgreSQL (Using EXPLAIN, Indexes); Hibernate User Guide (fetching)

## Riscos e pontos de atenção

- Otimizar sem medir antes e depois.
- Criar índice para cada query sem considerar o custo na escrita.
