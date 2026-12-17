# Spec 006 — Cache e latência

**Status:** rascunho · **Semana:** 6 · **Plano:** [plan.md](plan.md) · **Tarefas:** [tasks.md](tasks.md)

## Objetivo da semana

No fim da semana, eu devo conseguir projetar uma estratégia de cache e falar de p95/p99.

## Por que importa para um sênior

Cache é a otimização mais usada e a que mais causa incidentes: dado velho, stampede, hot key, banco derrubado quando o cache cai. Um sênior fala de latência em percentis e projeta o cache pensando na falha.

## Escopo

- Percentis, tail latency e orçamento de latência; efeito do fan-out no p99
- Padrões: cache-aside, read-through, write-through, write-behind
- Invalidação, TTL e consistência
- Redis: estruturas, eviction, persistência, cluster
- Problemas: cache stampede, hot key, cache penetration
- Cache em vários níveis: local (Caffeine), distribuído (Redis), CDN
- CDN e edge: o que cachear na borda, `Cache-Control`, invalidação e custo

## Fora do escopo

- Internals de implementação do Redis.

## Critérios de domínio

- [ ] Consigo projetar uma estratégia de cache e falar de p95/p99
- [ ] Consigo explicar por que a média esconde problemas e como o p99 piora com fan-out
- [ ] Consigo escolher um padrão de cache e uma estratégia de invalidação para um caso
- [ ] Consigo prevenir cache stampede (lock, request coalescing, TTL com jitter)
- [ ] Consigo tratar uma hot key
- [ ] Consigo explicar o que acontece com o sistema quando o Redis cai e como proteger o banco
- [ ] Consigo conduzir o system design da semana (catálogo de produtos com cache) dizendo requisitos, arquitetura e onde falha

## Perguntas de entrevista-alvo

- Como você invalida o cache quando o dado muda?
- O Redis caiu e logo depois o banco também. O que aconteceu?
- Por que o p99 importa mais que a média?
- Cache local ou distribuído? Quando cada um?
