# Specs — roadmap

Fluxo: **constituição → spec → plan → tasks → sessão**.

Cada pasta tem `spec.md` (o quê), `plan.md` (como) e `tasks.md` (passos). As saídas das sessões ficam dentro da própria pasta: `notas/sessao-YY.md` e `quizzes/sessao-YY.md`. As regras gerais estão na [constituição](../.specify/memory/constitution.md).

Status: **não iniciada** · **spec aprovada** · **em andamento** · **concluída**.

| NNN | Tema | Status | Link |
|---|---|---|---|
| 000 | Diagnóstico | concluída | [000-diagnostico](000-diagnostico/spec.md) |
| 001 | Fundamentos de redes e SO | spec aprovada | [001-redes-e-so](001-redes-e-so/spec.md) |
| 002 | Concorrência em Java | spec aprovada | [002-concorrencia-java](002-concorrencia-java/spec.md) |
| 003 | JVM, GC e virtual threads | não iniciada | [003-jvm-gc-virtual-threads](003-jvm-gc-virtual-threads/spec.md) |
| 004 | Banco de dados I: modelagem, índices, planos de execução | não iniciada | [004-banco-de-dados-i](004-banco-de-dados-i/spec.md) |
| 005 | Banco de dados II: transações, isolamento, replicação, sharding, NoSQL | não iniciada | [005-banco-de-dados-ii](005-banco-de-dados-ii/spec.md) |
| 006 | Cache e latência | não iniciada | [006-cache-e-latencia](006-cache-e-latencia/spec.md) |
| 007 | Load balancing, proxies e escala horizontal | não iniciada | [007-load-balancing-e-escala](007-load-balancing-e-escala/spec.md) |
| 008 | Comunicação entre serviços: REST, gRPC, filas, Kafka/SQS | não iniciada | [008-comunicacao-entre-servicos](008-comunicacao-entre-servicos/spec.md) |
| 009 | Timeouts, retry, backoff, jitter, circuit breaker | não iniciada | [009-timeouts-retry-circuit-breaker](009-timeouts-retry-circuit-breaker/spec.md) |
| 010 | Idempotência e entrega de mensagens | não iniciada | [010-idempotencia-e-mensagens](010-idempotencia-e-mensagens/spec.md) |
| 011 | Consistência distribuída: CAP, sagas, transactional outbox, CDC | não iniciada | [011-consistencia-distribuida](011-consistencia-distribuida/spec.md) |
| 012 | Observabilidade: logs, métricas, tracing, SLO | não iniciada | [012-observabilidade](012-observabilidade/spec.md) |
| 013 | Cloud I (AWS): rede, compute, storage, filas, IAM | não iniciada | [013-cloud-aws](013-cloud-aws/spec.md) |
| 014 | Cloud II: Kubernetes, autoscaling, deploy seguro, custos | não iniciada | [014-cloud-kubernetes](014-cloud-kubernetes/spec.md) |
| 015 | Segurança e performance de aplicações | não iniciada | [015-seguranca-e-performance](015-seguranca-e-performance/spec.md) |
| 016 | Arquitetura de código e decisões técnicas | não iniciada | [016-arquitetura-e-decisoes](016-arquitetura-e-decisoes/spec.md) |
| 017 | Comportamental e liderança técnica | não iniciada | [017-comportamental-e-lideranca](017-comportamental-e-lideranca/spec.md) |
| 018 | Revisão final e simulados | não iniciada | [018-revisao-final](018-revisao-final/spec.md) |
| 019 | System design (sábados, a partir da semana 4) | não iniciada | [019-system-design](019-system-design/spec.md) |
| 020 | Simulações de entrevista por áudio (sábados) | não iniciada | [020-simulacoes-entrevista](020-simulacoes-entrevista/spec.md) |

## Ajustes do diagnóstico (2026-12-08)

Aprovados ao fim da spec 000 (ver [notas da sessão 02](000-diagnostico/notas/sessao-02.md)):

- **Mais tempo e profundidade:** 001 (redes), 007 (escala e estimativa de carga), 009 a 011 (resiliência, idempotência, consistência).
- **Menos tempo:** 013 (AWS), com foco só em falhas e limites.
- **Comportamental desde a semana 1:** uma história escrita toda sexta (registrada na spec 017).
- **Aquecimento diário:** 2 minutos de estimativa de carga antes da revisão ativa (pausado a pedido do Caio em 2026-12-09).

## Ajustes de 2026-12-10

- **Caso 12 de system design:** RAG / busca semântica, no sábado da semana 15 ([spec 019](019-system-design/spec.md)).
- **Notion como base de consulta:** cópia de leitura do repo, sincronizada ao encerrar cada sessão e usada ao começar a próxima para achar erros recorrentes ([tools/notion](../tools/notion/README.md)).
- **Sessões:** uma pergunta por vez; o bloco de conceito começa pelo vídeo do tema.

Lacunas abertas: [.specify/memory/lacunas.md](../.specify/memory/lacunas.md).
