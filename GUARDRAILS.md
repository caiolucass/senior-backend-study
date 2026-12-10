# Guardrails de git

Regras de git deste repositório e o que as faz valer. Valem para o Caio e para qualquer agente (Claude Code, Copilot, outros). A constituição (`.specify/memory/constitution.md`) resume estas regras; os detalhes ficam aqui.

## Padrões

### Branches

- `master` é protegida: ninguém faz commit nem push direto nela. Tudo entra por pull request, com 1 aprovação, e o merge é do Caio.
- Toda mudança nasce numa branch `feature/<nome-em-kebab-case>`, criada a partir da `master` atualizada.
  - Sessão: `feature/semana-01-sessao-02`
  - Spec: `feature/spec-003-jvm`
  - System design: `feature/system-design-04-job-scheduler`
  - Outros: `feature/<o-que-muda>` (ex.: `feature/git-guardrails`)
- Exceção: sessões do Claude via Remote Control só conseguem subir `claude/project-thread-*`.
- Depois do merge, a branch é apagada. Fica só a `master`.

### Commits

- Título `<escopo>: <o que mudou>`, em português, até 100 caracteres.
- Escopos: `semana XX - sessão YY`, `spec NNN`, `system design`, `simulação`, `specs`, `skills`, `site`, `animações`, `roadmap`, `tools`, `guardrails`, `docs`, `chore`, `refactor`, `fix`.
- Um commit por sessão. Exemplos: `semana 01 - sessão 02: TCP handshake e TIME_WAIT`, `spec 003: JVM, GC e virtual threads`.
- Adicione arquivos por caminho (`git add specs/ README.md`) em vez de `git add .` quando houver algo além do que a sessão gerou.

### Fluxo de publicação

```bash
git switch master && git pull
git switch -c feature/semana-01-sessao-02
# ... trabalho ...
git add specs/ README.md pdf/ site/
git commit -m "semana 01 - sessão 02: TCP handshake e TIME_WAIT"
git push -u origin feature/semana-01-sessao-02
# abrir o PR para master; o Caio revisa e faz o merge
```

### Nunca

- Force-push, em qualquer forma (`--force`, `-f`, `--force-with-lease`, refspec com `+`, `--mirror`), nem `push --prune/--all`.
- Mover a `master` à força (`branch -f master`, `update-ref`) ou trocar para ela e commitar/mergear no mesmo comando.
- Reescrever histórico publicado (`filter-branch`, `filter-repo`, `rebase` de branch já enviada).
- Descartar trabalho local sem volta (`reset --hard`, `clean -f`, `checkout .`, `restore .`, `branch -D`, `stash drop/clear`).
- Pular hooks (`--no-verify`, `commit -n`, mudar `core.hooksPath`).
- Apagar coisas no GitHub (`gh ... delete`, `gh api -X DELETE`).
- Agente desligar ou afrouxar o próprio guardrail (editar, mover ou apagar `.claude/settings.json`, `.claude/hooks/`, `.githooks/`, `tools/git/`, este arquivo). Mudança de regra entra por patch/PR revisado pelo Caio.
- Commitar segredos (`.env`, chaves, tokens de AWS, GitHub, Anthropic, ElevenLabs, Notion) ou arquivos acima de 25 MB.

## O que faz valer

Três camadas, para uma falha não depender de uma só.

| Camada | Onde | Quem pega | O que bloqueia |
|---|---|---|---|
| Hook do Claude Code | `.claude/hooks/git-guardrails.sh`, ligado em `.claude/settings.json` (PreToolUse em Bash) | Agente, antes do comando rodar | Tudo da lista "Nunca", commit/push na master, merge de PR, apagar branch remota, mexer em proteção, segredos e visibilidade do repo via `gh` |
| Hooks de git | `.githooks/` (`pre-commit`, `commit-msg`, `pre-push`) | Qualquer pessoa ou agente que commita neste clone | Commit na master, segredos, arquivos grandes, marcadores de conflito, mensagem fora do padrão, push na master, force-push, branch fora do padrão |
| CI | `.github/workflows/guardrails.yml` em todo PR para a master | Servidor, mesmo se os hooks locais forem pulados | Nome da branch, mensagens de commit, testes do hook, varredura de segredos (gitleaks) |

O hook também vê comandos dentro de `bash -c "..."`. Efeito colateral aceito: um texto como `-m "explica git push --force"` também é bloqueado; reescreva a mensagem.

Além disso, `.claude/settings.json` tem regras `deny` para os comandos mais perigosos e para ler `.env`, chaves e certificados, e a proteção da `master` no GitHub exige PR com 1 aprovação.

## No GitHub (uma vez, pelo Caio)

Em Settings > Branches (ou Rules) da `master`: exigir PR com 1 aprovação, bloquear force-push e exclusão, e marcar os jobs `padroes` e `segredos` do workflow Guardrails como status checks obrigatórios. Sem isso, a CI só avisa e não impede o merge.

## Instalação (uma vez por máquina)

```bash
bash tools/git/instalar-guardrails.sh   # liga .githooks/ neste clone
bash tools/git/testar-guardrails.sh     # confere o hook do Claude Code
```

O hook do Claude Code já vale ao abrir o Claude Code nesta pasta; ele usa `jq` ou `python` se existirem, e funciona só com o Git Bash se não houver nenhum dos dois.

## Quando o Caio precisa passar por cima

Os guardrails param o agente, não o dono do repo. Se for mesmo necessário (ex.: apagar uma branch antiga, desfazer um commit local), o Caio roda o comando no próprio terminal. Para os hooks de git, `--no-verify` funciona para ele e é bloqueado para o agente. Registre o motivo na descrição do PR seguinte.

## Mudar uma regra

Regra nova ou alterada: edite o hook, acrescente o caso em `tools/git/testar-guardrails.sh`, atualize esta página e suba a versão menor da constituição.
