#!/usr/bin/env bash
# Guardrail do Claude Code: bloqueia comandos git/gh perigosos antes de rodarem.
# Recebe o JSON do PreToolUse (ferramenta Bash) no stdin.
# Saída 0 = libera. Saída 2 = bloqueia e o motivo (stderr) volta para o Claude.
# Padrões e motivos: GUARDRAILS.md na raiz do repositório.

entrada="$(cat)"

# 1) Extrai o comando: jq, depois python, depois sed. Sem nenhum, usa o JSON inteiro.
cmd=""
if command -v jq >/dev/null 2>&1; then
  cmd="$(printf '%s' "$entrada" | jq -r '.tool_input.command // empty' 2>/dev/null)"
fi
if [ -z "$cmd" ]; then
  for py in python3 python; do
    if command -v "$py" >/dev/null 2>&1; then
      cmd="$(printf '%s' "$entrada" | "$py" -c 'import json,sys; print(json.load(sys.stdin).get("tool_input",{}).get("command",""))' 2>/dev/null)"
      [ -n "$cmd" ] && break
    fi
  done
fi
if [ -z "$cmd" ]; then
  cmd="$(printf '%s' "$entrada" | sed -n 's/.*"command"[[:space:]]*:[[:space:]]*"\(\([^"\\]\|\\.\)*\)".*/\1/p' | sed 's/\\"/"/g; s/\\\\/\\/g')"
fi
[ -z "$cmd" ] && cmd="$entrada"

# Junta linhas e espaços repetidos para os padrões valerem em comandos multilinha.
# Aspas viram espaço: "bash -c 'git push -f'" é tratado como o comando de dentro.
# Efeito colateral aceito: um texto como -m "explica git push --force" também é bloqueado.
c="$(printf '%s' "$cmd" | tr '\n\t"'"'"'`' '     ' | tr -s ' ')"

# Nada de git, gh ou .git no comando: libera sem custo.
printf '%s' "$c" | grep -Eq '(^|[^[:alnum:]_-])(git|gh)([[:space:]]|$)|\.git|\.claude/|tools/git|tools/seguranca|GUARDRAILS|SECURITY' || exit 0

bloquear() {
  {
    echo "BLOQUEADO pelo guardrail de git: $1"
    echo "Comando: $cmd"
    echo "Padrões em GUARDRAILS.md. Se o Caio quiser mesmo isso, ele roda o comando à mão."
  } >&2
  exit 2
}

tem() { printf '%s' "$c" | grep -Eq -- "$1"; }

# Separador de comando: o padrão de um subcomando não atravessa ; & |
S='[^;&|]*'

# 2) Histórico remoto: force-push, refspec com +, apagar branch remota.
tem "git${S}[[:space:]]push${S}[[:space:]](-f|--force|--force-with-lease|--force-if-includes)([[:space:]=]|$)" \
  && bloquear "force-push reescreve o histórico remoto. Nunca use force-push."
tem "git${S}[[:space:]]push${S}[[:space:]]-[a-zA-Z]*f[a-zA-Z]*([[:space:]]|$)" \
  && bloquear "force-push (-f combinado) reescreve o histórico remoto."
tem "git${S}[[:space:]]push${S}[[:space:]]\+[^[:space:]]" \
  && bloquear "refspec com '+' é force-push disfarçado."
tem "git${S}[[:space:]]push${S}([[:space:]](-d|--delete)([[:space:]]|$)|[[:space:]]:[^[:space:]])" \
  && bloquear "apagar branch remota é decisão do Caio, não do agente."
tem "git${S}[[:space:]]push${S}[[:space:]](--mirror|--prune|--all)([[:space:]]|$)" \
  && bloquear "push --mirror/--prune/--all espelha ou apaga branches remotas em massa."

# 3) Master/main: ninguém escreve direto nelas. Tudo entra por PR de feature/<nome>.
tem "git${S}[[:space:]]push${S}[[:space:]:/](master|main)([[:space:]]|$)" \
  && bloquear "push direto na master/main. Suba uma branch feature/<nome> e abra um PR."

branch=""
dir="${CLAUDE_PROJECT_DIR:-.}"
branch="$(git -C "$dir" symbolic-ref --short -q HEAD 2>/dev/null)"
if [ "$branch" = "master" ] || [ "$branch" = "main" ]; then
  cria_branch=0
  tem "git${S}[[:space:]](checkout[[:space:]]+-b|switch[[:space:]]+(-c|--create))[[:space:]]" && cria_branch=1
  if [ "$cria_branch" = 0 ]; then
    tem "git${S}[[:space:]](commit|merge|rebase|cherry-pick|revert|am)([[:space:]]|$)" \
      && bloquear "você está na $branch. Crie antes a branch: git switch -c feature/<nome>."
    tem "git${S}[[:space:]]push([[:space:]]|$)" && ! tem "(feature|claude)/" \
      && bloquear "push a partir da $branch. Suba só branches feature/<nome>."
  fi
fi

# Trocar para a master e escrever nela no mesmo comando (a checagem acima só vê a branch atual).
tem "git${S}[[:space:]](checkout|switch)[[:space:]]+(master|main)([[:space:];&|]|$).*git${S}[[:space:]](commit|merge|rebase|cherry-pick|revert|am|push)([[:space:]]|$)" \
  && ! tem "(checkout[[:space:]]+-b|switch[[:space:]]+(-c|--create))[[:space:]]+(feature|claude)/" \
  && bloquear "trocar para a master e escrever nela. Trabalhe numa branch feature/<nome>."
# Mover a master local à força.
tem "git${S}[[:space:]](update-ref${S}(refs/heads/)?(master|main)|branch${S}[[:space:]](-f|--force)${S}[[:space:]](master|main)|branch${S}[[:space:]](master|main)${S}[[:space:]](-f|--force))([[:space:]]|$)" \
  && bloquear "mover a master à força reescreve o histórico dela."

# 4) Perda de trabalho local.
tem "git${S}[[:space:]]reset${S}[[:space:]]--(hard|merge|keep)([[:space:]]|$)" \
  && bloquear "reset --hard descarta mudanças sem volta. Use git stash ou um commit na branch."
tem "git${S}[[:space:]]clean${S}[[:space:]]-[a-zA-Z]*[fX]" \
  && bloquear "git clean -f apaga arquivos não versionados sem volta."
tem "git${S}[[:space:]]checkout${S}[[:space:]](\.|--)([[:space:]]|$)" \
  && bloquear "git checkout ./-- descarta mudanças locais."
if tem "git${S}[[:space:]]restore([[:space:]]|$)" && ! tem "git${S}[[:space:]]restore${S}--staged" ; then
  bloquear "git restore sem --staged descarta mudanças locais."
fi
tem "git${S}[[:space:]]restore${S}--worktree" \
  && bloquear "git restore --worktree descarta mudanças locais."
tem "git${S}[[:space:]]branch${S}[[:space:]](-D|-[a-zA-Z]*D[a-zA-Z]*|--delete[[:space:]]+--force|--force[[:space:]]+--delete|-d[[:space:]]+-f)([[:space:]]|$)" \
  && bloquear "git branch -D apaga branch sem checar merge. Use -d, que recusa branch não mergeada."
tem "git${S}[[:space:]]stash[[:space:]]+(drop|clear)([[:space:]]|$)" \
  && bloquear "stash drop/clear apaga trabalho guardado."

# 5) Reescrita de histórico e do próprio repositório.
tem "git${S}[[:space:]](filter-branch|filter-repo|replace)([[:space:]]|$)" \
  && bloquear "reescrita de histórico."
tem "git${S}[[:space:]](reflog[[:space:]]+(expire|delete)|update-ref[[:space:]]+-d|gc[[:space:]]${S}--prune)" \
  && bloquear "apaga o reflog ou refs, que são a rede de segurança do git."
tem "rm[[:space:]]${S}(^|[[:space:]/])\.git([[:space:]/]|$)" \
  && bloquear "apagar a pasta .git destrói o repositório local."

# 6) Pular as verificações.
tem "git${S}[[:space:]](commit|push|merge|am)${S}--no-verify" \
  && bloquear "--no-verify pula os hooks de commit e push."
tem "git${S}[[:space:]]commit${S}[[:space:]]-[a-zA-Z]*n[a-zA-Z]*([[:space:]]|$)" \
  && bloquear "git commit -n pula os hooks (é o --no-verify)."
if tem "hooksPath" && ! tem "hooksPath[[:space:]=]+\.githooks([[:space:]]|$)"; then
  bloquear "mudar core.hooksPath desliga os hooks do repositório."
fi

# 7) GitHub via gh: merge, exclusões e proteção da master são do Caio.
tem "gh[[:space:]]+pr[[:space:]]+merge" \
  && bloquear "merge de PR é do Caio, pela interface do GitHub."
tem "gh[[:space:]]+api${S}/merges?([[:space:]\"']|$)" \
  && bloquear "merge via API é do Caio."
tem "gh[[:space:]]+repo[[:space:]]+(delete|archive|rename|edit${S}--visibility)" \
  && bloquear "mudança no repositório (apagar, arquivar, renomear, visibilidade)."
tem "gh[[:space:]]+api${S}(-X|--method)[[:space:]=]*DELETE" \
  && bloquear "DELETE na API do GitHub (repo, branch, release, proteção) é decisão do Caio."
tem "gh[[:space:]]+[a-z-]+[[:space:]]+delete([[:space:]]|$)" \
  && bloquear "gh ... delete apaga recurso no GitHub. É decisão do Caio."
tem "gh[[:space:]]+api${S}(-X|--method)[[:space:]=]*(PUT|PATCH)${S}(protection|rulesets|/git/refs|/collaborators|/hooks)" \
  && bloquear "mexe em proteção da master, refs, colaboradores ou webhooks."
tem "gh[[:space:]]+api${S}(protection|rulesets|/git/refs|/collaborators)${S}(-X|--method)[[:space:]=]*(DELETE|PUT|PATCH)" \
  && bloquear "mexe em proteção da master, refs ou colaboradores."
tem "gh[[:space:]]+(secret|variable)[[:space:]]+(set|delete|remove)" \
  && bloquear "segredos e variáveis do repositório são do Caio."

# 8) O próprio guardrail: o agente não desliga nem afrouxa as regras sozinho.
#    Mudanças nesses arquivos entram por patch/PR revisado pelo Caio (git am e git apply passam).
G='(\.claude/settings[a-z.]*json|\.claude/hooks/|\.githooks/|tools/git/|tools/seguranca/|GUARDRAILS\.md|SECURITY\.md)'
tem "(^|[[:space:];&|(])(rm|mv|truncate|unlink|shred)[[:space:]]${S}${G}" \
  && bloquear "apagar ou mover arquivos do guardrail."
tem "(sed|perl)[[:space:]]+${S}-[a-zA-Z]*i${S}${G}" \
  && bloquear "editar o guardrail no lugar (sed -i/perl -i)."
tem "(>|>>|tee[[:space:]]${S}|cp[[:space:]]${S}|chmod[[:space:]]+(-x|a-x|[0-6]{3}))[[:space:]]*${G}" \
  && bloquear "sobrescrever ou desligar arquivos do guardrail."

exit 0
