# Tarefas 001 — Fundamentos de redes e SO

Deriva do [plan.md](plan.md). Marcadores: `[ ]` a fazer · `[~]` em andamento · `[x]` feito (com data, ex.: `[x] 2026-12-07`).

A revisão de toda sessão começa com 2 minutos de estimativa de carga (dividir por 100.000).

## Sessão 01 — O caminho da requisição e DNS

- [x] 2026-12-14 T001 Revisão ativa: estimativa (3 mi de requisições/dia, pico 5x → req/s) e revisão do diagnóstico: o que é outbox e o que ele não garante (10 min)
- [x] 2026-12-14 T002 Conteúdo: mapa completo da requisição (DNS → TCP → TLS → HTTP → LB → Tomcat → filtros → controller); DNS recursivo, TTL, cache da JVM e do SO; failover atrasado por cache (45 min)
  - Ajuste (spec atualizada): pool preso no IP antigo e `maxLifetime`; sintoma read-only; cache curto vs. zero; medir por etapa com `curl -w`. Vídeo `dns-failover` gerado na sessão.
- [x] 2026-12-14 T003 Explicação em voz alta: "o que acontece quando o cliente chama sua API?" e "fizemos failover e a app seguiu no IP antigo, por quê?" (15 min)
- [x] 2026-12-14 T004 Quiz da sessão (10 min)
- [x] 2026-12-14 T005 Registro: notas, quiz, lacunas e commit (10 min)

## Sessão 02 — TCP: handshake, RTT, congestionamento, TIME_WAIT e portas efêmeras

- [x] 2026-12-17 T006 Revisão ativa: estimativa (50 mi de eventos/dia → eventos/s) e revisão do mapa da requisição e do cache de DNS (10 min)
- [x] 2026-12-17 T007 Conteúdo: handshake de 3 vias e custo em RTT; retransmissão e perda como fonte de p99; slow start; TIME_WAIT; portas efêmeras e limite por destino; backlog (45 min)
  - Ajuste (2026-12-17): animação `tcp` (handshake e RTT, conexão nova vs. pool, TIME_WAIT, portas efêmeras por destino) criada na sessão. Sessão feita na quinta (atrasada 2 dias em relação ao plan).
- [x] 2026-12-17 T008 Explicação em voz alta: "por que abrir conexão nova a cada chamada é caro?" e "o serviço dá erro ao conectar num único destino sob carga, o que é?" (15 min)
- [x] 2026-12-17 T009 Quiz da sessão (10 min)
- [x] 2026-12-17 T010 Registro: notas, quiz, lacunas e commit (10 min)

## Sessão 03 — TLS, mTLS e HTTP/1.1, HTTP/2, HTTP/3, connection pooling

- [x] 2026-12-18 T011 Revisão ativa: estimativa (200 req/s com payload de 20 KB → banda em MB/s) e revisão de TCP, TIME_WAIT e portas efêmeras (10 min)
- [x] 2026-12-18 T012 Conteúdo: handshake TLS 1.2 vs. 1.3; certificado e cadeia; terminação de TLS; mTLS e rotação; HTTP/1.1 keep-alive, HTTP/2 multiplexação, HTTP/3 sobre QUIC; head-of-line blocking; pool de conexões no cliente (45 min)
  - Ajuste (2026-12-18): animação `tls-http` (handshake TLS, cadeia, terminação, mTLS, certificado vencido, HTTP/1.1, HTTP/2, HTTP/3, pool) criada antes da sessão; MP4 sem voz até o reset da ElevenLabs. Sessão feita na sexta (atrasada 2 dias em relação ao plan). Estimativa do aquecimento pulada (sem contas, pedido do Caio).
- [x] 2026-12-18 T013 Explicação em voz alta: "quantos RTTs custa a primeira chamada HTTPS?", "HTTP/2 vs. HTTP/3" e "o certificado do mTLS expirou, o que acontece?" (15 min)
- [x] 2026-12-18 T014 Quiz da sessão (10 min)
- [x] 2026-12-18 T015 Registro: notas, quiz, lacunas e commit (10 min)

## Sessão 04 — Do load balancer ao controller: Tomcat, threads, file descriptors e epoll

- [ ] T016 Revisão ativa: estimativa (500 req/s com 200 ms de latência → requisições simultâneas, Little's Law) e revisão de TLS e HTTP/2 (10 min)
- [ ] T017 Conteúdo: LB L4 vs. L7 e onde o TLS termina; Ingress; Tomcat (`maxConnections`, `acceptCount`, `maxThreads`); filtros e DispatcherServlet; processos, threads, file descriptors e `ulimit -n`; I/O bloqueante vs. epoll (45 min)
- [ ] T018 Explicação em voz alta: "as 200 threads do Tomcat estão ocupadas, o que acontece com a próxima requisição?" e "too many open files: causa e correção" (15 min)
- [ ] T019 Quiz da sessão (10 min)
- [ ] T020 Registro: notas, quiz, lacunas e commit (10 min)

## Sessão 05 — Casos de falha, perguntas de entrevista e história comportamental 1

- [ ] T021 Revisão ativa: estimativa (10 mil usuários, 30 req/min cada → req/s) e revisão rápida das sessões 01 a 04 (10 min)
- [ ] T022 Casos de falha: DNS em cache após failover, portas efêmeras esgotadas, too many open files, timeout com CPU baixa, certificado mTLS expirado. Para cada um: hipótese, métrica que confirma, correção (20 min)
- [ ] T023 História comportamental 1: discordância técnica, versão única e real, situação → dados → ouvir → decisão → resultado, em 3 min. Salvar em `specs/017-comportamental-e-lideranca/historias/01-discordancia-tecnica.md` (15 min)
- [ ] T024 Explicação em voz alta: simulação curta com as perguntas de entrevista-alvo da spec (10 min)
- [ ] T025 Quiz da semana: até 10 perguntas misturando as cinco sessões (10 min)
- [ ] T025a System design da semana (15 min): checkout de e-commerce (caso 00): caminho da requisição, pool de conexões, provedor externo lento e cobrança única. O Caio conduz no método da spec 019, focando em requisitos, arquitetura e falhas; estimativa só em ordem de grandeza, sem conta.
- [ ] T026 Registro: notas, quiz, lacunas, critérios de domínio da spec, status "concluída" e commit (10 min)

## Saídas

Geradas pela skill `encerrar-sessao`.

| Sessão | Notas | Quiz |
|---|---|---|
| 01 | [notas/sessao-01.md](notas/sessao-01.md) | [quizzes/sessao-01.md](quizzes/sessao-01.md) |
| 02 | [notas/sessao-02.md](notas/sessao-02.md) | [quizzes/sessao-02.md](quizzes/sessao-02.md) |
| 03 | [notas/sessao-03.md](notas/sessao-03.md) | [quizzes/sessao-03.md](quizzes/sessao-03.md) |
| 04 | [notas/sessao-04.md](notas/sessao-04.md) | [quizzes/sessao-04.md](quizzes/sessao-04.md) |
| 05 | [notas/sessao-05.md](notas/sessao-05.md) | [quizzes/sessao-05.md](quizzes/sessao-05.md) |
| 05 | História: [01-discordancia-tecnica.md](../017-comportamental-e-lideranca/historias/01-discordancia-tecnica.md) | — |
