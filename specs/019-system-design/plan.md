# Plano 019 — System design

Deriva da [spec.md](spec.md). Um caso por sábado, a partir da semana 4, conduzido pela skill `system-design`.

## Abordagem

O Caio conduz e a IA faz o papel de entrevistador. Cada caso reaproveita o conteúdo das semanas anteriores: os primeiros casos treinam o método, os do meio exigem os temas de dados, mensageria e consistência, e do caso 07 em diante são simulações cronometradas sem consulta (os casos 09 a 11 vieram do roadmap de referência de system design; o caso 12, RAG, entrou porque aparece cada vez mais em entrevistas de backend e pode ser antecipado se a entrevista pedir).

## Distribuição

| Sábado | Caso | Temas das specs que ele exercita |
|---|---|---|
| Semana 4 | 01 — Encurtador de URL | 004 (índices), 006 (cache) |
| Semana 5 | 02 — Rate limiter distribuído | 006 (Redis), 007 (balanceamento) |
| Semana 6 | 03 — Sistema de notificações | 008 (filas), 009 (retry) |
| Semana 7 | 04 — Fila de jobs / scheduler | 005 (locks), 010 (idempotência) |
| Semana 8 | 05 — Feed / timeline | 005 (sharding), 006 (cache) |
| Semana 9 | 06 — Chat em tempo real | 001 (conexões), 008 (pub/sub) |
| Semana 10 | 07 — Processamento de pagamentos (45 min, sem consulta) | 010 (idempotência), 011 (sagas, outbox) |
| Semana 11 | 08 — Upload e processamento de arquivos grandes (45 min, sem consulta) | 013 (S3), 008 (eventos) |
| Semana 12 | 09 — Streaming de vídeo (45 min, sem consulta) | 006 (CDN), 013 (S3), 008 (filas de transcodificação) |
| Semana 13 | 10 — Busca e web crawler (45 min, sem consulta) | 005 (sharding), 008 (filas), 009 (rate limiting) |
| Semana 14 | 11 — Ride-hailing (45 min, sem consulta) | 005 (índice geográfico, sharding), 008 (tempo real), 011 (consistência) |
| Semana 15 | 12 — RAG / busca semântica (45 min, sem consulta) | 004 (índices, aqui vetoriais), 006 (cache de embeddings e respostas), 008 (pipeline de ingestão), 012 (avaliação e observabilidade) |

Avaliação de 1 a 5 em: requisitos, estimativas, arquitetura, aprofundamento, trade-offs e comunicação. Ao registrar o caso, ele também é sincronizado com o Notion (base "Notas de estudo").

No caso 12 (RAG), o aprofundamento esperado é: tamanho e sobreposição dos chunks, modelo de embedding e dimensão dos vetores, índice vetorial (HNSW vs. IVFFlat, pgvector vs. banco dedicado), busca híbrida (palavra-chave + similaridade) com reranking, filtro de permissão por usuário antes do retrieval, reindexação quando o documento muda, avaliação (recall@k do retrieval e respostas fiéis ao contexto) e custo/latência por pergunta.

## Materiais

- *System Design Interview* (Alex Xu), vol. 1: "A framework for system design interviews", "Back-of-the-envelope estimation", "Design a rate limiter", "Design a URL shortener", "Design a notification system", "Design a news feed system", "Design a chat system"
- *System Design Interview* (Alex Xu), vol. 2: "Payment system", "S3-like object storage", "Proximity service", "Nearby friends"
- *System Design Interview* (Alex Xu), vol. 1: "Design YouTube", "Design a web crawler"
- *Designing Data-Intensive Applications*: capítulos ligados ao caso da semana
- RAG (caso 12): *AI Engineering* (Chip Huyen), capítulo de RAG e agentes; documentação do pgvector (índices HNSW e IVFFlat); artigo "Contextual Retrieval" da Anthropic (busca híbrida BM25 + embeddings e reranking)

## Riscos e pontos de atenção

- Pular requisitos e estimativas para desenhar caixas.
- Desenhar a solução de referência decorada em vez de raciocinar.
- Não deixar tempo para falhas e trade-offs, que é o que mais pesa.
