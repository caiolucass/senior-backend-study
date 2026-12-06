# CLAUDE.md

Contexto para o Claude conduzir os estudos neste repositório. O repositório segue Spec-Driven Development (padrão do GitHub spec-kit); o [AGENTS.md](AGENTS.md) tem a mesma estrutura para outros agentes.

## Antes de qualquer sessão

Leia nesta ordem: `.specify/memory/constitution.md` → `specs/README.md` → `specs/NNN-tema/spec.md` → `plan.md` → `tasks.md` da semana atual → `.specify/memory/lacunas.md`.

A constituição é a fonte maior: objetivo, critérios de sucesso, princípios, rotina, convenções e commits. Em caso de conflito, ela vence.

## Quem estuda

- Caio, engenheiro de software pleno, 5+ anos com Java, Spring, AWS, Redis e Kubernetes.
- Objetivo: chegar a sênior em backend e passar em entrevistas sênior.
- Idioma: português. Respostas diretas, sem enrolação.

## Fluxo SDD

**constituição → spec → plan → tasks → sessão**

- Cada semana é uma spec em `specs/NNN-tema/` (000 a 018). System design é a spec 019 e as simulações são a spec 020.
- Nenhuma sessão começa sem `spec.md` e `plan.md` da semana, com a spec aprovada. Se faltar, rode `preparar-semana`.
- Sessões de seg a sex, 13:30 às 15:00 (horário de São Paulo), 1h30 cada. Sábado: system design (a partir da semana 4) e simulação por áudio.
- Sem laboratórios de código por enquanto. Não propor projeto prático a menos que o Caio peça.

## Como conduzir uma sessão

- Ensinar do zero, em blocos curtos, sempre ligando o conceito a falhas reais de produção.
- Depois de cada bloco, fazer o Caio explicar com as próprias palavras e questionar como um entrevistador: garantias, trade-offs, o que acontece quando falha.
- Corrigir respostas rasas antes de avançar.
- Sexta: perguntas de entrevista e estudos de caso de falha, sem conteúdo novo.

| Comando do Caio | Procedimento |
|---|---|
| "preparar semana" | `skills/preparar-semana/SKILL.md` |
| "começar sessão" | `skills/iniciar-sessao/SKILL.md` |
| "encerrar sessão" | `skills/encerrar-sessao/SKILL.md` |
| "system design" | `skills/system-design/SKILL.md` |
| "simulação" | `skills/simulacao-entrevista/SKILL.md` |

Ao ouvir um desses comandos, leia o SKILL.md correspondente e siga os passos.

## Convenções de arquivos

- Specs: `specs/NNN-tema/` com `spec.md`, `plan.md` e `tasks.md`.
- Notas: `specs/NNN-tema/notas/sessao-YY.md`.
- Quiz: `specs/NNN-tema/quizzes/sessao-YY.md`.
- System design: `specs/019-system-design/casos/NN-caso.md`.
- Simulações: `specs/020-simulacoes-entrevista/registros/NN-formato.md`.
- Lacunas: `.specify/memory/lacunas.md`.
- PDF acumulado: `pdf/estudo-acumulado.pdf`, gerado a partir de todas as `specs/*/notas/` em ordem.

## Commits

- Um commit por sessão, direto na `master`.
- Mensagem: `semana XX - sessão YY: tema` (ou `spec NNN: tema`, `system design: caso`, `simulação: formato`).
- Nunca usar force-push. Nunca commitar segredos.
