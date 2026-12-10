# Semana 00 · Sessão 04 — Reforço: at-least-once, consumidor idempotente, SET NX EX e retry storm

Data: 2026-12-10 · Spec: [000-diagnostico](../spec.md) · Sessão extra de reforço de lacunas

## Resumo

Segunda sessão extra de reforço. Tema: de onde vem a duplicata em at-least-once, como o consumidor idempotente a neutraliza, chamada idempotente a um provedor de pagamento externo, lock com `SET NX EX` (TTL que vence no meio do trabalho) e retry storm.

Resultado: explicação em voz alta 2,5 → 2 → **4 de 5** na terceira tentativa, depois de trocar a "lista de termos" por uma resposta em 3 partes. Quiz **3 de 8** na 1ª tentativa (inverteu de novo efeito/commit e a definição de at-most-once); **5 de 8** no refazimento com uma pergunta por vez (Caio avalia 5,5). Padrão atual: acerta o raciocínio, erra a palavra exata ("cache" no lugar de lock, "volume" no lugar de espera, "fallback" no lugar de retry).

## Conceitos-chave

- **De onde vem a duplicata:** o trabalho foi feito, mas a confirmação se perdeu, então é refeito. Produtor (timeout no ack e reenvio), relay do outbox (caiu antes de marcar), consumidor (efeito aplicado e caiu antes de commitar o offset).
- **Ordem no consumidor:** efeito → commit do offset = at-least-once (cai no meio: reentrega, duplica). Commit → efeito = at-most-once (cai no meio: a mensagem some). Quase sempre se escolhe a primeira: duplicata dá para neutralizar, perda não.
- **At-most-once:** entrega 0 ou 1 vez; pode perder, nunca duplica. **At-least-once:** nunca perde, pode duplicar.
- **Consumidor idempotente:** o publicador gera o `event_id` (o mesmo em todas as reentregas); o consumidor grava o `event_id` numa tabela com chave única, na mesma transação do efeito; duplicata viola a chave e vira ack sem efeito.
- **"SELECT se existe, senão processa" não basta:** check-then-act; dois pods leem "não existe" e os dois processam. A chave única é atômica.
- **Transações separadas:** `event_id` gravado e queda antes do efeito → a reentrega é vista como processada e o efeito some (at-most-once sem perceber).
- **Idempotência natural:** `status = 'PAGO'` pode repetir; `saldo = saldo - 10` não.
- **Provedor de pagamento externo:** não dá para pôr o banco e o provedor na mesma transação. Mandar o `event_id` como `Idempotency-Key`; depois de timeout, repetir com a mesma chave (ou consultar o status). Guardar o estado local (`PENDENTE` → `CONFIRMADO`).
- **`SET k v NX EX 30`:** um comando, atômico. Se o TTL vence no meio do trabalho (pausa de GC), outro pod pega o lock e os dois trabalham juntos; o `DEL` puro do primeiro apaga o lock do segundo. Liberar só se o valor for o seu (Lua: GET + DEL). Garantia final: chave única no banco ou fencing token. TTL maior só reduz a chance.
- **Retry storm:** A → B → C → D com 3 tentativas em cada camada = até 27 chamadas em D. Timeout longo + retry: cada requisição prende uma thread por ~20 s, o pool do Tomcat esgota e o serviço inteiro para ("a lentidão do outro vira a minha queda").
- **Defesas, em ordem:** timeout curto (perto do p99 normal), circuit breaker (abre e responde com fallback; meio-aberto testa; fecha), retry em uma camada só, 1–2 tentativas com backoff exponencial + jitter dentro de um retry budget, bulkhead por dependência, só repetir operação idempotente.

```yaml
spring.kafka.consumer.enable-auto-commit: false
spring.kafka.listener.ack-mode: record
resilience4j.retry.instances.d:
  max-attempts: 3
  wait-duration: 100ms
  enable-exponential-backoff: true
  enable-randomized-wait: true
```

## Armadilhas comuns

- Listar todos os termos conhecidos (cache, `SET NX`, API Gateway, load balancer, ordem) numa pergunta que não pede isso. Responder em partes, no máximo 2 frases cada.
- Confundir provedor de pagamento (sistema externo) com API Gateway de infraestrutura.
- Propor "consultar o banco/réplica antes de publicar" contra dual write: é check-then-act, e a réplica tem lag.
- Aumentar o timeout contra downstream lento: piora.
- Dizer que o circuit breaker "fecha" para cortar: ele **abre**.
- Chamar lock de "cache".

## Perguntas de entrevista

**Seu consumidor Kafka processa pagamentos e chama um gateway externo. Como garante que nada se perde, nada é cobrado duas vezes e que a lentidão do gateway não derruba o serviço?**
Modelo: "No produtor uso outbox com um `event_id`: at-least-once, pode duplicar. No consumidor commito o offset depois do efeito e gravo o `event_id` com chave única na mesma transação; duplicata vira ack sem efeito. Para o provedor mando o `event_id` como `Idempotency-Key`; se der timeout, repito com a mesma chave. Contra lentidão: timeout curto, 1–2 retries com backoff e jitter, circuit breaker e bulkhead."

**O provedor deu timeout. Cobrou ou não?**
Modelo: "Não sei, é UNKNOWN. Repito com a mesma `Idempotency-Key` ou consulto o status; o provedor devolve o resultado da primeira."

**Seu lock no Redis expirou no meio do trabalho. E agora?**
Modelo: "Outro pod pode ter entrado. O lock é otimização; a garantia é a chave única no banco ou um fencing token. E libero só se o valor ainda for meu."

## Dúvidas e lacunas do Caio

- No quiz, efeito antes do commit e queda → disse que a mensagem se perde (é reentregue).
- Definição de at-most-once trocada pela terceira sessão seguida.
- Não respondeu por que SELECT-antes-de-processar não basta.
- Lock com TTL: achou que `EX` não era TTL e que o lock "travava"; depois entendeu que expira e o `DEL` apaga o lock do outro. Faltou citar compare-and-delete.
- Retry storm: primeiro propôs aumentar o timeout; threads travam por espera, não por volume.
- Explicação longa mistura temas não perguntados; a versão em 3 partes ficou 4/5.
- Quiz: 3 de 8 (1ª tentativa), 5 de 8 no refazimento.
- Frase modelo do lock: "O lock expirou durante a pausa do A, o B entrou e os dois fizeram o relatório. O `DEL` do A apagou o lock do B. Correção: liberar só se o valor for meu, e chave única no banco como garantia final."
