# Senior Backend Study

Repositório de estudos da minha transição de **engenheiro de software pleno para sênior** no backend (Java, Spring, AWS, Redis, Kubernetes).

Cada sessão de estudo vira um arquivo `.md` com o conteúdo estudado, um quiz para revisão e uma atualização do PDF acumulado. Com o tempo, este repositório vira o meu material de consulta e de preparação para entrevistas.

## Spec-Driven Development

O estudo é organizado em Spec-Driven Development, no padrão do [GitHub spec-kit](https://github.com/github/spec-kit). Antes de estudar, define-se **o quê** (spec), depois **como** (plan), depois **os passos** (tasks). Só então acontecem as sessões.

```
constituição  →  spec  →  plan  →  tasks  →  sessão
(regras)        (o quê)  (como)   (passos)   (notas + quiz)
```

- A [constituição](.specify/memory/constitution.md) define objetivo, critérios de sucesso, princípios, rotina e convenções.
- Cada semana é uma pasta em [specs/](specs/README.md) com `spec.md`, `plan.md` e `tasks.md`. As notas e quizzes das sessões ficam dentro da mesma pasta.
- System design (spec 019) e simulações de entrevista (spec 020) são trilhas de sábado com a mesma estrutura.

## Estrutura

```
senior-backend-study/
├── README.md                    visão geral e índice das sessões
├── AGENTS.md                    instruções para qualquer agente de IA (Codex, Cursor, Copilot)
├── CLAUDE.md                    instruções para o Claude Code
├── GUARDRAILS.md                padrões de git e o que os faz valer
├── SECURITY.md                  proteção contra prompt injection e skills mal-intencionadas
├── .specify/
│   ├── memory/
│   │   ├── constitution.md      princípios e regras (fonte maior)
│   │   └── lacunas.md           pontos fracos abertos
│   └── templates/               spec-template, plan-template, tasks-template
├── specs/
│   ├── README.md                roadmap com o status de cada spec
│   ├── 000-diagnostico/         spec.md, plan.md, tasks.md
│   ├── 001-redes-e-so/          spec.md, plan.md, tasks.md, notas/, quizzes/
│   ├── ...
│   ├── 018-revisao-final/
│   ├── 019-system-design/       spec.md, plan.md, tasks.md, casos/
│   └── 020-simulacoes-entrevista/  spec.md, plan.md, tasks.md, registros/
├── site/                        site navegável do plano (node site/build.mjs)
│   ├── animacoes/               animação passo a passo de cada tema estudado
│   └── roadmap/                 roadmap de system design (gerado por tools/roadmap/gerar.py)
├── tools/
│   ├── roadmap/                 areas.json (10 áreas × semanas) e o gerador do roadmap
│   ├── video/                   captura e narração dos vídeos MP4
│   ├── git/                     instalar e testar os guardrails de git
│   └── seguranca/               testar a segurança do agente e verificar skills
├── .claude/
│   ├── settings.json            hook e regras deny dos guardrails
│   ├── hooks/                   git-guardrails.sh, seguranca.sh e detectar-injecao.py
│   └── skills/                  preparar-semana, iniciar-sessao, encerrar-sessao, gerar-animacoes, system-design, simulacao-entrevista
├── .githooks/                   pre-commit, commit-msg e pre-push
├── videos/                      MP4 narrados de cada tema (fora do git)
└── pdf/
    └── estudo-acumulado.pdf     tudo o que já foi estudado, sempre atualizado
```

## Guardrails de git

Nada entra direto na `master`: cada sessão vira uma branch `feature/<nome>` e um PR. Um hook do Claude Code, hooks de git e um workflow de CI bloqueiam force-push, commits na master, segredos e comandos que perdem trabalho. Padrões e instalação (`bash tools/git/instalar-guardrails.sh`) em [GUARDRAILS.md](GUARDRAILS.md).

Contra prompt injection e skills mal-intencionadas: o agente trata conteúdo externo como dado, não lê credenciais, não envia dados para fora e não roda script baixado; um detector avisa quando algo lido traz instrução escondida. Regras e verificador de skills em [SECURITY.md](SECURITY.md).

## Site

O plano também existe como site navegável em [`site/`](site/README.md): trilha por semana, sessões com tarefas, agenda com datas e feriados, perguntas de entrevista, notas e quizzes. Abra `site/index.html` ou rode `node site/build.mjs` para atualizar.

## Animações, vídeos e roadmap

- **Animações** ([`site/animacoes/`](site/animacoes/index.html)): cada tema estudado vira uma animação passo a passo, mostrando o mecanismo, onde ele quebra em produção, a resposta de entrevista e onde eu errei. Cada passo tem narração em áudio (`site/animacoes/audio/`), ícones nos componentes e um painel de código Java/Spring/SQL com as linhas do passo destacadas. São criadas ao preparar a semana e ajustadas ao encerrar cada sessão. Ficam no site em https://caiolucass.github.io/senior-backend-study/animacoes/ e cada tema tem o MP4 narrado em `site/animacoes/videos/`.
- **Vídeos** (`videos/` na raiz fica fora do git; as cópias do site ficam versionadas em `site/animacoes/videos/`): MP4 narrado em português, gerado a partir de cada animação por `tools/video/`. Veja [tools/video/README.md](tools/video/README.md).
- **Roadmap** ([`site/roadmap/`](site/roadmap/index.html)): as 10 áreas de system design (fundamentos, redes e APIs, tráfego, bancos, cache, sistemas distribuídos, mensageria, padrões de arquitetura, confiabilidade e designs clássicos), cada item ligado à semana que o cobre e à animação, quando existe. Gerado a partir de `tools/roadmap/areas.json`.

O procedimento está na skill `gerar-animacoes` (diga "animação" ou "vídeo").

## Workflow com IA

- `AGENTS.md`: contexto em formato aberto, lido por Codex, Cursor e outros agentes.
- `CLAUDE.md`: o mesmo contexto para o Claude Code.
- `.specify/memory/constitution.md` → `specs/NNN/spec.md` → `plan.md` → `tasks.md`: a ordem em que a IA lê antes de cada sessão.
- `.claude/skills/`: procedimentos reutilizáveis. Diga "preparar semana", "começar sessão", "encerrar sessão", "system design", "simulação" ou "animação" e a skill correspondente é seguida.

As skills ficam em `.claude/skills/` (formato aberto SKILL.md). O Claude Code as reconhece sozinho, inclusive como comandos (`/iniciar-sessao`, `/encerrar-sessao`…); o CLAUDE.md e o AGENTS.md apontam para elas, então funcionam em qualquer agente.

## Índice das sessões

| Semana | Sessão | Tema | Notas | Quiz |
|---|---|---|---|---|
| 00 | 01 | Autoavaliação e lacunas principais | [notas](specs/000-diagnostico/notas/sessao-01.md) | [quiz](specs/000-diagnostico/quizzes/sessao-01.md) |
| 00 | 02 | Calibragem e ajuste do plano | [notas](specs/000-diagnostico/notas/sessao-02.md) | [quiz](specs/000-diagnostico/quizzes/sessao-02.md) |
| 00 | 03 | Reforço: transactional outbox | [notas](specs/000-diagnostico/notas/sessao-03.md) | [quiz](specs/000-diagnostico/quizzes/sessao-03.md) |
| 00 | 04 | Reforço: at-least-once, consumidor idempotente, SET NX EX e retry storm | [notas](specs/000-diagnostico/notas/sessao-04.md) | [quiz](specs/000-diagnostico/quizzes/sessao-04.md) |
| 00 | 05 | Reforço: histórias de 3 min (discordância técnica e incidente) | [notas](specs/000-diagnostico/notas/sessao-05.md) | [quiz](specs/000-diagnostico/quizzes/sessao-05.md) |
| 01 | 01 | O caminho da requisição e DNS | [notas](specs/001-redes-e-so/notas/sessao-01.md) | [quiz](specs/001-redes-e-so/quizzes/sessao-01.md) |
| 01 | 02 | TCP: handshake, RTT, perda, TIME_WAIT, portas efêmeras e backlog | [notas](specs/001-redes-e-so/notas/sessao-02.md) | [quiz](specs/001-redes-e-so/quizzes/sessao-02.md) |
| 01 | 03 | TLS, mTLS e HTTP/1.1, HTTP/2, HTTP/3 e pool de conexões | [notas](specs/001-redes-e-so/notas/sessao-03.md) | [quiz](specs/001-redes-e-so/quizzes/sessao-03.md) |

## Progresso

Roadmap e status de cada spec em [specs/README.md](specs/README.md).
