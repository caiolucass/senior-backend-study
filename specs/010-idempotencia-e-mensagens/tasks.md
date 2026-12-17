# Tarefas 010 — Idempotência e entrega de mensagens

Deriva do [plan.md](plan.md). Marcadores: `[ ]` a fazer · `[~]` em andamento · `[x]` feito (com data, ex.: `[x] 2026-12-07`).

## Sessão 01 — Garantias de entrega: at-most-once, at-least-once, exactly-once

- [ ] T001 Revisão ativa da sessão anterior (10 min)
- [ ] T002 Conteúdo: Garantias de entrega: at-most-once, at-least-once, exactly-once (45 min)
- [ ] T003 Explicação em voz alta, com perguntas de entrevistador (15 min)
- [ ] T004 Quiz da sessão (10 min)
- [ ] T005 Registro: notas, quiz, lacunas e commit (10 min)

## Sessão 02 — Idempotência em APIs e chaves de idempotência

- [ ] T006 Revisão ativa da sessão anterior (10 min)
- [ ] T007 Conteúdo: Idempotência em APIs e chaves de idempotência (45 min)
- [ ] T008 Explicação em voz alta, com perguntas de entrevistador (15 min)
- [ ] T009 Quiz da sessão (10 min)
- [ ] T010 Registro: notas, quiz, lacunas e commit (10 min)

## Sessão 03 — Consumidores idempotentes e deduplicação

- [ ] T011 Revisão ativa da sessão anterior (10 min)
- [ ] T012 Conteúdo: Consumidores idempotentes e deduplicação (45 min)
- [ ] T013 Explicação em voz alta, com perguntas de entrevistador (15 min)
- [ ] T014 Quiz da sessão (10 min)
- [ ] T015 Registro: notas, quiz, lacunas e commit (10 min)

## Sessão 04 — DLQ, poison messages, ordem e exactly-once no Kafka; backpressure e consumer lag

- [ ] T016 Revisão ativa da sessão anterior (10 min)
- [ ] T017 Conteúdo: DLQ, poison messages, ordem e exactly-once no Kafka; backpressure e consumer lag (45 min)
- [ ] T018 Explicação em voz alta, com perguntas de entrevistador (15 min)
- [ ] T019 Quiz da sessão (10 min)
- [ ] T020 Registro: notas, quiz, lacunas e commit (10 min)

## Sessão 05 — Casos de falha e perguntas de entrevista: cobrança dupla, poison message travando a partição, reprocessamento duplicado

- [ ] T021 Revisão ativa da sessão anterior (10 min)
- [ ] T022 Conteúdo: Casos de falha e perguntas de entrevista: cobrança dupla, poison message travando a partição, reprocessamento duplicado (35 min)
- [ ] T023 Explicação em voz alta, com perguntas de entrevistador (10 min)
- [ ] T024 Quiz da sessão (10 min)
- [ ] T024a System design da semana (15 min): processamento de webhooks de pagamento sem duplicar: chave de idempotência e consumidor idempotente. O Caio conduz no método da spec 019, focando em requisitos, arquitetura e falhas; estimativa só em ordem de grandeza, sem conta.
- [ ] T025 Registro: notas, quiz, lacunas e commit (10 min)

## Saídas

Geradas pela skill `encerrar-sessao`.

| Sessão | Notas | Quiz |
|---|---|---|
| 01 | [notas/sessao-01.md](notas/sessao-01.md) | [quizzes/sessao-01.md](quizzes/sessao-01.md) |
| 02 | [notas/sessao-02.md](notas/sessao-02.md) | [quizzes/sessao-02.md](quizzes/sessao-02.md) |
| 03 | [notas/sessao-03.md](notas/sessao-03.md) | [quizzes/sessao-03.md](quizzes/sessao-03.md) |
| 04 | [notas/sessao-04.md](notas/sessao-04.md) | [quizzes/sessao-04.md](quizzes/sessao-04.md) |
| 05 | [notas/sessao-05.md](notas/sessao-05.md) | [quizzes/sessao-05.md](quizzes/sessao-05.md) |
