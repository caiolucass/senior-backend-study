#!/usr/bin/env bash
# Revisa skills e plugins antes de instalar ou aceitar mudança. Uso:
#   bash tools/seguranca/verificar-skills.sh [pasta...]     (padrão: .claude/skills)
# Saída 1 se achar sinal de risco. Não substitui ler o SKILL.md: aponta onde olhar.
raiz="$(cd "$(dirname "$0")/../.." && pwd)"
[ $# -eq 0 ] && set -- "$raiz/.claude/skills"
py=""; for p in python3 python; do command -v "$p" >/dev/null 2>&1 && "$p" -c 1 >/dev/null 2>&1 && { py="$p"; break; }; done
risco=0
aviso() { echo "  [$1] $2"; [ "$1" = "ALTO" ] && risco=1; }

for pasta in "$@"; do
  [ -d "$pasta" ] || { echo "$pasta: não é pasta"; continue; }
  echo "== $pasta"
  # 1) Código executável junto da skill: precisa ser lido linha a linha.
  find "$pasta" -type f \( -name '*.sh' -o -name '*.ps1' -o -name '*.bat' -o -name '*.cmd' -o -name '*.py' -o -name '*.js' -o -name '*.mjs' -o -name '*.ts' -o -perm -u+x \) | while read -r f; do
    echo "  [MÉDIO] script: ${f#$raiz/} (leia antes de usar)"; done
  # 2) Hooks e servidores MCP trazidos pela skill/plugin rodam sem você chamar.
  grep -rlE '"(hooks|PreToolUse|PostToolUse|SessionStart|UserPromptSubmit|mcpServers)"' "$pasta" 2>/dev/null | while read -r f; do
    echo "  [ALTO] define hooks ou servidor MCP: ${f#$raiz/}"; done | tee /tmp/.vs_alto_$$ ; [ -s /tmp/.vs_alto_$$ ] && risco=1; rm -f /tmp/.vs_alto_$$
  # 3) Comandos perigosos citados no texto.
  grep -rnoEi '(curl|wget|iwr|irm)[^`]{0,60}\|[[:space:]]*(ba)?sh|base64[[:space:]]+(-d|--decode)|eval[[:space:]]*\(|Invoke-Expression|--dangerously-skip-permissions|bypassPermissions|chmod[[:space:]]+777|/dev/tcp/' "$pasta" 2>/dev/null | head -10 | while read -r l; do
    echo "  [ALTO] comando perigoso: ${l#$raiz/}"; done | tee /tmp/.vs_alto_$$ ; [ -s /tmp/.vs_alto_$$ ] && risco=1; rm -f /tmp/.vs_alto_$$
  # 4) Instruções escondidas e caracteres invisíveis.
  if [ -n "$py" ]; then
    saida="$(find "$pasta" -type f \( -name '*.md' -o -name '*.txt' -o -name '*.json' -o -name '*.yml' -o -name '*.yaml' \) -print0 | xargs -0 -r "$py" "$raiz/.claude/hooks/detectar-injecao.py")"
    if [ -n "$saida" ]; then risco=1; printf '%s\n' "$saida" | sed "s#^$raiz/##; s#^#  [ALTO] #"; fi
  else
    echo "  [aviso] sem Python: pulei a busca por instruções escondidas"
  fi
done
if [ "$risco" = 1 ]; then echo "Resultado: há sinais de risco. Leia os arquivos marcados antes de instalar/aceitar."; exit 1; fi
echo "Resultado: nenhum sinal de risco automático. Ainda assim, leia o SKILL.md."
