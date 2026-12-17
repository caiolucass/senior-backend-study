# Plano 014 — Cloud II: Kubernetes, autoscaling, deploy seguro, custos

Deriva da [spec.md](spec.md). Sessões de seg a sex, 13:30 às 15:00, no formato da [constituição](../../.specify/memory/constitution.md).

## Abordagem

Dos objetos básicos para a operação: como um pod recebe recursos e tráfego, como escala, como uma versão nova entra com segurança e quanto tudo isso custa.

## Distribuição por dia

| Dia | Sessão | Tema |
|---|---|---|
| Seg | 01 | Pods, Deployments, Services e Ingress; service discovery (DNS do Kubernetes e service mesh) |
| Ter | 02 | Requests, limits, QoS e probes |
| Qua | 03 | HPA e cluster autoscaler |
| Qui | 04 | Estratégias de deploy, rollback e custos |
| Sex | 05 | Casos de falha e perguntas de entrevista: CrashLoopBackOff, CPU throttling, rollout quebrado, readiness errada |

## System design da semana

Na última sessão, 15 minutos antes do registro (casos de falha ou conteúdo e explicação em voz alta encurtam para caber): checkout na Black Friday no Kubernetes: autoscaling, deploy seguro e custo. O Caio conduz e a IA entrevista, no método da [spec 019](../019-system-design/spec.md), com foco em requisitos, arquitetura e falhas; estimativa só em ordem de grandeza, sem conta.

## Materiais

- Documentação oficial: Kubernetes (Workloads, Configure Liveness/Readiness/Startup Probes, Horizontal Pod Autoscaling)
- Amazon EKS Best Practices Guide

## Riscos e pontos de atenção

- Probes mal configuradas que reiniciam pods saudáveis.
- Limits de CPU apertados causando throttling invisível.
