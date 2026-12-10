#!/usr/bin/env bash
# Liga os hooks versionados em .githooks/ neste clone. Rode uma vez por máquina:
#   bash tools/git/instalar-guardrails.sh
set -e
raiz="$(git rev-parse --show-toplevel)"
cd "$raiz"
git config core.hooksPath .githooks
chmod +x .githooks/* .claude/hooks/*.sh 2>/dev/null || true
echo "Hooks ativos: $(git config core.hooksPath)"
ls .githooks
