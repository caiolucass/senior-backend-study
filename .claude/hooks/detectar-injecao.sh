#!/usr/bin/env bash
# Chama o detector de prompt injection com o Python que existir (python3 no Linux/Mac, python no Windows).
# Sem Python, não faz nada (o detector é um aviso, não um bloqueio).
dir="$(cd "$(dirname "$0")" && pwd)"
for py in python3 python; do
  if command -v "$py" >/dev/null 2>&1 && "$py" -c 1 >/dev/null 2>&1; then
    exec "$py" "$dir/detectar-injecao.py" "$@"
  fi
done
cat >/dev/null
exit 0
