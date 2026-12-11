# Semana 00 · Sessão 05 — Reforço: histórias de 3 min (discordância técnica e incidente)

Data: 2026-12-11 · Spec: [000-diagnostico](../spec.md) · Sessão extra de reforço de lacunas (sexta, comportamental)

## Resumo

Última sessão de reforço da semana 0. Revisão de at-most-once e da ordem efeito/commit, depois montagem de duas histórias comportamentais de 3 min com números fixos: a **discordância técnica** (cache auxiliar de sessões no Redis) e um **incidente** (mensagens duplicadas no outbound por visibility timeout do SQS).

Resultado: revisão **2,5 de 3** (at-most-once certo de primeira pela primeira vez; efeito→commit errado de novo e certo no refazimento). Explicação em voz alta (incidente em 5 partes) **3 de 5**. Quiz **4 de 6** na 1ª tentativa, **5 de 6** com refazimentos (Caio contestou a Q6 e a revisão deu razão a ele; leitura inicial 3,5 e 4,5).

Histórias registradas em [017/historias](../../017-comportamental-e-lideranca/historias/).

## Conceitos-chave

- **Estrutura de 3 min:** situação (20 s) → problema/conflito com número (30 s) → o que EU fiz: dados, quem ouvi, alternativas (90 s) → resultado antes/depois (30 s) → aprendizado (10 s).
- **Números fixos e coerentes entre si.** Contradição de número derruba a história inteira.
- **Discordância:** levar dado, não opinião; transformar a objeção do outro numa condição (teste controlado) e mostrar que ela melhorou a solução. "Ele me elogiou" é fraco.
- **Sempre ter alternativas pesadas**, cada uma com o seu motivo. "Não tinha outra solução" é sinal vermelho.
- **Incidente:** sintoma e detecção → mitigação → causa raiz → correção → resultado e prevenção (alerta).
- **Visibility timeout (SQS):** tempo em que a mensagem fica **invisível** depois que um consumidor a recebe. Se o delete não vem nesse prazo, ela volta a ficar visível e outro consumidor a recebe: duplicata. O relógio é por mensagem, não pelo volume da fila.
- **SQS delay:** no máximo 15 minutos por mensagem.
- **Deduplicação da FIFO:** `MessageDeduplicationId` vale por 5 minutos; a garantia final é a chave única no consumidor. A chave de dedup tem que ser determinística (ID gerado na origem; timestamp do reenvio quebra a dedup).
- **At-least-once causa duplicata, não resolve.** SQS standard já é at-least-once.
- **Falha silenciosa:** duplicata não gera exceção nem derruba health check; alerta por métrica de negócio (taxa de duplicatas barradas).
- **Job de reconciliação:** job que compara banco e evento e corrige o que está descasado.

## Armadilhas comuns

- Listar termos técnicos numa história comportamental (NX, hot key, retry): cada termo vira follow-up técnico.
- Dizer número sem a unidade ("40" no lugar de "40 mil").
- Dizer "0% de erro" no lugar de "praticamente zero duplicatas".
- Colocar retry dentro do consumidor como correção quando o problema era tempo de processamento acima do visibility timeout.
- Trocar o motivo das alternativas (regra da Meta é do TTL; limite de 15 min é do SQS delay).

## Perguntas de entrevista

**Conte uma discordância técnica com alguém mais sênior.**
Modelo: "Sessões de atendimento presas no Redis com TTL de 24h, cerca de 1 milhão por mês; à noite, com pods reciclando, parte não atualizava o status. Propus um cache auxiliar de 2h para lembretes e encerramento, e o especialista achou que sobrecarregaria o Redis. Levei os dados do Grafana: memória e CPU com folga, o auxiliar só nos fluxos receptivos, dezenas de MB, Redis com folga. Ele aceitou com teste controlado em QA. Em produção as sessões abertas caíram de 24h para 5–6h e a limpeza manual de ~40 mil sessões/mês acabou."

**Conte um incidente de produção que você resolveu.**
Modelo: "Cerca de 3% das mensagens do outbound chegavam duas vezes, inclusive comprovantes de Pix. A causa: o processamento de uma mensagem passava do visibility timeout do SQS, ela voltava a ficar visível e outro consumidor pegava. Aumentei o visibility timeout para acima do p99, propaguei o mesmo ID do produtor ao consumidor e gravo esse ID com chave única na mesma transação. Duplicatas caíram para praticamente zero. Aprendizado: era falha silenciosa; nossos alertas só pegavam health check e log de erro."

**O que você faria diferente?**
Modelo: "Traria os números de capacidade já na proposta, e alertaria por métrica de negócio, não só por exceção."

## Dúvidas e lacunas do Caio

- Efeito antes do commit e queda: disse "não há garantia que gravou" (4ª vez no tema); certo no refazimento.
- Situação da discordância em 8 frases com 5 técnicas; NX descrito como "hash único" e afinidade de nó.
- Disse "não tinha outra solução"; depois deu bons motivos (regra de 24h da Meta), mas errou o do SQS delay (disse que esperava o fim do dia e exigia Lambda; é o limite de 15 min). No quiz trocou os motivos e acertou no refazimento.
- Disse "estabeleci at-least-once" para resolver duplicata.
- Visibility timeout descrito como tempo em que a mensagem fica "disponível".
- Causa atribuída a "volume da fila" em vez do tempo de processamento de uma mensagem.
- Os números da história são os que o Caio lembra de um caso antigo; não confrontar com contas do Claude. Manter só a mesma ordem de grandeza toda vez.
- Bom: trouxe dados do Grafana, condição do especialista, regra da Meta, job de reconciliação, falha silenciosa na observabilidade.
