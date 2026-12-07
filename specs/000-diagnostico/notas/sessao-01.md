# Semana 00 · Sessão 01 — Autoavaliação e lacunas principais

Data: 2026-12-07 · Spec: [000-diagnostico](../spec.md)

## Resumo

Sessão de medição, sem conteúdo novo. Contei um incidente real (sessões de WhatsApp presas a um TTL fixo de 24h no Redis), dei nota de 0 a 5 para cada área e respondi três cenários de falha para calibrar as notas. Padrão encontrado: **implemento bem e conheço os termos, mas erro a garantia e o mecanismo** quando preciso explicar como algo falha.

## Notas por área

| Área | Autoavaliação | Calibrada | Evidência |
|---|---|---|---|
| Fundamentos (redes, SO, concorrência, JVM) | 3 | 3 | Achei que virtual threads aliviam pausa de GC |
| Dados | 3 | 3 | Conceitos de transação e isolamento ainda vagos |
| Escala | 4 | **2** | Sem estimativa de capacidade; cluster para hot key; réplica lenta no LB |
| Integração | 4 | **2** | Não expliquei reprocessamento at-least-once nem o papel do outbox |
| Resiliência | 4 | **3** | Faltou amplificação de retry; circuit breaker no lado errado |
| Operação | 3 | 3 | Leio logs e traces; escolher métricas ainda é difícil |
| Qualidade | 3 | 3 | Começando a focar em segurança, performance e ADRs |
| System design | 3 | 3 | Testar na sessão 02 |
| Comportamental | 2 | 2 | Primeiras experiências de decisão |

## Maiores lacunas, em ordem

1. Garantias de entrega e idempotência (specs 008, 010, 011)
2. Escala: load balancing, latência de cauda (p99), estimativa de capacidade (006, 007)
3. Falha em cascata: retry, backoff, jitter, circuit breaker (009)
4. JVM/GC vs. virtual threads (003)
5. Histórias comportamentais (017)

## Conceitos-chave

- **Redis Cluster** faz sharding em 16.384 hash slots para ganhar capacidade (memória) e disponibilidade. Não deixa uma leitura mais rápida e **não resolve hot key**, porque cada chave vive em um slot só. Contra hot key: cache local, réplica de leitura, dividir a chave.
- **Atomicidade no Redis:** `SET key v NX EX ttl` cria só se não existir, de forma atômica. Operações com várias chaves (Lua, `MULTI/EXEC`) no cluster exigem o mesmo slot, via hash tag `{sessionId}`.
- **Afinidade não é atomicidade.** "Só a thread ou o pod que criou atualiza" quebra quando o pod morre e não impede a race *check-then-act* entre instâncias.
- **Transactional outbox:** grava o dado e o evento na **mesma transação do banco**; um relay publica depois. Não sincroniza o Redis e não garante entrega única.
- **Consumidor at-least-once** pode receber a mesma mensagem de novo (caiu antes de commitar o offset). Precisa ser **idempotente**: id da mensagem com unique key na mesma transação, ou upsert.
- **Réplica lenta é pior que réplica morta:** a morta sai pelo health check; a lenta continua recebendo tráfego e estoura o p99. Solução: least outstanding requests, outlier detection, timeout com retry em outra réplica.
- **Retry em cascata:** timeout de 5s com 3 retries prende quem chama por até 20s e multiplica a carga em quem já está doente. Circuit breaker fica em quem chama (A protege a si mesmo de B). Backoff exponencial + jitter + retry budget.
- **Estimativa rápida:** 1 dia ≈ 86.400s ≈ 10⁵ s. 100 mil/dia ≈ 1/s; 1 milhão/dia ≈ 12/s.
- **Banco é a fonte da verdade;** Redis é derivado (cache-aside, TTL, invalidação).

## Armadilhas comuns

- Citar o nome do padrão (outbox, cluster, CB) sem dizer **o que ele garante e o que não garante**.
- Justificar infraestrutura sem número. 10 mil/dia não pede cluster.
- Mudar números da mesma história (10 mil vs. 1 milhão de sessões/dia).
- Misturar dois problemas numa resposta de incidente.

## Perguntas de entrevista

**Conte um incidente de produção que você investigou.**
Modelo (3 min): contexto em 2 frases → sintoma e como detectou (Grafana/New Relic: memória e taxa de erro subindo nos picos da manhã e da tarde) → causa raiz (sessões ociosas presas a TTL fixo de 24h) → solução (cache auxiliar de 2h com até 3 lembretes; encerra a sessão se não houver resposta; criação idempotente com script Lua; recuperação após restart pelo id e pelo status no banco) → resultado (sessões abertas de 24h para 5 a 6h, erro perto de zero, memória caiu X%) → o que faria diferente (avaliar TTL deslizante com `EXPIRE` a cada interação; o cache auxiliar se justificou por disparar os lembretes).

**Por que não um TTL deslizante?** Renovar o TTL a cada interação resolve a expiração, mas não dispara os lembretes. Ter essa resposta pronta.

## Dúvidas e lacunas do Caio

- Número real de sessões por dia e queda real de memória (fixar antes de usar a história).
- Explicação da história ainda com ruído ("o nó que criou completa a operação", "virtual threads isolam"). Nota da explicação: 3/5.
- Quiz: 1 de 8.
