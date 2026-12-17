# Spec 004 — Banco de dados I: modelagem, índices, planos de execução

**Status:** rascunho · **Semana:** 4 · **Plano:** [plan.md](plan.md) · **Tarefas:** [tasks.md](tasks.md)

## Objetivo da semana

No fim da semana, eu devo conseguir otimizar uma query lenta com `EXPLAIN ANALYZE`.

## Por que importa para um sênior

O banco é o gargalo mais comum de um backend. Um sênior mede antes de otimizar, lê o plano de execução e sabe quando um índice ajuda e quando atrapalha.

## Escopo

- Modelagem relacional, normalização e desnormalização consciente
- Índices: B-tree, compostos, de cobertura, parciais, GIN
- Planos de execução: seq scan, index scan, index-only scan; nested loop, hash join, merge join
- Estatísticas e estimativa de cardinalidade
- Paginação por offset vs keyset
- JPA/Hibernate: N+1, estratégias de fetch

## Fora do escopo

- Transações, isolamento e replicação (ficam para a spec 005).

## Critérios de domínio

- [ ] Consigo otimizar uma query lenta com `EXPLAIN ANALYZE`
- [ ] Consigo ler um `EXPLAIN ANALYZE` e apontar o nó mais caro
- [ ] Consigo escolher a ordem das colunas de um índice composto
- [ ] Consigo explicar por que o planner ignora um índice
- [ ] Consigo identificar e corrigir N+1 no Hibernate
- [ ] Consigo trocar paginação por offset por keyset e explicar o ganho
- [ ] Consigo conduzir o system design da semana (encurtador de URL (versão curta do caso 01)) dizendo requisitos, arquitetura e onde falha

## Perguntas de entrevista-alvo

- Uma query ficou lenta em produção. Como você investiga?
- Quando um índice piora a performance?
- Como você evita N+1 com JPA?
- Por que `OFFSET 100000` é lento e qual a alternativa?
