# Spec 014 — Cloud II: Kubernetes, autoscaling, deploy seguro, custos

**Status:** rascunho · **Semana:** 14 · **Plano:** [plan.md](plan.md) · **Tarefas:** [tasks.md](tasks.md)

## Objetivo da semana

No fim da semana, eu devo conseguir explicar deploy com rollback e HPA.

## Por que importa para um sênior

Deploy é o momento de maior risco de um serviço. Um sênior entrega sem downtime, sabe voltar atrás rápido e configura recursos e autoscaling sem desperdiçar dinheiro.

## Escopo

- Pods, Deployments, Services, Ingress
- Requests e limits, classes de QoS, CPU throttling, OOMKilled
- Probes: liveness, readiness, startup
- HPA e cluster autoscaler
- Estratégias de deploy: rolling, blue/green, canary; rollback
- Custos: right-sizing, spot, FinOps básico
- Service discovery: DNS do Kubernetes, Services e o papel do service mesh

## Fora do escopo

- Operação do control plane e escrita de operators.

## Critérios de domínio

- [ ] Consigo explicar deploy com rollback e HPA
- [ ] Consigo explicar um rolling update e como fazer rollback
- [ ] Consigo configurar requests e limits e explicar throttling e OOMKilled
- [ ] Consigo configurar HPA com a métrica certa para o serviço
- [ ] Consigo escolher entre canary e blue/green
- [ ] Consigo apontar desperdício de custo num cluster
- [ ] Consigo conduzir o system design da semana (checkout na Black Friday no Kubernetes) dizendo requisitos, arquitetura e onde falha

## Perguntas de entrevista-alvo

- Como você faz deploy sem downtime?
- Um pod está em CrashLoopBackOff. Como você investiga?
- Por que limitar CPU pode piorar a latência?
- Como escalar um consumidor com base no tamanho da fila?
