# Spec 015 — Segurança e performance de aplicações

**Status:** rascunho · **Semana:** 15 · **Plano:** [plan.md](plan.md) · **Tarefas:** [tasks.md](tasks.md)

## Objetivo da semana

No fim da semana, eu devo conseguir revisar um serviço contra OWASP e achar um gargalo.

## Por que importa para um sênior

Vulnerabilidades e regressões de performance passam em code review quando ninguém procura por elas. Um sênior revisa com método e mede antes de otimizar.

## Escopo

- OWASP Top 10 e OWASP API Security Top 10
- Autenticação e autorização: OAuth2, OIDC, JWT
- Gestão de segredos e criptografia em trânsito e em repouso
- Profiling: JFR, async-profiler, flame graphs
- Testes de carga (Gatling, k6) e leitura de resultados

## Fora do escopo

- Pentest ofensivo.

## Critérios de domínio

- [ ] Consigo revisar um serviço contra OWASP e achar um gargalo
- [ ] Consigo revisar um endpoint contra o OWASP API Security Top 10
- [ ] Consigo explicar o fluxo OAuth2/OIDC e os riscos de JWT
- [ ] Consigo explicar como gerenciar segredos sem expô-los
- [ ] Consigo ler um flame graph e apontar o gargalo
- [ ] Consigo planejar um teste de carga e interpretar o resultado
- [ ] Consigo conduzir o system design da semana (API pública) dizendo requisitos, arquitetura e onde falha

## Perguntas de entrevista-alvo

- Como você protege uma API pública?
- Quais os riscos de usar JWT?
- O serviço ficou lento depois de um deploy. Como você acha o gargalo?
- Como você planeja um teste de carga?
