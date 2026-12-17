# Plano 016 — Arquitetura de código e decisões técnicas (DDD leve, ADRs, trade-offs)

Deriva da [spec.md](spec.md). Sessões de seg a sex, 13:30 às 15:00, no formato da [constituição](../../.specify/memory/constitution.md).

## Abordagem

Do código para a organização: estrutura interna de um serviço, fronteiras entre domínios, a decisão de dividir ou não, e como registrar e comunicar decisões.

## Distribuição por dia

| Dia | Sessão | Tema |
|---|---|---|
| Seg | 01 | Arquitetura hexagonal e clean architecture |
| Ter | 02 | DDD leve: bounded contexts, agregados e linguagem ubíqua |
| Qua | 03 | Monólito modular vs microsserviços |
| Qui | 04 | ADRs, RFCs e dívida técnica |
| Sex | 05 | Casos de falha e perguntas de entrevista: monólito distribuído, decisão sem registro revertida, agregado grande demais |

## System design da semana

Na última sessão, 15 minutos antes do registro (casos de falha ou conteúdo e explicação em voz alta encurtam para caber): monólito ou serviços para o checkout: decisão registrada em ADR, com alternativas e consequências. O Caio conduz e a IA entrevista, no método da [spec 019](../019-system-design/spec.md), com foco em requisitos, arquitetura e falhas; estimativa só em ordem de grandeza, sem conta.

## Materiais

- *Fundamentals of Software Architecture* (Mark Richards e Neal Ford)
- *Domain-Driven Design Distilled* (Vaughn Vernon)
- "Documenting Architecture Decisions" (Michael Nygard)

## Riscos e pontos de atenção

- Discutir arquitetura em abstrato, sem um caso concreto.
- Defender um estilo como certo em vez de mostrar o trade-off.
