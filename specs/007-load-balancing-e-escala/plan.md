# Plano 007 — Load balancing, proxies e escala horizontal

Deriva da [spec.md](spec.md). Sessões de seg a sex, 13:30 às 15:00, no formato da [constituição](../../.specify/memory/constitution.md).

## Abordagem

Da capacidade para a distribuição: estimar quanto é preciso, como distribuir o tráfego, o que fica na frente do serviço e como saber se cada instância está apta a receber tráfego.

## Distribuição por dia

| Dia | Sessão | Tema |
|---|---|---|
| Seg | 01 | Escala vertical e horizontal e estimativa de capacidade |
| Ter | 02 | Load balancers L4 e L7, algoritmos e consistent hashing |
| Qua | 03 | Proxies reversos e API gateway |
| Qui | 04 | Health checks, estado e sessões |
| Sex | 05 | Casos de falha e perguntas de entrevista: deep health check derrubando a frota, sticky session desbalanceando, instância zumbi |

## System design da semana

Na última sessão, 15 minutos antes do registro (casos de falha ou conteúdo e explicação em voz alta encurtam para caber): rate limiter distribuído (versão curta do caso 02): onde fica o estado, balanceamento e réplica lenta. O Caio conduz e a IA entrevista, no método da [spec 019](../019-system-design/spec.md), com foco em requisitos, arquitetura e falhas; estimativa só em ordem de grandeza, sem conta.

## Materiais

- *System Design Interview* (Alex Xu), vol. 1: "Scale from zero to millions of users" e "Design consistent hashing"
- Documentação oficial: AWS Elastic Load Balancing; Spring Boot Actuator (health groups)

## Riscos e pontos de atenção

- Achar que mais réplicas resolvem um gargalo que está no banco.
- Health check que testa dependências e tira todas as instâncias do ar ao mesmo tempo.
