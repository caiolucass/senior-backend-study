# Spec 011 — Consistência distribuída: CAP, sagas, transactional outbox, CDC

**Status:** rascunho · **Semana:** 11 · **Plano:** [plan.md](plan.md) · **Tarefas:** [tasks.md](tasks.md)

## Objetivo da semana

No fim da semana, eu devo conseguir evitar dual write e compensar falhas.

## Por que importa para um sênior

Em microsserviços não existe transação única. Um sênior reconhece dual write, sabe quais garantias de consistência o negócio precisa e desenha compensações para quando algo falha no meio.

## Escopo

- CAP e PACELC
- Modelos de consistência: forte, eventual, causal, read-your-writes
- Consenso (Raft) em alto nível
- Dual write e transactional outbox
- CDC (Debezium)
- Sagas por coreografia e orquestração; compensação
- 2PC e por que evitar
- CQRS e event sourcing: separar leitura e escrita, projeções, replay e quando não vale a pena

## Fora do escopo

- Provas formais e implementação de algoritmos de consenso.

## Critérios de domínio

- [ ] Consigo evitar dual write e compensar falhas
- [ ] Consigo explicar CAP sem simplificar demais e aplicar PACELC
- [ ] Consigo identificar dual write e resolver com transactional outbox
- [ ] Consigo desenhar uma saga com compensações
- [ ] Consigo explicar CDC e quando usar
- [ ] Consigo justificar por que evitar 2PC entre serviços
- [ ] Consigo conduzir o system design da semana (pedido, pagamento e estoque em serviços separados) dizendo requisitos, arquitetura e onde falha

## Perguntas de entrevista-alvo

- Você salva no banco e publica no Kafka. O que pode dar errado?
- Como você faz uma "transação" que envolve 3 serviços?
- O que o teorema CAP realmente diz?
- Quando é aceitável consistência eventual?
