# Spec 007 — Load balancing, proxies e escala horizontal

**Status:** rascunho · **Semana:** 7 · **Plano:** [plan.md](plan.md) · **Tarefas:** [tasks.md](tasks.md)

## Objetivo da semana

No fim da semana, eu devo conseguir desenhar um serviço stateless escalável, com health checks.

## Por que importa para um sênior

Escalar horizontalmente parece só aumentar réplicas, mas estado em memória, health checks errados e balanceamento ruim derrubam serviços. Um sênior desenha para escalar e para falhar de forma isolada.

## Escopo

- Escala vertical vs horizontal; estimativa de capacidade
- Load balancers L4 vs L7; algoritmos: round robin, least connections, consistent hashing
- Proxies reversos e API gateway
- Health checks: liveness vs readiness, verificação rasa vs profunda
- Estado e sessão: sticky sessions vs stateless (JWT, sessão em Redis)

## Fora do escopo

- Autoscaling em Kubernetes (fica para a spec 014).

## Critérios de domínio

- [ ] Consigo desenhar um serviço stateless escalável, com health checks
- [ ] Consigo escolher entre balanceamento L4 e L7 e justificar
- [ ] Consigo explicar consistent hashing e quando usar
- [ ] Consigo desenhar health checks que não causem falha em cascata
- [ ] Consigo transformar um serviço com sessão em memória em stateless
- [ ] Consigo estimar quantas instâncias são necessárias para um QPS alvo
- [ ] Consigo conduzir o system design da semana (rate limiter distribuído (versão curta do caso 02)) dizendo requisitos, arquitetura e onde falha

## Perguntas de entrevista-alvo

- Como você torna escalável um serviço que guarda sessão em memória?
- Um health check que verifica o banco é uma boa ideia?
- Qual a diferença entre ALB e NLB?
- Como você se prepara para 10x de tráfego?
