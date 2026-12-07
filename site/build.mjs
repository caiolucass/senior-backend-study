#!/usr/bin/env node
// Gera site/data.js a partir dos markdowns do repositório.
// Uso (na raiz do repo):  node site/build.mjs
// Sem dependências: só Node 18+.

import { readFileSync, writeFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const SITE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(SITE, "..");

// Segunda-feira da semana 0. As semanas seguintes começam 7 dias depois cada.
const INICIO = "2026-12-07";
const FERIADOS = {
  "2026-12-25": "Natal",
  "2027-01-01": "Confraternização",
  "2027-02-08": "Carnaval",
  "2027-02-09": "Carnaval",
  "2027-03-26": "Sexta-feira Santa",
  "2027-04-21": "Tiradentes",
};

// Módulos da barra lateral (agrupamento das specs).
const MODULOS = [
  { id: "inicio", nome: "Ponto de partida", cor: "#e9b872", specs: ["000"] },
  { id: "fundamentos", nome: "Fundamentos", cor: "#8fb7e3", specs: ["001", "002", "003"] },
  { id: "dados", nome: "Dados", cor: "#b9a3e0", specs: ["004", "005", "006"] },
  { id: "escala", nome: "Escala e comunicação", cor: "#f2a36b", specs: ["007", "008"] },
  { id: "resiliencia", nome: "Resiliência", cor: "#7cc4a4", specs: ["009", "010", "011"] },
  { id: "operacao", nome: "Operação e cloud", cor: "#e98a9a", specs: ["012", "013", "014", "015"] },
  { id: "senioridade", nome: "Senioridade", cor: "#c4b86a", specs: ["016", "017", "018"] },
  { id: "sabados", nome: "Sábados", cor: "#7d8aa8", specs: ["019", "020"] },
];

const ler = (p) => (existsSync(p) ? readFileSync(p, "utf8").replace(/\r\n/g, "\n") : "");
const listarMd = (dir) =>
  existsSync(dir)
    ? readdirSync(dir).filter((f) => f.endsWith(".md")).sort()
    : [];

function secoes(md) {
  const out = {};
  let atual = null;
  for (const linha of md.split("\n")) {
    const m = linha.match(/^## (.+)$/);
    if (m) { atual = m[1].trim(); out[atual] = []; continue; }
    if (atual) out[atual].push(linha);
  }
  for (const k in out) out[k] = out[k].join("\n").trim();
  return out;
}

const bullets = (txt = "") =>
  txt.split("\n").filter((l) => /^\s*(-|\d+\.)\s+/.test(l)).map((l) => l.replace(/^\s*(-|\d+\.)\s+/, "").trim());

function checklist(txt = "") {
  return txt.split("\n")
    .map((l) => l.match(/^\s*- \[( |x|~)\]\s*(.+)$/i))
    .filter(Boolean)
    .map((m) => ({ estado: m[1].toLowerCase() === "x" ? "feito" : m[1] === "~" ? "andamento" : "afazer", texto: m[2].trim() }));
}

function tabela(txt = "") {
  const linhas = txt.split("\n").filter((l) => l.trim().startsWith("|"));
  if (linhas.length < 2) return [];
  const cel = (l) => l.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
  const cab = cel(linhas[0]);
  return linhas.slice(2).map((l) => Object.fromEntries(cel(l).map((c, i) => [cab[i] || `c${i}`, c])));
}

function tarefas(md) {
  const grupos = [];
  let g = null;
  for (const linha of md.split("\n")) {
    const h = linha.match(/^## (.+?)(?:\s+—\s+(.+))?$/);
    if (h) { g = { titulo: h[1].trim(), tema: (h[2] || "").trim(), itens: [] }; grupos.push(g); continue; }
    const t = linha.match(/^\s*- \[( |x|~)\]\s*(?:(\d{4}-\d{2}-\d{2})\s+)?(T\d+)?\s*(.+)$/i);
    if (t && g) {
      g.itens.push({
        estado: t[1].toLowerCase() === "x" ? "feito" : t[1] === "~" ? "andamento" : "afazer",
        data: t[2] || null, id: t[3] || null, texto: t[4].trim(),
      });
    }
  }
  return grupos.filter((x) => x.itens.length);
}

function arquivos(dir) {
  return listarMd(dir).map((f) => {
    const md = ler(join(dir, f));
    const titulo = (md.match(/^# (.+)$/m) || [, f.replace(/\.md$/, "")])[1];
    const num = (f.match(/(\d+)/) || [, ""])[1];
    return { arquivo: f, num, titulo, md };
  });
}

const specsDir = join(ROOT, "specs");
const roadmap = tabela(ler(join(specsDir, "README.md")));
const statusPorNNN = Object.fromEntries(roadmap.map((r) => [r.NNN, r.Status]));

const specs = readdirSync(specsDir)
  .filter((d) => /^\d{3}-/.test(d) && statSync(join(specsDir, d)).isDirectory())
  .sort()
  .map((pasta) => {
    const nnn = pasta.slice(0, 3);
    const base = join(specsDir, pasta);
    const specMd = ler(join(base, "spec.md"));
    const planMd = ler(join(base, "plan.md"));
    const tasksMd = ler(join(base, "tasks.md"));
    const s = secoes(specMd);
    const p = secoes(planMd);
    const titulo = (specMd.match(/^# Spec \d+ — (.+)$/m) || [, pasta])[1].trim();
    const meta = specMd.match(/^\*\*Status:\*\*\s*([^·\n]+)/m);
    const semana = specMd.match(/\*\*Semana:\*\*\s*(\d+)/);
    const quando = specMd.match(/\*\*Quando:\*\*\s*([^·\n]+)/);
    const objetivo = (s["Objetivo da semana"] || s["Objetivo"] || "").split("\n")[0]
      .replace(/^No fim d[ae] (semana|trilha), eu devo conseguir\s*/i, "")
      .replace(/^./, (c) => c.toUpperCase());
    const dist = tabela(p["Distribuição por dia"] || p["Distribuição"] || "");
    return {
      nnn, pasta, titulo,
      tituloCurto: titulo.split(":")[0].trim(),
      semana: semana ? Number(semana[1]) : null,
      quando: quando ? quando[1].trim() : null,
      statusSpec: meta ? meta[1].trim() : "rascunho",
      status: statusPorNNN[nnn] || "não iniciada",
      objetivo,
      objetivoCompleto: (s["Objetivo da semana"] || s["Objetivo"] || "").trim(),
      porQue: s["Por que importa para um sênior"] || "",
      escopo: s["Escopo"] || "",
      foraEscopo: s["Fora do escopo"] || "",
      criterios: checklist(s["Critérios de domínio"]),
      perguntas: bullets(s["Perguntas de entrevista-alvo"]),
      abordagem: p["Abordagem"] || "",
      distribuicao: dist,
      materiais: bullets(p["Materiais"]),
      riscos: bullets(p["Riscos e pontos de atenção"]),
      tarefas: tarefas(tasksMd),
      notas: arquivos(join(base, "notas")),
      quizzes: arquivos(join(base, "quizzes")),
      casos: arquivos(join(base, "casos")),
      registros: arquivos(join(base, "registros")),
    };
  });

const data = {
  geradoEm: new Date().toISOString(),
  inicio: INICIO,
  feriados: FERIADOS,
  modulos: MODULOS,
  specs,
  constituicao: ler(join(ROOT, ".specify/memory/constitution.md")),
  lacunas: ler(join(ROOT, ".specify/memory/lacunas.md")),
  repo: "https://github.com/caiolucass/senior-backend-study",
};

writeFileSync(join(SITE, "data.js"), "// Gerado por site/build.mjs. Não edite à mão.\nwindow.ESTUDO = " + JSON.stringify(data) + ";\n");
const n = specs.reduce((a, s) => a + s.notas.length, 0);
console.log(`site/data.js: ${specs.length} specs, ${n} notas de sessão.`);
