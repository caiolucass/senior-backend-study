# Tarefas 019 — System design

Deriva do [plan.md](plan.md). Marcadores: `[ ]` a fazer · `[~]` em andamento · `[x]` feito (com data, ex.: `[x] 2026-12-07`).

## Caso 00 — Revisão integradora: checkout de e-commerce (pedido do Caio, 2026-12-17; é o system design da semana 1, tarefa T025a da spec 001)

- [~] T000a Enunciado, requisitos funcionais e não funcionais
- [ ] T000b Estimativas só em ordem de grandeza: o que satura com 10x (sem conta)
- [ ] T000c API, modelo de dados e arquitetura de alto nível
- [ ] T000d Aprofundamento (cobrança única, chamada ao provedor lento, eventos para estoque e e-mail), falhas, trade-offs e observabilidade
- [ ] T000e Avaliação de 1 a 5, registro em `casos/00-checkout.md` com diagrama em Mermaid, lacunas e commit

## Caso 01 — Encurtador de URL

- [ ] T001 Enunciado, requisitos funcionais e não funcionais
- [ ] T002 Estimativas: QPS médio e de pico, storage, banda
- [ ] T003 API, modelo de dados e arquitetura de alto nível
- [ ] T004 Aprofundamento, falhas, gargalos, trade-offs e observabilidade
- [ ] T005 Avaliação de 1 a 5, registro do caso, lacunas e commit

## Caso 02 — Rate limiter distribuído

- [ ] T006 Enunciado, requisitos funcionais e não funcionais
- [ ] T007 Estimativas: QPS médio e de pico, storage, banda
- [ ] T008 API, modelo de dados e arquitetura de alto nível
- [ ] T009 Aprofundamento, falhas, gargalos, trade-offs e observabilidade
- [ ] T010 Avaliação de 1 a 5, registro do caso, lacunas e commit

## Caso 03 — Sistema de notificações

- [ ] T011 Enunciado, requisitos funcionais e não funcionais
- [ ] T012 Estimativas: QPS médio e de pico, storage, banda
- [ ] T013 API, modelo de dados e arquitetura de alto nível
- [ ] T014 Aprofundamento, falhas, gargalos, trade-offs e observabilidade
- [ ] T015 Avaliação de 1 a 5, registro do caso, lacunas e commit

## Caso 04 — Fila de jobs / scheduler

- [ ] T016 Enunciado, requisitos funcionais e não funcionais
- [ ] T017 Estimativas: QPS médio e de pico, storage, banda
- [ ] T018 API, modelo de dados e arquitetura de alto nível
- [ ] T019 Aprofundamento, falhas, gargalos, trade-offs e observabilidade
- [ ] T020 Avaliação de 1 a 5, registro do caso, lacunas e commit

## Caso 05 — Feed / timeline

- [ ] T021 Enunciado, requisitos funcionais e não funcionais
- [ ] T022 Estimativas: QPS médio e de pico, storage, banda
- [ ] T023 API, modelo de dados e arquitetura de alto nível
- [ ] T024 Aprofundamento, falhas, gargalos, trade-offs e observabilidade
- [ ] T025 Avaliação de 1 a 5, registro do caso, lacunas e commit

## Caso 06 — Chat em tempo real

- [ ] T026 Enunciado, requisitos funcionais e não funcionais
- [ ] T027 Estimativas: QPS médio e de pico, storage, banda
- [ ] T028 API, modelo de dados e arquitetura de alto nível
- [ ] T029 Aprofundamento, falhas, gargalos, trade-offs e observabilidade
- [ ] T030 Avaliação de 1 a 5, registro do caso, lacunas e commit

## Caso 07 — Processamento de pagamentos (45 min, sem consulta)

- [ ] T031 Enunciado, requisitos funcionais e não funcionais
- [ ] T032 Estimativas: QPS médio e de pico, storage, banda
- [ ] T033 API, modelo de dados e arquitetura de alto nível
- [ ] T034 Aprofundamento, falhas, gargalos, trade-offs e observabilidade
- [ ] T035 Avaliação de 1 a 5, registro do caso, lacunas e commit

