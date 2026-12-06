# Senior Backend Study

Repositório de estudos da minha transição de **engenheiro de software pleno para sênior** no backend (Java, Spring, AWS, Redis, Kubernetes).

Cada sessão de estudo vira um arquivo `.md` com o conteúdo estudado, um quiz para revisão e uma atualização do PDF acumulado. Com o tempo, este repositório vira o meu material de consulta e de preparação para entrevistas.

## Estrutura

```
senior-backend-study/
├── README.md                    objetivo, workflow e índice das sessões
├── AGENTS.md                    instruções para qualquer agente de IA (Codex, Cursor, Copilot)
├── CLAUDE.md                    contexto e regras para a IA conduzir as sessões
├── skills/                      iniciar-sessao, encerrar-sessao, system-design, simulacao-entrevista
├── tasks/                       um arquivo por semana + system-design, simulacoes e lacunas
├── semana-00-diagnostico/
│   └── sessao-01.md
├── semana-01-redes-e-so/
│   ├── sessao-01.md
│   └── ...
├── system-design/
│   └── 01-url-shortener.md      um caso por sábado
├── quizzes/
│   └── semana-01-sessao-01.md   perguntas + gabarito
└── pdf/
    └── estudo-acumulado.pdf     tudo o que já foi estudado, sempre atualizado
```

## Plano: 18 semanas + semana 0

Três trilhas em paralelo:

- **Trilha A, conteúdo** (seg a sex): um tema por semana, no ciclo entender → explicar em voz alta → revisar.
- **Trilha B, system design** (sábado): a partir da semana 4, um caso por semana.
- **Trilha C, entrevista por áudio** (sábado): a cada 2 semanas até a semana 9, depois toda semana.

Sem laboratórios por enquanto: o aprendizado vem de estudo, explicação em voz alta, estudos de caso de falha, quizzes e simulações. Os experimentos práticos ficam para depois.

| Sem. | Tema | No fim, eu devo conseguir |
|---|---|---|
| 0 | Diagnóstico | Listar minhas lacunas e calibrar o plano |
| 1 | Fundamentos de redes e SO | Explicar o caminho de uma requisição: DNS → TCP → TLS → HTTP → aplicação |
| 2 | Concorrência em Java | Corrigir race conditions e justificar a ferramenta escolhida |
| 3 | JVM, GC e virtual threads | Decidir quando usar virtual threads e diagnosticar pausas de GC |
| 4 | Banco de dados I: modelagem, índices, planos de execução | Otimizar uma query lenta com `EXPLAIN ANALYZE` |
| 5 | Banco de dados II: transações, isolamento, replicação, sharding, NoSQL | Escolher o banco e o isolamento certos para um caso |
| 6 | Cache e latência | Projetar uma estratégia de cache e falar de p95/p99 |
| 7 | Load balancing, proxies e escala horizontal | Desenhar um serviço stateless escalável, com health checks |
| 8 | Comunicação entre serviços: REST, gRPC, filas, Kafka/SQS | Escolher entre síncrono e assíncrono e justificar |
| 9 | Timeouts, retry, backoff, jitter, circuit breaker | Configurar resiliência sem causar efeito cascata |
| 10 | Idempotência e entrega de mensagens | Garantir que uma operação não execute duas vezes |
| 11 | Consistência distribuída: CAP, sagas, transactional outbox, CDC | Evitar dual write e compensar falhas |
| 12 | Observabilidade: logs, métricas, tracing, SLO | Montar dashboards e investigar um incidente simulado |
| 13 | Cloud I (AWS): rede, compute, storage, filas, IAM | Desenhar uma arquitetura multi-AZ com segurança básica |
| 14 | Cloud II: Kubernetes, autoscaling, deploy seguro, custos | Explicar deploy com rollback e HPA |
| 15 | Segurança e performance de aplicações | Revisar um serviço contra OWASP e achar um gargalo |
| 16 | Arquitetura de código e decisões técnicas (DDD leve, ADRs, trade-offs) | Documentar uma decisão com alternativas e consequências |
| 17 | Comportamental e liderança técnica | Ter 6 histórias estruturadas e falar de mentoria e influência |
| 18 | Revisão final e simulados | Fechar lacunas com 3 entrevistas completas |

## Rotina

**Seg a sex, 13:30 às 15:00 (1h30 por sessão):**

| Tempo | Atividade |
|---|---|
| 10 min | Revisão ativa da sessão anterior |
| 45 min | Conceito do zero, com exemplos e casos reais de falha |
| 15 min | Explicar o tema em voz alta, com perguntas no estilo entrevistador |
| 10 min | Quiz de até 10 perguntas |
| 10 min | Gerar os arquivos da sessão e atualizar o repositório |

Na sexta, no lugar do conceito novo: perguntas de entrevista e estudos de caso (uma falha é descrita e eu diagnostico).

**Sábado:** system design (trilha B) e/ou simulação de entrevista por áudio (trilha C).

**Domingo:** leve, só leitura, ou descanso.

## Trilha B: system design

Método fixo, treinado até virar automático:

