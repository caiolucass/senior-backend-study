# Senior Backend Study

Repositório de estudos para preparação para vagas de **backend sênior**: fundamentos, arquitetura, system design e prática de entrevistas.

## Estrutura

| Pasta | Conteúdo |
|---|---|
| `semana-00-diagnostico/` | Autoavaliação inicial: pontos fortes, lacunas e metas |
| `system-design/` | Estudos de caso, diagramas e anotações de arquitetura |
| `quizzes/` | Perguntas e respostas para revisão rápida |
| `pdf/` | Materiais de referência (livros, artigos, slides) |

## Plano de estudos

### Semana 0 — Diagnóstico
- Mapear nível atual em cada tema abaixo (0 a 5)
- Resolver um problema de system design sem consulta e registrar o resultado
- Definir as metas e a data-alvo das entrevistas

### Semana 1 — Fundamentos de backend
- HTTP, REST, gRPC, idempotência e versionamento de APIs
- Concorrência: threads, locks, filas, virtual threads e async
- Estruturas de dados e complexidade aplicadas a problemas reais

### Semana 2 — Bancos de dados
- Modelagem relacional, índices, planos de execução
- Transações, níveis de isolamento, MVCC e locks
- NoSQL: chave-valor, documentos, colunar; quando usar cada um
- Replicação, particionamento (sharding) e consistência

### Semana 3 — Sistemas distribuídos
- Teorema CAP e PACELC, consistência eventual
- Mensageria: Kafka, RabbitMQ, SQS; entrega at-least-once e exactly-once
- Padrões: Saga, Outbox, CQRS, Event Sourcing
- Resiliência: retry com backoff, circuit breaker, bulkhead, timeouts

### Semana 4 — Arquitetura e design de código
- DDD: bounded contexts, agregados, eventos de domínio
- Arquitetura hexagonal e clean architecture
- Monolito modular vs. microsserviços: trade-offs
- SOLID, testes (unitário, integração, contrato) e refatoração

### Semana 5 — System design
- Roteiro: requisitos → estimativas → API → dados → arquitetura → gargalos
- Cache (Redis, CDN), rate limiting, load balancing
- Casos clássicos: encurtador de URL, feed, chat, pagamentos, notificações

### Semana 6 — Operação e produção
- Observabilidade: logs, métricas, tracing (OpenTelemetry)
- CI/CD, containers, Kubernetes, deploy blue-green e canary
- Segurança: OAuth2/OIDC, JWT, OWASP Top 10, gestão de segredos

### Semana 7 — Simulados
- Mock interviews de system design e de código
- Perguntas comportamentais (método STAR) e casos de liderança técnica
- Revisão final com os quizzes

## Como usar

1. Comece pela `semana-00-diagnostico/`.
2. Registre as anotações de cada semana em uma pasta `semana-NN-tema/`.
3. Ao fim de cada semana, crie um quiz em `quizzes/` com o que aprendeu.

## Progresso

- [ ] Semana 0 — Diagnóstico
- [ ] Semana 1 — Fundamentos de backend
- [ ] Semana 2 — Bancos de dados
- [ ] Semana 3 — Sistemas distribuídos
- [ ] Semana 4 — Arquitetura e design de código
- [ ] Semana 5 — System design
- [ ] Semana 6 — Operação e produção
- [ ] Semana 7 — Simulados
