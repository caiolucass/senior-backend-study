# História: discordância técnica (cache auxiliar de sessões)

Treinada em 2026-12-11 ([sessão 05 da spec 000](../../000-diagnostico/notas/sessao-05.md)). Pergunta-alvo: "Conte uma discordância técnica com alguém mais sênior."

## Números fixos

- ~1 milhão de sessões de atendimento por mês (TTL de 24h, renovado a cada mensagem).
- ~40 mil sessões travadas acumuladas no fim do mês (~4%), limpas à mão em lotes de 10 mil via API.
- Cache auxiliar: TTL de 2h, só nos fluxos receptivos; dezenas de MB.
- Resultado: sessões abertas de 24h → 5–6h; limpeza manual eliminada.

## Versão de ~2 min

**Situação:** sessões de atendimento de WhatsApp presas no Redis com TTL de 24h, cerca de 1 milhão por mês. À noite, quando os pods reciclavam, parte não atualizava o status e as sessões ficavam presas até o TTL; um job de reconciliação diário e uma limpeza manual mensal seguravam o problema.

**Conflito:** propus um cache auxiliar de 2h para disparar até 3 lembretes e encerrar sessões ociosas. O especialista do time discordou: achava que uma estrutura a mais sobrecarregaria o Redis.

**O que eu fiz:** levei os dados do Grafana do horário comercial: o auxiliar só nos fluxos receptivos, dezenas de MB, Redis com folga de memória e CPU. Ouvi a preocupação dele e aceitei a condição: teste controlado em QA cobrindo criação duplicada, TTL e recuperação após a reciclagem dos pods.

**Resultado:** em produção, sessões abertas caíram de 24h para 5–6h e a limpeza manual acabou. A objeção dele melhorou a solução.

**Aprendizado:** em serviço de alto volume, trazer os números de capacidade já na proposta.

## Alternativas (pergunta "por que não…?")

- **Reduzir o TTL para 2h:** a janela de 24h é regra da API da Meta e do negócio; encerraria sessões de quem só demora e não daria lembrete.
- **SQS delay:** vai só até 15 min; para 2h seria preciso encadear mensagens ou outro agendador.
- **Escolhido:** cache auxiliar, reaproveita o Redis e a própria expiração dispara o lembrete.