1. Requisitos funcionais e não funcionais
2. Estimativas (QPS médio e de pico, storage, banda)
3. API e modelo de dados
4. Arquitetura de alto nível
5. Aprofundar 2 ou 3 pontos críticos
6. Falhas, gargalos e trade-offs
7. Observabilidade e evolução

Casos, em ordem de dificuldade: encurtador de URL → rate limiter → sistema de notificações → fila de jobs/scheduler → feed/timeline → chat → processamento de pagamentos → upload e processamento de arquivos grandes. Os dois últimos sem consulta, cronometrados em 45 min.

Cada caso vira um arquivo em `system-design/`.

## Trilha C: simulação de entrevista por áudio

Feita no modo de voz do app Claude, com este prompt:

> Você é um engenheiro sênior entrevistando um candidato para Senior Backend Engineer (Java, Spring, AWS). Faça uma pergunta por vez e espere minha resposta. Aprofunde com follow-ups, questionando garantias, trade-offs e falhas. Não dê dicas durante a entrevista. Ao final, ou quando eu disser "encerrar", dê feedback estruturado: pontos fortes, lacunas técnicas, clareza de comunicação e nota de 1 a 5 por tema.

Formatos para alternar: técnica (tema da semana), system design (um caso, começando pelos requisitos) e comportamental. Depois de cada simulação, os pontos onde travei viram exercícios para as semanas seguintes.

## Workflow com IA

O repositório segue o padrão de AI workflow usado com o Claude Code:

- `AGENTS.md`: o mesmo contexto em formato aberto, lido por Codex, Cursor e outros agentes. O `CLAUDE.md` complementa com o que é específico do Claude Code.
- `CLAUDE.md`: quem eu sou, o plano, as regras das sessões e de commit. A IA lê esse arquivo antes de tudo.
- `tasks/`: fonte da verdade do progresso, um arquivo por semana (`tasks/semana-XX-tema.md`), mais `system-design.md`, `simulacoes.md` e `lacunas.md`. Cada sessão é marcada aqui.
- `skills/`: procedimentos reutilizáveis. Diga "começar sessão", "encerrar sessão", "system design" ou "simulação" e a skill correspondente é seguida.

As skills ficam em `skills/` (padrão aberto); o CLAUDE.md e o AGENTS.md apontam para elas, então funcionam em qualquer agente.

## Fluxo de fim de sessão

Ao dizer **"encerrar sessão"**:

1. Gerar `semana-XX-tema/sessao-YY.md` com: resumo, conceitos-chave, armadilhas, perguntas de entrevista e dúvidas registradas.
2. Gerar o quiz em `quizzes/semana-XX-sessao-YY.md`, com até 10 perguntas e gabarito comentado.
3. Atualizar `pdf/estudo-acumulado.pdf` com todo o conteúdo estudado até ali.
4. Atualizar o índice abaixo neste README.
5. Fazer commit e push:

```bash
git add .
git commit -m "semana XX - sessão YY: tema"
git push
```

## Como medir a evolução

A cada 3 semanas, autoavaliação nos quatro sinais de um sênior:

- **Garantias e limites:** digo o que a solução garante e onde ela falha?
- **Trade-offs:** apresento alternativas e justifico a escolha?
- **Operação:** penso em como detectar e recuperar falhas?
- **Comunicação:** minha resposta tem estrutura e cabe em 3 a 5 minutos?

## Materiais base

- *Designing Data-Intensive Applications* (Martin Kleppmann): um capítulo a cada 1 ou 2 semanas
- *System Design Interview* (Alex Xu), vols. 1 e 2: apoio da trilha B
- *Site Reliability Engineering* (Google, gratuito online): semana 12
- Documentação oficial: Java, Spring, PostgreSQL, Redis, AWS Well-Architected, Kubernetes

## Índice das sessões

| Semana | Sessão | Tema | Notas | Quiz |
|---|---|---|---|---|
| — | — | Nenhuma sessão ainda | — | — |

## Progresso

- [ ] Semana 0 — Diagnóstico
- [ ] Semana 1 — Redes e SO
- [ ] Semana 2 — Concorrência em Java
- [ ] Semana 3 — JVM, GC e virtual threads
- [ ] Semana 4 — Banco de dados I
- [ ] Semana 5 — Banco de dados II
- [ ] Semana 6 — Cache e latência
- [ ] Semana 7 — Load balancing e escala horizontal
- [ ] Semana 8 — Comunicação entre serviços
- [ ] Semana 9 — Timeouts, retry e circuit breaker
- [ ] Semana 10 — Idempotência e entrega de mensagens
- [ ] Semana 11 — Consistência distribuída
- [ ] Semana 12 — Observabilidade
- [ ] Semana 13 — Cloud I (AWS)
- [ ] Semana 14 — Cloud II (Kubernetes)
- [ ] Semana 15 — Segurança e performance
- [ ] Semana 16 — Arquitetura e decisões técnicas
- [ ] Semana 17 — Comportamental e liderança técnica
- [ ] Semana 18 — Revisão final e simulados
