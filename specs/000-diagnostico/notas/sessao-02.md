# Semana 00 · Sessão 02 — Calibragem e ajuste do plano

Data: 2026-12-08 · Spec: [000-diagnostico](../spec.md)

## Resumo

Revisão da sessão 01, uma pergunta de calibragem para cada área ainda não testada (redes, dados, operação, comportamental), um mini system design do serviço de sessões e o ajuste do plano. O padrão da sessão 01 se confirmou: **conheço as ferramentas, mas pulo o mecanismo e as garantias**. Novo: estimativa de carga errada três vezes seguidas.

## Calibragem

| Área | Pergunta | Nota | O que faltou |
|---|---|---|---|
| Revisão | SET NX, outbox, eventos/s | 1,5/3 | Outbox: "não garante publicação única"; conta por segundo |
| Fundamentos (redes) | Do navegador até o controller | 2 | TCP, TLS, LB/Ingress, Tomcat, filtros, DispatcherServlet |
| Dados | Query lenta em 50 mi de linhas | 2 | `EXPLAIN ANALYZE`; `status` no índice; ordem das colunas; `CONCURRENTLY` |
| Operação | p99 piorou depois de deploy | 2,5 | Rollback primeiro; olhar p99 por versão; traces; saturação |
| Comportamental | Discordância com alguém mais sênior | 2 | Contou a decisão, não o como; contradição com a história da sessão 01 |
| System design | Serviço de sessões com 10x | 2,5 | Não respondeu o 10x; Redis como ponto único de falha; sem números |

## Ajuste do plano (aprovado)

- **Mais tempo:** 001 (redes), 007 (escala e estimativa), 009 a 011 (resiliência, idempotência, consistência).
- **Comportamental desde a semana 1:** uma história escrita toda sexta.
- **Hábito diário:** 2 minutos de estimativa de carga no aquecimento.
- **Menos tempo:** 013 (AWS), focando só em falhas e limites.

## Conceitos-chave

- **Estimativa:** 1 dia ≈ 100.000 s. Divida por 100.000 (corte 5 zeros): 1 mi/dia ≈ 10/s; 20 mi/dia ≈ 200/s. Pico = média × fator.
- **Do navegador ao controller:** DNS → TCP (3 vias) → TLS → HTTP → LB/Ingress (termina TLS) → thread do Tomcat → filtros (Spring Security) → DispatcherServlet → controller.
- **Índice composto:** colunas de igualdade primeiro, ordenação por último. `(cliente_id, status, criado_em DESC)` lê 20 entradas já ordenadas, sem `Sort`.
- **Índice em produção:** `CREATE INDEX` comum trava escritas; no Postgres use `CREATE INDEX CONCURRENTLY`. Todo índice encarece INSERT e UPDATE e ocupa disco.
- **Diagnóstico de lentidão:** veio de deploy → rollback. A média esconde a cauda; olhe p95/p99 por endpoint e versão, traces e saturação (pool de conexões, threads, GC, throttling de CPU).
- **Cache não pode ser ponto único de falha:** se o Redis cai, leia do banco (degradação).
- **Cache local** fica dentro do processo (ex.: Caffeine). Serviço separado é cache remoto.
- **Capacidade com 10x:** estime a carga → ache o recurso que satura primeiro → diga como detectar e mitigar.

## Armadilhas comuns

- Responder o que quebra hoje quando a pergunta é o que quebra com mais carga.
- "Impor meu argumento até a pessoa concordar" numa história comportamental.
- Culpar `SELECT *` pela lentidão de uma query sem índice.
- Confundir terminação de TLS com autenticação.

## Perguntas de entrevista

**Conte uma discordância técnica com alguém mais sênior.**
Modelo: situação (2 frases) → levantei a discordância com dados ("já existe um Redis compartilhado, outro cluster custa X e duplica operação") → ouvi o argumento do outro lado → decidimos juntos, ou discordei e me comprometi → resultado medido e como ficou a relação.

**Onde seu serviço falha com 10x?**
Modelo: Redis por memória (TTL longo acumula sessões), Mongo por escrita e pool de conexões, lag dos consumidores SQS, limite de taxa do provedor de WhatsApp. Para cada um: métrica que detecta e mitigação.

## Dúvidas e lacunas do Caio

- Estimativa de carga: errou três vezes nesta sessão.
- Outbox (publicador) vs. idempotência (consumidor) ainda se misturam.
- Histórias: fixar uma versão única e real para cada uma.
- Quiz: 4 de 10.
