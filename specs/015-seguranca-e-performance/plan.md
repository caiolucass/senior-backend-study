# Plano 015 — Segurança e performance de aplicações

Deriva da [spec.md](spec.md). Sessões de seg a sex, 13:30 às 15:00, no formato da [constituição](../../.specify/memory/constitution.md).

## Abordagem

Dois blocos: segurança (riscos, identidade, segredos) nas primeiras sessões e performance (profiling, carga) nas seguintes, terminando com uma revisão completa de um serviço.

## Distribuição por dia

| Dia | Sessão | Tema |
|---|---|---|
| Seg | 01 | OWASP Top 10 e API Security Top 10 |
| Ter | 02 | OAuth2, OIDC, JWT e gestão de segredos |
| Qua | 03 | Profiling com JFR, async-profiler e flame graphs |
| Qui | 04 | Testes de carga e leitura de resultados |
| Sex | 05 | Casos de falha e perguntas de entrevista: IDOR, JWT sem validação de assinatura, gargalo em serialização |

## System design da semana

Na última sessão, 15 minutos antes do registro (casos de falha ou conteúdo e explicação em voz alta encurtam para caber): API pública: autenticação, autorização, rate limit, mTLS entre serviços e gargalo de performance. O Caio conduz e a IA entrevista, no método da [spec 019](../019-system-design/spec.md), com foco em requisitos, arquitetura e falhas; estimativa só em ordem de grandeza, sem conta.

## Materiais

- OWASP Top 10 e OWASP API Security Top 10
- Documentação oficial: Spring Security; async-profiler; Gatling ou k6

## Riscos e pontos de atenção

- Tratar segurança como checklist sem entender o ataque.
- Otimizar o que aparece no profiler local e não o que pesa em produção.
