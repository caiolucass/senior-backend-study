# Senior Backend Study

Repositório de estudos da minha transição de **engenheiro de software pleno para sênior** no backend (Java, Spring, AWS, Redis, Kubernetes).

Cada sessão de estudo vira um arquivo `.md` com o conteúdo estudado, um quiz para revisão e uma atualização do PDF acumulado. Com o tempo, este repositório vira o meu material de consulta e de preparação para entrevistas.

## Como o repositório funciona

```
AGENTS.md / CLAUDE.md (contexto e regras) → spec.md (o quê) → plan.md (como) → tasks/ (passos)
                                  skills/ (procedimentos reutilizáveis)
```

- [spec.md](spec.md): objetivo, escopo e critérios de sucesso.
- [plan.md](plan.md): cronograma de 18 semanas + semana 0, rotina, trilhas e fluxo de fim de sessão.
- [tasks/](tasks/README.md): um arquivo por semana, com o checklist das sessões.
- [skills/](skills/): procedimentos que a IA segue em cada comando.

## Estrutura

```
senior-backend-study/
├── README.md                    visão geral e índice das sessões
├── AGENTS.md                    instruções para qualquer agente de IA (Codex, Cursor, Copilot)
├── CLAUDE.md                    contexto e regras para a IA conduzir as sessões
├── spec.md                      o quê: objetivo, escopo, critérios de sucesso
├── plan.md                      como: cronograma, rotina, trilhas
├── skills/                      iniciar-sessao, encerrar-sessao, system-design, simulacao-entrevista
├── tasks/                       um arquivo por semana + system-design, simulacoes e lacunas
├── semana-00-diagnostico/
│   └── sessao-01.md
├── semana-01-redes-e-so/
│   ├── sessao-01.md
│   └── ...
├── system-design/
│   └── 01-url-shortener.md      um caso por sábado
├── quizzes/
│   └── semana-01-sessao-01.md   perguntas + gabarito
└── pdf/
    └── estudo-acumulado.pdf     tudo o que já foi estudado, sempre atualizado
```

## Workflow com IA

O repositório segue o padrão de AI workflow usado com o Claude Code:

- `AGENTS.md`: o mesmo contexto em formato aberto, lido por Codex, Cursor e outros agentes. O `CLAUDE.md` complementa com o que é específico do Claude Code.
- `CLAUDE.md`: quem eu sou, o plano, as regras das sessões e de commit. A IA lê esse arquivo antes de tudo.
- `spec.md` → `plan.md` → `tasks/`: o que entregar, como e em quais passos. A IA lê nessa ordem antes de cada sessão.
- `tasks/`: fonte da verdade do progresso, um arquivo por semana (`tasks/semana-XX-tema.md`), mais `system-design.md`, `simulacoes.md` e `lacunas.md`. Cada sessão é marcada aqui.
- `skills/`: procedimentos reutilizáveis. Diga "começar sessão", "encerrar sessão", "system design" ou "simulação" e a skill correspondente é seguida.

As skills ficam em `skills/` (padrão aberto); o CLAUDE.md e o AGENTS.md apontam para elas, então funcionam em qualquer agente.

## Índice das sessões

| Semana | Sessão | Tema | Notas | Quiz |
|---|---|---|---|---|
| — | — | Nenhuma sessão ainda | — | — |

## Progresso

Progresso detalhado em [tasks/](tasks/README.md).
