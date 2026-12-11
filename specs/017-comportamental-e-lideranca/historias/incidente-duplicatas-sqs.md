# História: incidente (mensagens duplicadas no outbound)

Treinada em 2026-12-11 ([sessão 05 da spec 000](../../000-diagnostico/notas/sessao-05.md)). Pergunta-alvo: "Conte um incidente de produção que você resolveu." Nota na primeira versão: 3 de 5.

## Números fixos

- ~3% das mensagens do outbound chegavam duas vezes, inclusive comprovantes de Pix.
- Depois da correção: praticamente zero duplicatas.

## Versão de ~2 min

**Sintoma:** clientes recebiam a mesma mensagem duas vezes, inclusive comprovantes de Pix; isso pesava no banco e no SQS, e produto não sabia qual dado era confiável. Vi nos logs o mesmo evento entrando duas vezes na fila.

**Causa raiz:** o processamento de uma mensagem às vezes passava do visibility timeout do SQS; ela voltava a ficar visível antes do delete e outro consumidor a recebia. Não havia ID de evento nem consumidor idempotente.

**Correção:** aumentei o visibility timeout para acima do p99 do processamento; propaguei o mesmo ID do produtor ao consumidor, usei a deduplicação da fila FIFO com esse ID e gravo o ID com chave única na mesma transação do envio (a janela da FIFO é de 5 min).

**Resultado:** duplicatas de ~3% para praticamente zero; dashboard com a taxa de duplicatas.

**Aprendizado:** era uma falha silenciosa de arquitetura: não gerava exceção nem derrubava health check, e nossos alertas só pegavam isso. Hoje eu proporia alerta por métrica de negócio (taxa de duplicatas barradas, processamento acima de 80% do visibility timeout).
