"""Gera o payload para sincronizar notas do repo com a base "Notas de estudo" no Notion.

O repo é a fonte da verdade; o Notion é só leitor. Uso:
    python tools/notion/exportar.py                 # todos os arquivos sincronizáveis
    python tools/notion/exportar.py <arquivo> ...   # só os arquivos indicados (ex.: git diff --name-only)

Imprime um JSON com uma entrada por arquivo: {"Caminho", "properties", "content"}.
Quem sincroniza (a skill encerrar-sessao) procura a linha pelo "Caminho" e
atualiza o conteúdo, ou cria a linha se ela não existir.
"""
import json
import posixpath
import re
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]
REPO = "https://github.com/caiolucass/senior-backend-study/blob/master/"
PADROES = [
    "specs/*/notas/sessao-*.md",
    "specs/*/quizzes/sessao-*.md",
    "specs/019-system-design/casos/*.md",
    "specs/020-simulacoes-entrevista/registros/*.md",
    ".specify/memory/lacunas.md",
]
# tema -> regex procurada no texto (minúsculas)
TEMAS = {
    "at-least-once": r"at-least-once|at-most-once|exactly-once",
    "idempotência": r"idempot",
    "outbox": r"outbox|dual write",
    "redis": r"redis|set nx",
    "lock distribuído": r"\block\b|fencing",
    "cache": r"\bcache\b",
    "retry e backoff": r"retry|backoff|jitter",
    "circuit breaker": r"circuit breaker",
    "timeout": r"timeout",
    "banco e índices": r"explain|índice|index",
    "replicação": r"réplica|replica",
    "redes e http": r"\btcp\b|\btls\b|\bdns\b",
    "jvm e gc": r"\bgc\b|virtual threads?",
    "estimativa": r"estimativa|qps",
    "load balancer": r"load balancer|balanceador",
    "comportamental": r"comportamental",
    "system design": r"system design",
    "rag": r"\brag\b|embedding|banco vetorial",
}


def tipo_de(caminho: str) -> str:
    if "/notas/" in caminho:
        return "Sessão"
    if "/quizzes/" in caminho:
        return "Quiz"
    if "/casos/" in caminho:
        return "Caso de system design"
    if "/registros/" in caminho:
        return "Simulação"
    return "Lacunas"


def converter(caminho: str, texto: str) -> tuple[str, str]:
    linhas = texto.splitlines()
    titulo = Path(caminho).stem
    if linhas and linhas[0].startswith("# "):
        titulo = linhas[0][2:].strip()
        linhas = linhas[1:]
    corpo = "\n".join(linhas).strip()
    pasta = posixpath.dirname(caminho)

    def link(m):
        alvo = m.group(2)
        if re.match(r"^(https?:|#|mailto:)", alvo):
            return m.group(0)
        return f"[{m.group(1)}]({REPO}{posixpath.normpath(posixpath.join(pasta, alvo))})"

    corpo = re.sub(r"\[([^\]]+)\]\(([^)]+)\)", link, corpo)
    corpo = corpo.replace("<", "\\<")  # Notion trata <tag> como bloco
    cabecalho = f"Fonte: [{caminho}]({REPO}{caminho}) · sincronizado do repo, não edite aqui."
    return titulo, cabecalho + "\n\n" + corpo + "\n"


def entrada(caminho: str) -> dict:
    texto = (RAIZ / caminho).read_text(encoding="utf-8")
    titulo, conteudo = converter(caminho, texto)
    props = {"Nome": titulo, "Tipo": tipo_de(caminho), "Caminho": caminho, "Link no GitHub": REPO + caminho}
    m = re.match(r"specs/(\d{3})-", caminho)
    if m:
        props["Spec"] = m.group(1)
    m = re.search(r"sessao-(\d+)", caminho)
    if m:
        props["Sessão"] = int(m.group(1))
    m = re.search(r"Data: (\d{4}-\d{2}-\d{2})", texto)
    if m:
        props["date:Data:start"] = m.group(1)
        props["date:Data:is_datetime"] = 0
    m = re.search(r"^- Quiz: (.+)$", texto, re.M) or re.search(r"Resultado: (.+)", texto)
    if m:
        props["Nota do quiz"] = re.sub(r"\*", "", m.group(1)).strip().rstrip(".")
    baixo = texto.lower()
    props["Temas"] = json.dumps([t for t, rx in TEMAS.items() if re.search(rx, baixo)], ensure_ascii=False)
    return {"Caminho": caminho, "properties": props, "content": conteudo}


def main(args):
    if args:
        caminhos = [a.replace("\\", "/") for a in args if any(Path(a).match(p) for p in PADROES)]
    else:
        caminhos = sorted(str(p.relative_to(RAIZ)).replace("\\", "/") for padrao in PADROES for p in RAIZ.glob(padrao))
    caminhos = [c for c in caminhos if (RAIZ / c).is_file() and not c.endswith(".gitkeep")]
    print(json.dumps([entrada(c) for c in caminhos], ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main(sys.argv[1:])
