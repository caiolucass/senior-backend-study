# Spec 016 — Arquitetura de código e decisões técnicas (DDD leve, ADRs, trade-offs)

**Status:** rascunho · **Semana:** 16 · **Plano:** [plan.md](plan.md) · **Tarefas:** [tasks.md](tasks.md)

## Objetivo da semana

No fim da semana, eu devo conseguir documentar uma decisão com alternativas e consequências.

## Por que importa para um sênior

Sênior é cobrado pelas decisões que toma e por como as comunica. Saber estruturar código por domínio e registrar decisões com trade-offs é o que diferencia de quem só implementa.

## Escopo

- Arquitetura hexagonal e clean architecture
- DDD leve: bounded contexts, agregados, linguagem ubíqua
- Monólito modular vs microsserviços
- ADRs e RFCs
- Dívida técnica: identificar, comunicar e priorizar

## Fora do escopo

- DDD tático completo e event sourcing (event sourcing fica na spec 011).

## Critérios de domínio

- [ ] Consigo documentar uma decisão com alternativas e consequências
- [ ] Consigo escrever um ADR com contexto, alternativas e consequências
- [ ] Consigo identificar bounded contexts num domínio
- [ ] Consigo argumentar monólito modular vs microsserviços para um caso
- [ ] Consigo desenhar um agregado e suas invariantes
- [ ] Consigo priorizar dívida técnica com argumento de negócio
- [ ] Consigo conduzir o system design da semana (monólito ou serviços para o checkout) dizendo requisitos, arquitetura e onde falha

## Perguntas de entrevista-alvo

- Microsserviços ou monólito? Para quem e quando?
- Como você documenta uma decisão técnica?
- O que é um agregado e por que ele importa?
- Como você convence o time a pagar uma dívida técnica?
