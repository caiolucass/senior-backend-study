# Spec 009 — Timeouts, retry, backoff, jitter, circuit breaker

**Status:** rascunho · **Semana:** 9 · **Plano:** [plan.md](plan.md) · **Tarefas:** [tasks.md](tasks.md)

## Objetivo da semana

No fim da semana, eu devo conseguir configurar resiliência sem causar efeito cascata.

## Por que importa para um sênior

A maioria das grandes quedas começa com uma dependência lenta e termina com retries amplificando o problema. Um sênior configura timeouts e retries que protegem o sistema em vez de derrubá-lo.

## Escopo

- Timeouts: connect, read, total; propagação de deadline
- Retry com backoff exponencial e jitter; retry budget
- Circuit breaker (fechado, aberto, meio-aberto)
- Bulkhead, rate limiting e load shedding
- Fallback e degradação graciosa
- Resilience4j no Spring

## Fora do escopo

- Idempotência das operações retentadas (fica para a spec 010).

## Critérios de domínio

- [ ] Consigo configurar resiliência sem causar efeito cascata
- [ ] Consigo definir timeouts coerentes numa cadeia de chamadas
- [ ] Consigo explicar retry storm e como jitter e retry budget evitam
- [ ] Consigo configurar um circuit breaker e explicar o estado meio-aberto
- [ ] Consigo usar bulkhead para isolar uma dependência lenta
- [ ] Consigo desenhar degradação graciosa para uma funcionalidade
- [ ] Consigo conduzir o system design da semana (integração com provedor de pagamento lento) dizendo requisitos, arquitetura e onde falha

## Perguntas de entrevista-alvo

- Uma dependência ficou lenta e derrubou o seu serviço. Por quê?
- Como você escolhe o valor de um timeout?
- Quando não se deve fazer retry?
- Qual a diferença entre circuit breaker e rate limiter?