## Caso 08 — Upload e processamento de arquivos grandes (45 min, sem consulta)

- [ ] T036 Enunciado, requisitos funcionais e não funcionais
- [ ] T037 Estimativas: QPS médio e de pico, storage, banda
- [ ] T038 API, modelo de dados e arquitetura de alto nível
- [ ] T039 Aprofundamento, falhas, gargalos, trade-offs e observabilidade
- [ ] T040 Avaliação de 1 a 5, registro do caso, lacunas e commit

## Caso 09 — Streaming de vídeo (45 min, sem consulta)

- [ ] T041 Enunciado, requisitos funcionais e não funcionais
- [ ] T042 Estimativas: QPS médio e de pico, storage, banda
- [ ] T043 API, modelo de dados e arquitetura de alto nível
- [ ] T044 Aprofundamento, falhas, gargalos, trade-offs e observabilidade
- [ ] T045 Avaliação de 1 a 5, registro do caso, lacunas e commit

## Caso 10 — Busca e web crawler (45 min, sem consulta)

- [ ] T046 Enunciado, requisitos funcionais e não funcionais
- [ ] T047 Estimativas: QPS médio e de pico, storage, banda
- [ ] T048 API, modelo de dados e arquitetura de alto nível
- [ ] T049 Aprofundamento, falhas, gargalos, trade-offs e observabilidade
- [ ] T050 Avaliação de 1 a 5, registro do caso, lacunas e commit

## Caso 11 — Ride-hailing (45 min, sem consulta)

- [ ] T051 Enunciado, requisitos funcionais e não funcionais
- [ ] T052 Estimativas: QPS médio e de pico, storage, banda
- [ ] T053 API, modelo de dados e arquitetura de alto nível
- [ ] T054 Aprofundamento, falhas, gargalos, trade-offs e observabilidade
- [ ] T055 Avaliação de 1 a 5, registro do caso, lacunas e commit

## Caso 12 — RAG / busca semântica (45 min, sem consulta)

Foco: ingestão (chunking, embeddings, upsert no banco vetorial), retrieval (similaridade, busca híbrida, reranking, top-k), geração (prompt com contexto, citações), avaliação (recall do retrieval, respostas fiéis ao contexto) e falhas (documento desatualizado, permissão por usuário, custo e latência do modelo).

- [ ] T056 Enunciado, requisitos funcionais e não funcionais
- [ ] T057 Estimativas: documentos, chunks, tamanho dos vetores, QPS de consulta e custo por pergunta
- [ ] T058 API, modelo de dados (chunks, metadados, vetores) e arquitetura de alto nível (ingestão e consulta)
- [ ] T059 Aprofundamento, falhas, gargalos, trade-offs e observabilidade (qualidade da resposta)
- [ ] T060 Avaliação de 1 a 5, registro do caso, lacunas e commit

## Saídas

Geradas pela skill `system-design`.

| Caso | Registro |
|---|---|
| 01 | [casos/01-encurtador-de-url.md](casos/01-encurtador-de-url.md) |
| 02 | [casos/02-rate-limiter.md](casos/02-rate-limiter.md) |
| 03 | [casos/03-notificacoes.md](casos/03-notificacoes.md) |
| 04 | [casos/04-fila-de-jobs.md](casos/04-fila-de-jobs.md) |
| 05 | [casos/05-feed.md](casos/05-feed.md) |
| 06 | [casos/06-chat.md](casos/06-chat.md) |
| 07 | [casos/07-pagamentos.md](casos/07-pagamentos.md) |
| 08 | [casos/08-upload-arquivos-grandes.md](casos/08-upload-arquivos-grandes.md) |
| 09 | [casos/09-streaming-de-video.md](casos/09-streaming-de-video.md) |
| 10 | [casos/10-busca-e-crawler.md](casos/10-busca-e-crawler.md) |
| 11 | [casos/11-ride-hailing.md](casos/11-ride-hailing.md) |
| 12 | [casos/12-rag-busca-semantica.md](casos/12-rag-busca-semantica.md) |
