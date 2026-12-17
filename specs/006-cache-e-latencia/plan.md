# Plano 006 — Cache e latência

Deriva da [spec.md](spec.md). Sessões de seg a sex, 13:30 às 15:00, no formato da [constituição](../../.specify/memory/constitution.md).

## Abordagem

Começar pela medição (percentis) para justificar o cache, depois os padrões e a invalidação, Redis como implementação, e terminar nos modos de falha do próprio cache.

## Distribuição por dia

| Dia | Sessão | Tema |
|---|---|---|
| Seg | 01 | Latência, percentis e orçamento de latência |
| Ter | 02 | Padrões de cache e invalidação |
| Qua | 03 | Redis: estruturas, eviction, persistência e cluster |
| Qui | 04 | Stampede, hot key e cache em vários níveis; CDN e edge (Cache-Control e invalidação) |
| Sex | 05 | Casos de falha e perguntas de entrevista: Redis fora derrubando o banco, dado velho, hot key |

## System design da semana

Na última sessão, 15 minutos antes do registro (casos de falha ou conteúdo e explicação em voz alta encurtam para caber): catálogo de produtos com cache: estratégia de cache, hot key e o que acontece quando o cache cai. O Caio conduz e a IA entrevista, no método da [spec 019](../019-system-design/spec.md), com foco em requisitos, arquitetura e falhas; estimativa só em ordem de grandeza, sem conta.

## Materiais

- *Designing Data-Intensive Applications*: cap. 1 (percentis)
- *System Design Interview* (Alex Xu), vol. 1: "Scale from zero to millions of users"
- "The Tail at Scale" (Dean e Barroso)
- Documentação oficial: Redis; Caffeine

## Riscos e pontos de atenção

- Tratar o cache como fonte da verdade.
- Esquecer o modo de falha: todo cache precisa de um plano para quando ele some.
