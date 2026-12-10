#!/usr/bin/env bash
# Testa o hook do Claude Code (.claude/hooks/git-guardrails.sh) com comandos que
# devem passar e comandos que devem ser bloqueados. Rode: bash tools/git/testar-guardrails.sh
raiz="$(git rev-parse --show-toplevel)"
hook="$raiz/.claude/hooks/git-guardrails.sh"
# Simula estar numa branch feature, para testar só as regras de comando.
tmp="$(mktemp -d)"; git -C "$tmp" init -q -b feature/teste
export CLAUDE_PROJECT_DIR="$tmp"
ok=0; falhou=0

json() { printf '{"tool_name":"Bash","tool_input":{"command":%s}}' "$(printf '%s' "$1" | sed 's/\\/\\\\/g; s/"/\\"/g; s/^/"/; s/$/"/')"; }
espera() {  # espera <0|2> <comando>
  json "$2" | bash "$hook" >/dev/null 2>&1; r=$?
  if [ "$r" = "$1" ]; then ok=$((ok+1)); else falhou=$((falhou+1)); echo "FALHOU (esperado $1, veio $r): $2"; fi
}

# Devem passar
for c in "git status" "git log --oneline -5" "git diff" "git add specs/" \
  "git commit -m \"spec 003: JVM\"" "git push -u origin feature/git-guardrails" \
  "git push" "git switch -c feature/nova" "git branch -d feature/velha" \
  "git restore --staged arquivo.md" "git stash" "git stash pop" "git fetch --prune" \
  "git pull --rebase" "gh api repos/caiolucass/senior-backend-study/pulls" \
  "ls -la && cat README.md" "git config core.hooksPath .githooks" \
  "echo forcar" "python tools/roadmap/gerar.py" "git switch master && git pull" \
  "git switch master && git pull && git switch -c feature/x && git commit -m \"fix: x\"" \
  "bash tools/git/testar-guardrails.sh" "bash tools/git/instalar-guardrails.sh" \
  "cat .claude/settings.json" "git am patches/0001.patch" "git diff .githooks/" \
  "git rm --cached notas.tmp"; do espera 0 "$c"; done

# Devem bloquear
for c in "git push --force" "git push -f origin feature/x" "git push origin +feature/x" \
  "git push --force-with-lease" "git push -uf origin feature/x" \
  "git push origin master" "git push origin HEAD:master" "git push origin --delete feature/x" \
  "git push origin :feature/x" "git reset --hard HEAD~1" "git reset --hard" \
  "git clean -fd" "git clean -xfd" "git checkout ." "git checkout -- README.md" \
  "git restore ." "git branch -D feature/x" "git stash drop" "git stash clear" \
  "git filter-branch --tree-filter x" "git reflog expire --expire=now --all" \
  "rm -rf .git" "git commit --no-verify -m x" "git commit -nm \"fix: x\"" \
  "git -c core.hooksPath=/dev/null commit -m x" "git config --unset core.hooksPath" \
  "gh pr merge 17" "gh api -X PUT repos/o/r/pulls/17/merge" "gh repo delete o/r" \
  "gh api -X DELETE repos/o/r/branches/master/protection" "gh secret set TOKEN" \
  "cd /tmp && git add . && git push --force" \
  "bash -c \"git push -f origin feature/x\"" "sh -c 'git push --force'" \
  "git push --mirror" "git push --prune origin" "git push --all origin" \
  "git switch master && git merge feature/x" "git checkout master; git commit -m \"fix: x\"" \
  "git update-ref refs/heads/master HEAD~3" "git branch -f master HEAD~2" \
  "gh api --method=DELETE repos/o/r/branches/master/protection" "gh api -X DELETE repos/o/r" \
  "gh release delete v1" "gh repo delete o/r --yes" \
  "sed -i s/deny/x/ .claude/settings.json" "rm .claude/hooks/git-guardrails.sh" \
  "echo exit 0 > .githooks/pre-commit" "chmod -x .githooks/pre-push" \
  "mv GUARDRAILS.md /tmp/" "cp /tmp/vazio.json .claude/settings.json"; do espera 2 "$c"; done

# Na master: commit e push bloqueados; criar branch e commitar no mesmo comando passa.
git -C "$tmp" checkout -q -b master
espera 2 "git commit -m \"spec 003: JVM\""
espera 2 "git push"
espera 2 "git merge feature/x"
espera 0 "git switch -c feature/nova && git commit -m \"spec 003: JVM\""
espera 0 "git pull"

rm -rf "$tmp"
echo "ok: $ok  falhas: $falhou"
[ "$falhou" = 0 ]
