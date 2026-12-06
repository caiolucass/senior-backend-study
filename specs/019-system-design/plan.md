# Plano 019 — System design

Deriva da [spec.md](spec.md). Um caso por sábado, a partir da semana 4, conduzido pela skill `system-design`.

## Abordagem

O Caio conduz e a IA faz o papel de entrevistador. Cada caso reaproveita o conteúdo das semanas anteriores: os primeiros casos treinam o método, os do meio exigem os temas de dados, mensageria e consistência, e os dois últimos são simulações cronometradas sem consulta.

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

Avaliação de 1 a 5 em: requisitos, estimativas, arquitetura, aprofundamento, trade-offs e comunicação.

## Materiais

- *System Design Interview* (Alex Xu), vol. 1: "A framework for system design interviews", "Back-of-the-envelope estimation", "Design a rate limiter", "Design a URL shortener", "Design a notification system", "Design a news feed system", "Design a chat system"
- *System Design Interview* (Alex Xu), vol. 2: "Payment system", "S3-like object storage"
- *Designing Data-Intensive Applications*: capítulos ligados ao caso da semana

## Riscos e pontos de atenção

- Pular requisitos e estimativas para desenhar caixas.
- Desenhar a solução de referência decorada em vez de raciocinar.
- Não deixar tempo para falhas e trade-offs, que é o que mais pesa.
