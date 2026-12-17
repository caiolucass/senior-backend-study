# Spec 012 — Observabilidade: logs, métricas, tracing, SLO

**Status:** rascunho · **Semana:** 12 · **Plano:** [plan.md](plan.md) · **Tarefas:** [tasks.md](tasks.md)

## Objetivo da semana

No fim da semana, eu devo conseguir montar dashboards e investigar um incidente simulado.

## Por que importa para um sênior

Sem observabilidade, cada incidente vira adivinhação. Um sênior define o que é saudável com SLOs, instrumenta para responder perguntas novas e conduz a investigação.

## Escopo

- Logs estruturados e correlação (trace id)
- Métricas: RED, USE, golden signals, histogramas
- Tracing distribuído com OpenTelemetry
- SLI, SLO, error budget e alertas por burn rate
- Investigação de incidentes e postmortem blameless

## Fora do escopo

- Operação de stacks de observabilidade (instalação e tuning de Prometheus, Grafana etc.).

## Critérios de domínio

- [ ] Consigo montar dashboards e investigar um incidente simulado
- [ ] Consigo definir SLIs e SLOs para um serviço
- [ ] Consigo montar um dashboard RED e um USE
- [ ] Consigo seguir um trace para encontrar a dependência lenta
- [ ] Consigo criar um alerta por burn rate e explicar por que é melhor que limiar fixo
- [ ] Consigo conduzir uma investigação e escrever um postmortem blameless
- [ ] Consigo conduzir o system design da semana (SLOs e alertas do checkout) dizendo requisitos, arquitetura e onde falha

## Perguntas de entrevista-alvo

- Como você sabe se o seu serviço está saudável?
- Qual a diferença entre monitoramento e observabilidade?
- Como você define um SLO?
- Conte um incidente que você investigou, do alerta à causa raiz.
