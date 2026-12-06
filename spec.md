# spec.md — o que este estudo precisa entregar

## Objetivo

Levar o Caio de engenheiro backend pleno para **sênior**, com conhecimento e comunicação suficientes para ser aprovado em entrevistas sênior (técnica, system design e comportamental) para vagas de backend com Java, Spring e AWS.

## Ponto de partida

- 5+ anos de experiência com Java, Spring, AWS, Redis e Kubernetes.
- Domínio prático do dia a dia, com lacunas a confirmar na semana 0 (diagnóstico).

## Escopo

| Área | O que precisa dominar |
|---|---|
| Fundamentos | Redes e SO, concorrência em Java, JVM, GC e virtual threads |
| Dados | Modelagem, índices, planos de execução, transações e isolamento, replicação, sharding, NoSQL |
| Performance e escala | Cache, latência (p95/p99), load balancing, escala horizontal |
| Integração | REST, gRPC, filas, Kafka/SQS |
| Resiliência e consistência | Timeouts, retry, backoff, jitter, circuit breaker, idempotência, sagas, transactional outbox, CDC |
| Operação | Observabilidade (logs, métricas, tracing, SLO), AWS, Kubernetes, deploy seguro, custos |
| Qualidade | Segurança (OWASP), performance de aplicações, arquitetura de código, ADRs |
| System design | Método fixo e 8 casos, do encurtador de URL ao processamento de arquivos grandes |
| Comportamental | Histórias estruturadas, liderança técnica, mentoria e influência |

## Fora do escopo (por enquanto)

- Laboratórios e projetos de código. Podem voltar depois, por decisão do Caio.

## Critérios de sucesso

O estudo está pronto quando o Caio consegue, sem consulta:

1. **Garantias e limites:** dizer o que uma solução garante e onde ela falha.
2. **Trade-offs:** apresentar alternativas e justificar a escolha.
3. **Operação:** explicar como detectar e recuperar falhas.
4. **Comunicação:** responder com estrutura, em 3 a 5 minutos.

E, de forma mensurável:

- Nota média ≥ 4 de 5 nas simulações de entrevista das semanas 17 e 18.
- Os casos 07 e 08 de system design resolvidos em 45 min, sem consulta.
- 6 histórias comportamentais escritas e treinadas.
- Quizzes com ≥ 80% de acerto nas revisões.

Autoavaliação nos quatro critérios a cada 3 semanas, registrada em `tasks/lacunas.md`.

## Restrições

- Tempo: seg a sex, 13:30 às 15:00 (1h30), mais o sábado.
- Idioma: português.
- Todo o conteúdo fica versionado neste repositório.
