# Plano 012 — Observabilidade: logs, métricas, tracing, SLO

Deriva da [spec.md](spec.md). Sessões de seg a sex, 13:30 às 15:00, no formato da [constituição](../../.specify/memory/constitution.md).

## Abordagem

Os três sinais (logs, métricas, traces) primeiro, depois SLOs como forma de decidir o que importa, e por fim um incidente simulado ponta a ponta usando tudo junto.

## Distribuição por dia

| Dia | Sessão | Tema |
|---|---|---|
| Seg | 01 | Logs estruturados e correlação |
| Ter | 02 | Métricas: RED, USE, golden signals e histogramas |
| Qua | 03 | Tracing distribuído com OpenTelemetry |
| Qui | 04 | SLI, SLO, error budget e alertas por burn rate |
| Sex | 05 | Casos de falha e perguntas de entrevista: incidente simulado do alerta ao postmortem |

## System design da semana

Na última sessão, 15 minutos antes do registro (casos de falha ou conteúdo e explicação em voz alta encurtam para caber): SLOs e alertas do checkout: o que medir, p99, burn rate e o que acorda alguém de madrugada. O Caio conduz e a IA entrevista, no método da [spec 019](../019-system-design/spec.md), com foco em requisitos, arquitetura e falhas; estimativa só em ordem de grandeza, sem conta.

## Materiais

- *Site Reliability Engineering* (Google, gratuito online): caps. de SLO e monitoramento
- *The Site Reliability Workbook*: cap. "Alerting on SLOs"
- Documentação oficial: OpenTelemetry; Micrometer

## Riscos e pontos de atenção

- Medir tudo e não saber o que importa.
- Alertas por sintoma interno (CPU) em vez de impacto no usuário.
