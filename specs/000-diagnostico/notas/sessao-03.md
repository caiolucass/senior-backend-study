# Semana 00 · Sessão 03 — Reforço: transactional outbox

Data: 2026-12-09 · Spec: [000-diagnostico](../spec.md) · Sessão extra de reforço de lacunas

## Resumo

Primeira das três sessões extras de reforço (qua a sex da semana 0), escolhidas para atacar as lacunas que mais se repetiram no diagnóstico. Tema: o problema do dual write, o transactional outbox, o que ele garante e o que não garante, e o papel do consumidor idempotente. O aquecimento de estimativa de carga foi tirado do foco por enquanto, a pedido do Caio.

Resultado: explicação em voz alta 2,5 de 5; quiz 4,5 de 8. Evolução: separou bem publicador (outbox) e consumidor (idempotência) e acertou por que `@Transactional` não resolve. Ainda troca o lado do outbox quando fala corrido e erra o que acontece quando o relay cai.

## Conceitos-chave

- **Dual write:** gravar no banco e publicar no broker são duas escritas em sistemas diferentes, sem transação comum. Salvar e depois publicar pode **perder** o evento (processo cai entre os dois). Publicar e depois salvar pode gerar um **evento fantasma** (commit falha).
- **Por que `@Transactional` não resolve:** ele é atômico só dentro do banco. O rollback não "despublica" uma mensagem, e o `send()` do Kafka é assíncrono e pode falhar depois do commit. 2PC/XA cobriria os dois, mas é lento, trava recursos e o Kafka não suporta XA.
- **Transactional outbox (no publicador):** na mesma transação local, grava a operação de negócio **e** uma linha na tabela `outbox` (`event_id`, tipo, payload, criado_em). Um **relay** publica depois do commit e só então marca a linha como enviada.
- **Garantia:** se o negócio foi commitado, o evento **sai pelo menos uma vez** (at-least-once).
- **O que o outbox não garante:** publicação única (duplicatas), tempo real (atraso do polling ou lag do CDC), ordem global com vários relays (use chave de partição por entidade), consistência com outro sistema (não sincroniza Redis e banco).
- **Relay caiu depois de publicar e antes de marcar:** o banco **tem** o registro; ao reiniciar, o relay vê a linha "não enviada" e **publica de novo** → duplicata no consumidor.
- **Consumidor idempotente:** grava o `event_id` numa tabela `eventos_processados` com **chave única**, **na mesma transação** do efeito. Duplicata viola a chave e vira ack sem efeito.
- **At-least-once + consumidor idempotente = efeito exactly-once.** Entrega exactly-once não existe.
- **Garantias de entrega:** at-most-once pode perder e nunca duplica; at-least-once nunca perde e pode duplicar.
- **Relay por polling vs. CDC:** polling (`SELECT ... WHERE enviado = false ... FOR UPDATE SKIP LOCKED`) é simples, mas carrega o banco e tem atraso. CDC (Debezium lendo WAL/binlog) tem baixo atraso, mas é mais uma peça para operar. Nos dois, limpar a tabela de outbox periodicamente.
- **`SKIP LOCKED` é vazão, não correção:** sem `FOR UPDATE`, várias instâncias publicam a mesma linha (duplicata, já tolerada pelo consumidor idempotente). Com `FOR UPDATE` sem `SKIP LOCKED`, elas esperam umas pelas outras.
- **Redis `SET chave valor NX EX 30`:** um comando só, atômico. `SETNX` + `EXPIRE` são dois: se o processo cair entre eles, a chave fica sem TTL para sempre.
- **Cache fora do ar:** ler do banco (degradar) e proteger o banco do pico com timeout curto no Redis, circuit breaker e limite de taxa. Não dá para "atualizar o cache" enquanto ele está fora.

## Armadilhas comuns

- Dizer que o outbox fica no consumidor. Ele é do **publicador**; o consumidor contribui com idempotência.
- Chamar o problema de "transactional outbox". O problema é **dual write**; o outbox é a solução.
- Usar `SKIP LOCKED` como resposta para dual write.
- Responder a pergunta de outbox citando retry, circuit breaker e rate limit: dilui a resposta. Responder o que foi perguntado e oferecer o resto no fim.

## Perguntas de entrevista

**Seu serviço salva um pedido e precisa avisar outros serviços. Como garante que o aviso não se perde e não é processado duas vezes?**
Modelo (problema → publicador → garantia → limite → consumidor): "O problema é o dual write: banco e broker não estão numa transação comum. No publicador uso o transactional outbox: na mesma transação gravo o pedido e uma linha de outbox com um `event_id`, e um relay publica depois do commit. Isso garante at-least-once, mas pode duplicar e atrasar. No consumidor gravo o `event_id` com chave única na mesma transação do efeito, então duplicata vira ack sem efeito."

**E se o publicador cair depois de enviar e antes de marcar como enviado?**
Modelo: "Ele republica ao reiniciar, gera duplicata, e por isso o consumidor é idempotente."

**Por que não `@Transactional` em volta do save e do `send()`?**
Modelo: "Ele garante atomicidade só no banco. O broker fica fora, então continua sendo dual write."

## Dúvidas e lacunas do Caio

- Ao explicar corrido, colocou o outbox no lado do consumidor.
- Relay caiu antes de marcar: no quiz disse que o banco fica sem registro (na conversa depois, explicou certo).
- `SETNX` + `EXPIRE`: não citou a falta de atomicidade (chave sem TTL).
- Definição de at-most-once trocada.
- Discordou da correção da questão 5 e acha o cenário profundo demais para entrevistas; combinado tratar `SKIP LOCKED` e polling vs. CDC como extra, não núcleo.
- Quiz: 4,5 de 8.
