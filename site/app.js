/* Rumo ao Sênior: renderiza o plano a partir de window.ESTUDO (gerado por build.mjs). */
(() => {
  "use strict";
  const D = window.ESTUDO;
  const $ = (s, el = document) => el.querySelector(s);
  const app = $("#app");
  const lateral = $("#lateral");
  $("#repo").href = D.repo;

  /* ---------- estado local (o que você marca no navegador) ---------- */
  const CHAVE = "rumo-ao-senior:v1";
  let salvo = {};
  try { salvo = JSON.parse(localStorage.getItem(CHAVE) || "{}"); } catch (e) { salvo = {}; }
  const E = Object.assign({ t: {}, c: {}, s: {}, aberto: {} }, salvo);
  const salvar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(E)); } catch (e) { /* sem armazenamento */ } };

  /* ---------- tema ---------- */
  const aplicarTema = () => document.documentElement.dataset.tema = E.tema || (matchMedia("(prefers-color-scheme: dark)").matches ? "escuro" : "claro");
  aplicarTema();
  $("#tema").onclick = () => { E.tema = document.documentElement.dataset.tema === "escuro" ? "claro" : "escuro"; salvar(); aplicarTema(); };

  /* ---------- utilidades ---------- */
  const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const DIAS = { Seg: 0, Ter: 1, Qua: 2, Qui: 3, Sex: 4, Sáb: 5 };
  const NOMES_DIA = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
  const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
  const dt = (iso) => { const [a, m, d] = iso.split("-").map(Number); return new Date(Date.UTC(a, m - 1, d)); };
  const iso = (d) => d.toISOString().slice(0, 10);
  const soma = (isoStr, dias) => { const d = dt(isoStr); d.setUTCDate(d.getUTCDate() + dias); return iso(d); };
  const curta = (isoStr) => { const d = dt(isoStr); return `${String(d.getUTCDate()).padStart(2, "0")}/${String(d.getUTCMonth() + 1).padStart(2, "0")}`; };
  const longa = (isoStr) => { const d = dt(isoStr); return `${NOMES_DIA[d.getUTCDay()]}, ${d.getUTCDate()} ${MESES[d.getUTCMonth()]}`; };
  const hoje = () => new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo" }).format(new Date());
  const segunda = (semana) => soma(D.inicio, semana * 7);
  const pad = (n) => String(n).padStart(2, "0");

  /* ---------- modelo ---------- */
  const modDe = {};
  D.modulos.forEach((m, i) => m.specs.forEach((n) => (modDe[n] = { ...m, idx: i + 1 })));
  const ehSabado = (s) => s.nnn === "019" || s.nnn === "020";
  const semanasRegulares = D.specs.filter((s) => s.semana !== null);
  const totalSemanas = Math.max(...semanasRegulares.map((s) => s.semana));

  function minutos(txt) { const m = txt.match(/\((\d+)\s*min\)/); return m ? Number(m[1]) : null; }
  function limpa(txt) { return txt.replace(/\s*\(\d+\s*min\)\s*$/, ""); }
  function rotuloBloco(txt) {
    const t = txt.toLowerCase();
    if (t.startsWith("revisão")) return "Revisão";
    if (t.startsWith("conteúdo") || t.startsWith("conceito")) return "Conceito";
    if (t.startsWith("explica")) return "Explicar";
    if (t.startsWith("quiz")) return "Quiz";
    if (t.startsWith("registro")) return "Registro";
    return limpa(txt).split(/[:,]/)[0].slice(0, 22);
  }

  // Cada spec vira uma lista de "passos" (sessões, casos ou simulações).
  function passos(s) {
    return s.distribuicao.map((row, i) => {
      let data = null, titulo = "", tipo = "conceito", diaCurto = "";
      if (s.nnn === "019") {
        const w = Number((row["Sábado"] || "").match(/\d+/)?.[0]);
        data = isNaN(w) ? null : soma(segunda(w), 5);
        titulo = (row["Caso"] || "").replace(/^\d+\s*—\s*/, "");
        tipo = "sabado"; diaCurto = `Caso ${pad(i + 1)}`;
      } else if (s.nnn === "020") {
        const w = Number((row["Sábado"] || "").match(/\d+/)?.[0]);
        data = isNaN(w) ? null : soma(segunda(w), 5);
        titulo = `Simulação ${row["Simulação"]} · ${row["Formato"]}`;
        tipo = "sabado"; diaCurto = `Sim ${row["Simulação"]}`;
      } else {
        data = s.semana !== null && row["Dia"] in DIAS ? soma(segunda(s.semana), DIAS[row["Dia"]]) : null;
        titulo = row["Tema"] || "";
        tipo = s.nnn === "000" ? "diag" : /casos? de falha|perguntas de entrevista/i.test(titulo) ? "casos" : "conceito";
        diaCurto = row["Dia"] || "";
      }
      const grupo = s.tarefas[i] || { itens: [] };
      const itens = grupo.itens.map((it, j) => {
        const k = `${s.nnn}:${i}:${j}`;
        const feito = k in E.t ? E.t[k] : it.estado === "feito";
        return { ...it, k, feito, min: minutos(it.texto), rot: rotuloBloco(it.texto), txt: limpa(it.texto) };
      });
      const num = pad(i + 1);
      const nota = s.notas.find((n) => Number(n.num) === i + 1);
      const quiz = s.quizzes.find((n) => Number(n.num) === i + 1);
      const caso = s.casos.find((n) => Number(n.num) === i + 1);
      const registro = s.registros.find((n) => Number(n.num) === i + 1);
      return {
        i, num, data, titulo, tipo, diaCurto, itens, nota, quiz, caso, registro, linha: row,
        feito: itens.length > 0 && itens.every((x) => x.feito),
        andamento: itens.some((x) => x.feito) || itens.some((x) => x.estado === "andamento"),
      };
    });
  }
  function criterios(s) {
    return s.criterios.map((c, j) => {
      const k = `${s.nnn}:${j}`;
      return { ...c, k, feito: k in E.c ? E.c[k] : c.estado === "feito" };
    });
  }
  function resumo(s) {
    const ps = passos(s);
    const feitos = ps.filter((p) => p.feito).length;
    const status = feitos === ps.length && ps.length ? "concluida" : ps.some((p) => p.andamento) ? "andamento" : "nao";
    return { ps, feitos, total: ps.length, status };
  }
  const specPor = (nnn) => D.specs.find((s) => s.nnn === nnn);

  // Todos os passos com data, para "hoje" e para a agenda.
  function agendaPlana() {
    const out = [];
    D.specs.forEach((s) => passos(s).forEach((p) => p.data && out.push({ s, p })));
    return out.sort((a, b) => a.p.data.localeCompare(b.p.data));
  }

  /* ---------- markdown mínimo ---------- */
  function resolverLink(href, base) {
    if (/^(https?:|mailto:|#)/.test(href)) return href;
    const partes = (base ? base.split("/").slice(0, -1) : []);
    for (const seg of href.split("/")) { if (seg === "..") partes.pop(); else if (seg !== ".") partes.push(seg); }
    const caminho = partes.join("/");
    let m;
    if ((m = caminho.match(/^specs\/(\d{3})-[^/]+\/(spec|plan|tasks)\.md$/))) return `#/s/${m[1]}`;
    if ((m = caminho.match(/^specs\/(\d{3})-[^/]+\/(notas|quizzes|casos|registros)\/(.+\.md)$/))) return `#/doc/${m[1]}/${m[2]}/${m[3]}`;
    if (/constitution\.md$/.test(caminho)) return "#/constituicao";
    if (/lacunas\.md$/.test(caminho)) return "#/lacunas";
    if (caminho === "specs/README.md" || caminho === "README.md") return "#/";
    return `${D.repo}/blob/master/${caminho}`;
  }
  function inline(t, base) {
    const codigos = [];
    t = t.replace(/`([^`]+)`/g, (_, c) => { codigos.push(c); return `\u0000${codigos.length - 1}\u0000`; });
    t = esc(t)
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, txt, href) => {
        const h = resolverLink(href.replace(/&amp;/g, "&"), base);
        return `<a href="${esc(h)}"${h.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${txt}</a>`;
      })
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/(^|[^*\w])\*([^*\n]+)\*(?!\w)/g, "$1<em>$2</em>")
      .replace(/(^|\W)_([^_\n]+)_(?!\w)/g, "$1<em>$2</em>");
    return t.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${esc(codigos[i])}</code>`);
  }
  function markdown(md, base = "") {
    const L = md.replace(/\r\n/g, "\n").split("\n");
    let html = "", i = 0;
    const lista = () => {
      const ordenada = /^\s*\d+\.\s/.test(L[i]);
      const itens = [];
      while (i < L.length && /^\s*([-*]|\d+\.)\s+/.test(L[i])) {
        let txt = L[i].replace(/^\s*([-*]|\d+\.)\s+/, "");
        i++;
        while (i < L.length && /^\s{2,}\S/.test(L[i]) && !/^\s*([-*]|\d+\.)\s+/.test(L[i])) { txt += " " + L[i].trim(); i++; }
        itens.push(txt);
      }
      const check = itens.every((t) => /^\[( |x|~)\]/i.test(t));
      const lis = itens.map((t) => {
        const m = t.match(/^\[( |x|~)\]\s*(.*)$/i);
        if (m) return `<li><input type="checkbox" disabled ${m[1].toLowerCase() === "x" ? "checked" : ""}${m[1] === "~" ? ' class="meio"' : ""}><span>${inline(m[2], base)}</span></li>`;
        return `<li>${inline(t, base)}</li>`;
      }).join("");
      return ordenada ? `<ol>${lis}</ol>` : `<ul${check ? ' class="check"' : ""}>${lis}</ul>`;
    };
    while (i < L.length) {
      const l = L[i];
      if (!l.trim()) { i++; continue; }
      if (/^```/.test(l)) {
        const buf = []; i++;
        while (i < L.length && !/^```/.test(L[i])) buf.push(L[i++]);
        i++; html += `<pre><code>${esc(buf.join("\n"))}</code></pre>`; continue;
      }
      let m;
      if ((m = l.match(/^(#{1,4})\s+(.+)$/))) { const n = m[1].length; html += `<h${n}>${inline(m[2], base)}</h${n}>`; i++; continue; }
      if (/^(-{3,}|\*{3,})$/.test(l.trim())) { html += "<hr>"; i++; continue; }
      if (l.trim().startsWith("|") && L[i + 1] && /^\s*\|?\s*:?-{2,}/.test(L[i + 1])) {
        const cel = (x) => x.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
        const cab = cel(l); i += 2; let corpo = "";
        while (i < L.length && L[i].trim().startsWith("|")) { corpo += `<tr>${cel(L[i]).map((c) => `<td>${inline(c, base)}</td>`).join("")}</tr>`; i++; }
        html += `<table><thead><tr>${cab.map((c) => `<th>${inline(c, base)}</th>`).join("")}</tr></thead><tbody>${corpo}</tbody></table>`; continue;
      }
      if (/^>\s?/.test(l)) { const buf = []; while (i < L.length && /^>\s?/.test(L[i])) buf.push(L[i++].replace(/^>\s?/, "")); html += `<blockquote>${markdown(buf.join("\n"), base)}</blockquote>`; continue; }
      if (/^\s*([-*]|\d+\.)\s+/.test(l)) { html += lista(); continue; }
      const buf = [];
      while (i < L.length && L[i].trim() && !/^(#{1,4}\s|```|>|\s*([-*]|\d+\.)\s+|\|)/.test(L[i])) buf.push(L[i++]);
      if (!buf.length) { buf.push(L[i++]); }
      html += `<p>${inline(buf.join(" "), base)}</p>`;
    }
    return html;
  }
  // Quizzes: o gabarito fica escondido até você pedir.
  function comGabarito(html) {
    const m = html.match(/<h([23])>([^<]*gabarito[^<]*)<\/h\1>/i);
    if (!m) return html;
    const idx = html.indexOf(m[0]);
    return html.slice(0, idx) + `<details><summary>Mostrar ${m[2].toLowerCase()}</summary>${html.slice(idx + m[0].length)}</details>`;
  }


  /* ---------- prompt para estudar com o Claude ---------- */
  const semMd = (t = "") => t.replace(/\*\*|`|\*/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
  function promptSessao(s, ps, i) {
    const p = ps[i], ant = ps[i - 1];
    const lista = (xs) => xs.map((x) => `- ${semMd(x)}`).join("\n");
    const crit = lista(s.criterios.map((c) => c.texto));
    const perg = lista(s.perguntas);
    const mat = lista(s.materiais);
    const fim = "Responda em português, com uma etapa por vez, e espere a minha resposta antes de avançar. Quando eu disser \"encerrar sessão\", gere as notas (resumo, conceitos-chave, armadilhas, perguntas de entrevista com resposta modelo, minhas lacunas) e o quiz com gabarito, em markdown, para eu salvar no repositório.";
    if (s.nnn === "019") {
      return `Você é um entrevistador sênior de system design. Vou resolver o caso "${p.titulo}" em 45 minutos, seguindo um método fixo: 1) requisitos funcionais e não funcionais, 2) estimativas (QPS médio e de pico, storage, banda), 3) API e modelo de dados, 4) arquitetura de alto nível, 5) aprofundar 2 ou 3 pontos críticos, 6) falhas, gargalos e trade-offs, 7) observabilidade e evolução.\n\nTemas que este caso exercita: ${semMd(p.linha["Temas das specs que ele exercita"] || "")}.\n\nFaça perguntas de esclarecimento como um entrevistador real, cobre números e trade-offs, e não me dê a solução. No fim, dê nota de 1 a 5 em: requisitos, estimativas, arquitetura, aprofundamento, trade-offs e comunicação, com as lacunas que devo estudar.\n\n${fim}`;
    }
    if (s.nnn === "020") {
      const formato = (p.linha["Formato"] || "").toLowerCase();
      const foco = formato.includes("compor") ? "Foque em decisões técnicas, conflitos e impacto, cobrando números concretos."
        : formato.includes("design") ? "Me peça para desenhar um sistema de backend e conduza como entrevista de system design."
        : "Foque nos temas técnicos que já estudei no plano até esta semana.";
      return `Você é um engenheiro sênior entrevistando um candidato para Senior Backend Engineer (Java, Spring, AWS). Esta é a simulação ${p.linha["Simulação"]} (${p.linha["Formato"]}). ${foco}\n\nFaça uma pergunta por vez e espere minha resposta. Aprofunde com follow-ups, questionando garantias, trade-offs e falhas. Não dê dicas durante a entrevista. Ao final, ou quando eu disser "encerrar", dê feedback estruturado: pontos fortes, lacunas técnicas, clareza de comunicação e nota de 1 a 5 por tema.`;
    }
    const sexta = p.tipo === "casos";
    return `Você é meu tutor num plano de estudo para eu passar de engenheiro backend pleno para sênior (Java, Spring, AWS). Tenho 5+ anos de experiência; ensine do zero, mas ligado a falhas reais de produção.

Hoje é a sessão ${p.num} da semana ${s.semana} (spec ${s.nnn}, ${semMd(s.titulo)}): "${p.titulo}".

Conduza a sessão de 1h30 nesta ordem:
1. 10 min: revisão ativa ${ant ? `da sessão anterior ("${ant.titulo}")` : "do que eu já sei sobre o tema"}, com perguntas curtas.
2. 45 min: ${sexta ? "perguntas de entrevista e estudos de caso: descreva uma falha de produção e eu diagnostico" : "o conceito do zero, com exemplos e casos reais de falha"}.
3. 15 min: eu explico o tema em voz alta e você faz perguntas no estilo entrevistador, cobrando garantias, trade-offs, operação e comunicação. Corrija respostas rasas antes de avançar.
4. 10 min: quiz de até 10 perguntas (conceito, cenário de falha, trade-off), corrigido no fim.

Objetivo da semana: ${semMd(s.objetivoCompleto)}

Critérios de domínio:
${crit}

Perguntas de entrevista-alvo:
${perg}

Materiais de referência:
${mat}

${fim}`;
  }

  /* ---------- barra lateral ---------- */
  function renderLateral(rota) {
    const pct = progressoGeral();
    const ativoNav = (r) => (rota[0] === r ? "ativo" : "");
    lateral.innerHTML = `
      <nav class="abas-nav">
        <a href="#/" class="${rota[0] === "" ? "ativo" : ""}">◆ Início</a>
        <a href="#/agenda" class="${ativoNav("agenda")}">▦ Agenda</a>
        <a href="#/lacunas" class="${ativoNav("lacunas")}">◎ Lacunas</a>
        <a href="#/constituicao" class="${ativoNav("constituicao")}">§ Regras</a>
      </nav>
      <div class="sep"></div>
      <div class="curso-cab"><span>▤ Trilha</span><small>${D.specs.length} specs</small></div>
      <div>${D.modulos.map((m, mi) => {
        const ss = m.specs.map(specPor).filter(Boolean);
        const rs = ss.map(resumo);
        const done = rs.filter((r) => r.status === "concluida").length;
        const contemAtiva = rota[0] === "s" && m.specs.includes(rota[1]);
        const aberto = E.aberto[m.id] ?? (contemAtiva || mi < 2);
        return `<div class="modulo ${aberto || contemAtiva ? "aberto" : ""}" data-mod="${m.id}">
          <button type="button"><svg class="seta" viewBox="0 0 12 12"><path d="M4 2l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
            <span class="pasta" style="background:${m.cor}"></span>${pad(mi + 1)}. ${esc(m.nome)}<span class="cont">${done}/${ss.length}</span></button>
          <ul>${ss.map((s, k) => `<li><a href="#/s/${s.nnn}" class="${rota[0] === "s" && rota[1] === s.nnn ? "ativo" : ""}" title="${esc(s.titulo)}">
            <span class="bolinha ${rs[k].status}"></span><span class="num">${s.semana !== null ? "S" + pad(s.semana) : "Sáb"}</span><span class="t">${esc(s.tituloCurto.replace(/\s*\(.*\)$/, ""))}</span></a></li>`).join("")}</ul></div>`;
      }).join("")}</div>
      <div class="progresso-lat"><div class="linha"><span>PROGRESSO</span><span>${pct.feitas} / ${pct.total} sessões</span></div><div class="barra"><i style="width:${pct.pct}%"></i></div></div>`;
    lateral.querySelectorAll(".modulo > button").forEach((b) => b.onclick = () => {
      const el = b.parentElement; el.classList.toggle("aberto"); E.aberto[el.dataset.mod] = el.classList.contains("aberto"); salvar();
    });
  }
  function progressoGeral() {
    let feitas = 0, total = 0;
    D.specs.forEach((s) => { const r = resumo(s); feitas += r.feitos; total += r.total; });
    return { feitas, total, pct: total ? Math.round((feitas / total) * 100) : 0 };
  }

  /* ---------- página de uma spec ---------- */
  const NOME_TIPO = { conceito: "CONCEITO", casos: "CASOS DE FALHA", diag: "DIAGNÓSTICO", sabado: "SÁBADO" };
  const CORES_BLOCO = ["var(--azul)", "var(--pessego)", "var(--lilas)", "var(--amarelo)", "var(--verde)"];

  function paginaSpec(nnn, passoInicial) {
    const s = specPor(nnn);
    if (!s) return naoAchado();
    const mod = modDe[nnn];
    const ps = passos(s);
    const cs = criterios(s);
    const r = resumo(s);
    const h = hoje();
    let atual = passoInicial != null ? passoInicial : Math.max(0, ps.findIndex((p) => !p.feito));
    if (passoInicial == null) { const iHoje = ps.findIndex((p) => p.data === h); if (iHoje >= 0) atual = iHoje; }
    atual = Math.min(atual, ps.length - 1);
    let blocoRealce = null;
    let aba = E.aba || "porque";

    const tarefasTot = ps.reduce((a, p) => a + p.itens.length, 0);
    const tarefasFeitas = ps.reduce((a, p) => a + p.itens.filter((x) => x.feito).length, 0);
    const nNotas = s.notas.length + s.casos.length + s.registros.length;
    const minutosTot = ps.reduce((a, p) => a + p.itens.reduce((b, x) => b + (x.min || 0), 0), 0);
    const datas = ps.map((p) => p.data).filter(Boolean);
    const periodo = datas.length ? (ehSabado(s) ? `${curta(datas[0])} → ${curta(datas[datas.length - 1])}` : `${curta(datas[0])} a ${curta(datas[datas.length - 1])}`) : "—";
    const statusTxt = { concluida: ["verde", "Concluída"], andamento: ["amarelo", "Em andamento"], nao: ["neutra", "Não iniciada"] }[r.status];
    const indice = D.specs.indexOf(s);
    const ant = D.specs[indice - 1], prox = D.specs[indice + 1];

    app.innerHTML = `
      <div class="licao" style="--mod:${mod.cor}">
        <section>
          <div class="cartao principal">
            <div class="migalha"><a href="#/">${pad(mod.idx)}. ${esc(mod.nome)}</a> / Spec ${s.nnn}${s.semana !== null ? ` · Semana ${s.semana} de ${totalSemanas}` : s.quando ? ` · ${esc(s.quando)}` : ""}</div>
            <div class="titulo-linha">
              <h1>${esc(s.titulo)}</h1>
              <span class="pilula">▦ ${periodo}</span>
              <span class="pilula azul">${ps.length} ${s.nnn === "019" ? "casos" : s.nnn === "020" ? "simulações" : "sessões"}</span>
              <span class="pilula ${statusTxt[0]}">${statusTxt[1]}</span>
            </div>
            <p class="subtitulo">${inline(s.objetivo)}</p>
            <div class="stats">
              <div class="stat"><span class="rotulo">Critérios</span><b>${cs.filter((c) => c.feito).length}/${cs.length}</b></div>
              <div class="stat"><span class="rotulo">Tarefas</span><b>${tarefasFeitas}/${tarefasTot}</b></div>
              <div class="stat"><span class="rotulo">${s.nnn === "019" ? "Casos escritos" : s.nnn === "020" ? "Registros" : "Notas"}</span><b>${nNotas}</b></div>
              <div class="stat"><span class="rotulo">Quizzes</span><b>${s.quizzes.length}</b></div>
              <div class="stat"><span class="rotulo">Tempo</span><b>${minutosTot ? `${Math.floor(minutosTot / 60)}h${pad(minutosTot % 60)}` : ps.length + " sáb"}</b></div>
            </div>
            <div class="palco" id="palco"></div>
          </div>
          <div class="cartao passos" id="passos"></div>
        </section>
        <aside class="painel">
          <div class="cartao passo-cartao" id="passo"></div>
          <div class="cartao aprender">
            <div class="rotulo">Você vai dominar</div>
            <ul>${cs.map((c) => `<li><label><input type="checkbox" data-c="${c.k}" ${c.feito ? "checked" : ""}><span>${inline(c.texto.replace(/^Consigo\s+/i, (x) => x))}</span></label></li>`).join("")}</ul>
          </div>
        </aside>
      </div>
      <div class="abas" id="abas"></div>
      <div class="rodape">${ant ? `<a href="#/s/${ant.nnn}">← ${esc(ant.tituloCurto)}</a>` : ""}${ant && prox ? " · " : ""}${prox ? `<a href="#/s/${prox.nnn}">${esc(prox.tituloCurto)} →</a>` : ""}
        · <a href="${D.repo}/tree/master/specs/${s.pasta}" target="_blank" rel="noopener">ver no GitHub</a></div>`;

    app.querySelectorAll("[data-c]").forEach((cb) => cb.onchange = () => { E.c[cb.dataset.c] = cb.checked; salvar(); paginaSpec(nnn, atual); renderLateral(["s", nnn]); });

    function desenhar() {
      const p = ps[atual];
      // palco: um bloco por dia/caso, e a trilha de 90 minutos da sessão escolhida
      const totalMin = p.itens.reduce((a, x) => a + (x.min || 0), 0) || p.itens.length;
      $("#palco").innerHTML = `
        <div class="dias ${ps.length > 6 ? "muitos" : ""}">${ps.map((q, k) => {
          const fer = q.data && D.feriados[q.data];
          return `<button class="dia ${k === atual ? "ativo" : ""} ${q.feito ? "feito" : ""}" data-passo="${k}" aria-label="${esc(q.titulo)}">
            <span class="face"><small><span class="d">${esc(q.diaCurto.toUpperCase())} · </span>${q.data ? curta(q.data) : ""}</small><strong>${q.num}</strong><em>${esc(q.titulo)}</em></span>
            ${fer ? `<span class="feriado">feriado: ${esc(fer)}</span>` : ""}</button>`;
        }).join("")}</div>
        ${p.itens.length ? `<div class="trilha">
          <div class="rotulo"><span>${s.nnn === "019" ? "Roteiro do caso" : s.nnn === "020" ? "Roteiro da simulação" : "A sessão de 1h30"}</span><span>${p.data && !ehSabado(s) ? "13:30 → 15:00" : ""}</span></div>
          <div class="blocos">${p.itens.map((x, j) => `<button class="bloco ${x.feito ? "feito" : ""} ${blocoRealce === j ? "ativo" : ""}" data-bloco="${j}" style="flex:${x.min || 1};${x.feito ? "" : `background:${CORES_BLOCO[j % 5]}`}" title="${esc(x.txt)}"><b>${esc(x.rot)}</b>${x.min ? x.min + " min" : ""}</button>`).join("")}</div>
          <div class="legenda"><span><i style="background:var(--verde)"></i>feito</span><span>clique num bloco para ver a tarefa</span>${totalMin && p.itens[0].min ? `<span>${totalMin} min no total</span>` : ""}</div>
        </div>` : ""}`;
      $("#palco").querySelectorAll("[data-passo]").forEach((b) => b.onclick = () => { atual = Number(b.dataset.passo); blocoRealce = null; desenhar(); });
      $("#palco").querySelectorAll("[data-bloco]").forEach((b) => b.onclick = () => { blocoRealce = Number(b.dataset.bloco); desenhar(); });

      $("#passos").innerHTML = `<div class="cab"><span class="rotulo">${s.nnn === "019" ? "Nesta trilha" : s.nnn === "020" ? "Nesta trilha" : "Nesta semana"}</span><span class="rotulo">Passo ${atual + 1} de ${ps.length}</span></div>
        <ol>${ps.map((q, k) => `<li><button class="${k === atual ? "ativo" : ""} ${q.feito ? "feito" : ""}" data-passo="${k}" title="${esc(q.titulo)}">${q.feito && k !== atual ? "✓" : k + 1}</button></li>`).join("")}</ol>`;
      $("#passos").querySelectorAll("[data-passo]").forEach((b) => b.onclick = () => { atual = Number(b.dataset.passo); blocoRealce = null; desenhar(); });

      const fer = p.data && D.feriados[p.data];
      const saidas = [
        p.nota && `<a class="btn" href="#/doc/${s.nnn}/notas/${p.nota.arquivo}">✎ Notas da sessão</a>`,
        p.quiz && `<a class="btn" href="#/doc/${s.nnn}/quizzes/${p.quiz.arquivo}">? Quiz</a>`,
        p.caso && `<a class="btn" href="#/doc/${s.nnn}/casos/${p.caso.arquivo}">✎ Caso escrito</a>`,
        p.registro && `<a class="btn" href="#/doc/${s.nnn}/registros/${p.registro.arquivo}">✎ Registro</a>`,
      ].filter(Boolean);
      const extra = s.nnn === "019" ? `<p class="quando">Exercita: ${esc(p.linha["Temas das specs que ele exercita"] || "")}</p>` : "";
      const proxP = ps[atual + 1];
      const prompt = promptSessao(s, ps, atual);
      $("#passo").innerHTML = `
        <div class="cab"><span class="rotulo">${s.nnn === "019" ? "Caso" : s.nnn === "020" ? "Simulação" : "Sessão"} ${atual + 1} / ${ps.length}</span><span class="tag ${p.tipo}">${NOME_TIPO[p.tipo]}</span></div>
        <h2>${esc(p.titulo)}</h2>
        <div class="quando">${p.data ? `${longa(p.data)}${ehSabado(s) ? "" : " · 13:30 às 15:00"}` : "sem data"}${p.data === h ? " · <b>hoje</b>" : ""}${fer ? ` · <b>feriado (${esc(fer)})</b>` : ""}</div>
        ${extra}
        <ul class="tarefas">${p.itens.map((x, j) => `<li class="${blocoRealce === j ? "realce" : ""} ${x.feito ? "feito" : ""}"><label>
          <input type="checkbox" data-t="${x.k}" ${x.feito ? "checked" : ""} ${!x.feito && x.estado === "andamento" ? 'class="meio"' : ""}>
          <span class="txt">${inline(x.txt)}</span>${x.min ? `<span class="min">${x.min} min</span>` : ""}</label></li>`).join("")}</ul>
        <div class="estudar">
          <a class="btn primario" href="https://claude.ai/new?q=${encodeURIComponent(prompt)}" target="_blank" rel="noopener">✦ ${s.nnn === "019" ? "Resolver" : s.nnn === "020" ? "Simular" : "Estudar"} com o Claude</a>
          <button class="btn" id="copiar" type="button">Copiar prompt</button>
        </div>
        <div class="saidas">${saidas.length ? saidas.join("") : `<div class="vazio">As notas e o quiz aparecem aqui depois de “encerrar sessão”.</div>`}</div>
        <div class="navegar">
          <button class="btn" id="voltar" ${atual === 0 ? "disabled" : ""}>← Voltar</button>
          <button class="btn primario" id="avancar">${proxP ? `<span>Próximo: ${esc(proxP.titulo.length > 34 ? proxP.titulo.slice(0, 32) + "…" : proxP.titulo)}</span>` : `<span>${prox ? "Próxima spec: " + esc(prox.tituloCurto) : "Fim da trilha"}</span>`}<span>→</span></button>
        </div>
        <div class="dica"><kbd>←</kbd><kbd>→</kbd> passo · <kbd>/</kbd> buscar</div>`;
      $("#passo").querySelectorAll("[data-t]").forEach((cb) => cb.onchange = () => { E.t[cb.dataset.t] = cb.checked; salvar(); paginaSpec(nnn, atual); renderLateral(["s", nnn]); });
      $("#copiar").onclick = async () => {
        const b = $("#copiar");
        try { await navigator.clipboard.writeText(prompt); b.textContent = "Copiado ✓"; }
        catch (e) { b.textContent = "Não deu para copiar"; }
        setTimeout(() => { if (b.isConnected) b.textContent = "Copiar prompt"; }, 2000);
      };
      $("#voltar").onclick = () => mover(-1);
      $("#avancar").onclick = () => mover(1);
    }
    function mover(d) {
      if (atual + d >= ps.length) { if (prox) location.hash = `#/s/${prox.nnn}`; return; }
      if (atual + d < 0) return;
      atual += d; blocoRealce = null; desenhar();
    }
    teclas = (e) => { if (e.key === "ArrowRight") mover(1); if (e.key === "ArrowLeft") mover(-1); };

    function desenharAbas() {
      const docs = [
        ...s.notas.map((n) => ["notas", n, "Notas"]), ...s.quizzes.map((n) => ["quizzes", n, "Quiz"]),
        ...s.casos.map((n) => ["casos", n, "Caso"]), ...s.registros.map((n) => ["registros", n, "Registro"]),
      ];
      const ABAS = [
        ["porque", "Por que importa"], ["escopo", "Escopo"], ["perguntas", `Perguntas de entrevista (${s.perguntas.length})`],
        ["materiais", "Materiais"], ["riscos", "Armadilhas"], ["arquivos", `Notas e quizzes (${docs.length})`],
      ];
      if (!ABAS.some((a) => a[0] === aba)) aba = "porque";
      let corpo = "";
      if (aba === "porque") corpo = `<div class="md">${markdown(s.porQue)}<h3>Abordagem</h3>${markdown(s.abordagem, `specs/${s.pasta}/plan.md`)}</div>`;
      if (aba === "escopo") corpo = `<div class="md">${markdown(s.escopo)}<h3>Fora do escopo</h3>${markdown(s.foraEscopo, `specs/${s.pasta}/spec.md`)}</div>`;
      if (aba === "materiais") corpo = `<div class="md"><ul>${s.materiais.map((m) => `<li>${inline(m, `specs/${s.pasta}/plan.md`)}</li>`).join("")}</ul></div>`;
      if (aba === "riscos") corpo = `<div class="md"><ul>${s.riscos.map((m) => `<li>${inline(m)}</li>`).join("")}</ul></div>`;
      if (aba === "arquivos") corpo = docs.length
        ? `<div class="md"><ul>${docs.map(([t, n, r]) => `<li><a href="#/doc/${s.nnn}/${t}/${n.arquivo}">${r} · ${esc(n.titulo)}</a></li>`).join("")}</ul></div>`
        : `<div class="vazio">Ainda não há arquivos de sessão nesta spec. Eles aparecem aqui quando entram no repositório e o site é regerado.</div>`;
      if (aba === "perguntas") corpo = `<p class="dica" style="margin:0 0 12px">Responda em voz alta em 3 a 5 minutos. Clique em “treinar” e marque os quatro sinais de sênior que você cobriu.</p>
        <div class="perguntas">${s.perguntas.map((q, j) => {
          const k = `${s.nnn}:${j}`; const sin = E.s[k] || [];
          return `<div class="cartao pergunta" data-q="${k}"><span class="rotulo">Pergunta ${j + 1}</span><p>${inline(q)}</p>
            <div><button class="btn treinar">${sin.length ? `${sin.length}/4 sinais` : "Treinar"}</button></div>
            <div class="sinais">${["Garantias", "Trade-offs", "Operação", "Comunicação"].map((n) => `<span class="sinal ${sin.includes(n) ? "on" : ""}" data-sinal="${n}">${n}</span>`).join("")}</div></div>`;
        }).join("")}</div>`;
      $("#abas").innerHTML = `<div class="abas-cab">${ABAS.map(([id, n]) => `<button data-aba="${id}" class="${aba === id ? "ativo" : ""}">${n}</button>`).join("")}</div><div class="abas-corpo">${corpo}</div>`;
      $("#abas").querySelectorAll("[data-aba]").forEach((b) => b.onclick = () => { aba = E.aba = b.dataset.aba; salvar(); desenharAbas(); });
      $("#abas").querySelectorAll(".pergunta").forEach((c) => {
        $(".treinar", c).onclick = () => c.classList.toggle("aberta");
        c.querySelectorAll("[data-sinal]").forEach((x) => x.onclick = () => {
          const k = c.dataset.q; const lst = new Set(E.s[k] || []);
          lst.has(x.dataset.sinal) ? lst.delete(x.dataset.sinal) : lst.add(x.dataset.sinal);
          E.s[k] = [...lst]; salvar(); x.classList.toggle("on"); $(".treinar", c).textContent = lst.size ? `${lst.size}/4 sinais` : "Treinar";
        });
      });
    }
    desenhar();
    desenharAbas();
    document.title = `${s.titulo} · Rumo ao Sênior`;
  }

  /* ---------- início ---------- */
  function paginaInicio() {
    const h = hoje();
    const ag = agendaPlana();
    const deHoje = ag.find((x) => x.p.data === h && !x.p.feito) || ag.find((x) => x.p.data === h);
    const proxima = ag.find((x) => x.p.data > h && !x.p.feito) || ag.find((x) => x.p.data > h);
    const pendente = ag.find((x) => x.p.data < h && !x.p.feito);
    const alvo = deHoje || proxima;
    const pg = progressoGeral();
    const semanaAtual = semanasRegulares.find((s) => { const seg = segunda(s.semana); return h >= seg && h <= soma(seg, 6); });
    const circ = 2 * Math.PI * 52;
    const crit = D.specs.reduce((a, s) => { const c = criterios(s); return [a[0] + c.filter((x) => x.feito).length, a[1] + c.length]; }, [0, 0]);
    const notas = D.specs.reduce((a, s) => a + s.notas.length, 0);
    const casos = specPor("019") ? resumo(specPor("019")).feitos : 0;
    const fim = ag.length ? ag[ag.length - 1].p.data : null;

    app.innerHTML = `<div class="inicio">
      <div class="heroi">
        <div class="cartao hoje">
          <span class="rotulo">${deHoje ? "Hoje" : "Próxima sessão"}${alvo ? " · " + longa(alvo.p.data) + (ehSabado(alvo.s) ? "" : " · 13:30") : ""}</span>
          ${alvo ? `<h1>${esc(alvo.p.titulo)}</h1>
            <p class="subtitulo" style="margin:0">Spec ${alvo.s.nnn} · ${esc(alvo.s.titulo)}${alvo.s.semana !== null ? ` · semana ${alvo.s.semana}` : ""}</p>
            <div class="acoes"><a class="btn primario" href="#/s/${alvo.s.nnn}/${alvo.p.i + 1}">Abrir ${ehSabado(alvo.s) ? "o sábado" : "a sessão"} →</a>
            <a class="btn" href="#/agenda">Ver agenda</a></div>
            ${pendente ? `<p class="dica">Pendente: <a href="#/s/${pendente.s.nnn}/${pendente.p.i + 1}">${esc(pendente.p.titulo)}</a> (${curta(pendente.p.data)}) ainda não foi marcada como feita.</p>` : ""}`
            : `<h1>Plano concluído 🎉</h1>`}
        </div>
        <div class="cartao anel-box">
          <svg class="anel" viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" fill="none" stroke="var(--papel-2)" stroke-width="12"/>
            <circle cx="60" cy="60" r="52" fill="none" stroke="var(--verde-forte)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${circ * (1 - pg.pct / 100)}" transform="rotate(-90 60 60)"/>
            <text x="60" y="58" text-anchor="middle" font-size="24" font-weight="800">${pg.pct}%</text><text x="60" y="78" text-anchor="middle" font-size="10" fill="var(--tinta-3)">do plano</text></svg>
          <div class="numeros">
            <div class="stat"><span class="rotulo">Sessões</span><b>${pg.feitas}/${pg.total}</b></div>
            <div class="stat"><span class="rotulo">Critérios</span><b>${crit[0]}/${crit[1]}</b></div>
            <div class="stat"><span class="rotulo">Notas</span><b>${notas}</b></div>
            <div class="stat"><span class="rotulo">Casos SD</span><b>${casos}/8</b></div>
            <div class="stat" style="grid-column:1/-1"><span class="rotulo">Semana atual</span><b>${semanaAtual ? `${semanaAtual.semana} de ${totalSemanas}` : "—"}${fim ? ` <small style="font-weight:400;color:var(--tinta-3)">· fim em ${curta(fim)}</small>` : ""}</b></div>
          </div>
        </div>
      </div>

      <div class="cartao mapa">
        <div class="rotulo">A trilha, de pleno a sênior</div>
        <div class="mapa-modulos">${D.modulos.map((m, mi) => `<div class="mapa-mod">
          <div><span class="pasta" style="background:${m.cor}"></span>${pad(mi + 1)}. ${esc(m.nome)}</div>
          <div class="mapa-semanas">${m.specs.map(specPor).filter(Boolean).map((s) => {
            const r = resumo(s); const pct = r.total ? Math.round((r.feitos / r.total) * 100) : 0;
            return `<a class="sem ${semanaAtual === s ? "atual" : ""}" href="#/s/${s.nnn}"><small><span>${s.semana !== null ? "Semana " + s.semana : "Sábados"}</span><span>${r.feitos}/${r.total}</span></small><b>${esc(s.tituloCurto.replace(/\s*\(.*\)$/, ""))}</b><div class="barra"><i style="width:${pct}%;background:${m.cor}"></i></div></a>`;
          }).join("")}</div></div>`).join("")}</div>
      </div>

      <div>
        <div class="rotulo" style="margin-bottom:10px">Os quatro sinais de um sênior (cobrados em toda resposta)</div>
        <div class="quatro">
          <div class="cartao"><div class="ic" style="background:var(--azul)">G</div><b>Garantias e limites</b><p>Dizer o que a solução garante e onde ela falha.</p></div>
          <div class="cartao"><div class="ic" style="background:var(--pessego)">T</div><b>Trade-offs</b><p>Apresentar alternativas e justificar a escolha.</p></div>
          <div class="cartao"><div class="ic" style="background:var(--lilas)">O</div><b>Operação</b><p>Explicar como detectar e recuperar falhas.</p></div>
          <div class="cartao"><div class="ic" style="background:var(--verde)">C</div><b>Comunicação</b><p>Responder com estrutura, em 3 a 5 minutos.</p></div>
        </div>
      </div>

      <div class="cartao mapa">
        <div class="rotulo">A rotina de cada sessão · seg a sex, 13:30 às 15:00</div>
        <div class="blocos" style="margin-top:12px">${[["Revisão", 10], ["Conceito do zero", 45], ["Explicar em voz alta", 15], ["Quiz", 10], ["Registro e commit", 10]].map(([n, m], j) => `<div class="bloco" style="flex:${m};background:${CORES_BLOCO[j]}"><b>${n}</b>${m} min</div>`).join("")}</div>
        <p class="dica">Sexta: perguntas de entrevista e casos de falha no lugar do conceito novo. Sábado: system design (a partir da semana 4) e simulações por voz.</p>
      </div>
      <div class="rodape">Gerado a partir do repositório em ${new Date(D.geradoEm).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" })}. As marcações que você faz aqui ficam salvas neste navegador; o estado oficial é o dos arquivos tasks.md.</div>
    </div>`;
    document.title = "Rumo ao Sênior · plano de estudo";
  }

  /* ---------- agenda ---------- */
  function paginaAgenda() {
    const h = hoje();
    const porData = {};
    agendaPlana().forEach((x) => (porData[x.p.data] = porData[x.p.data] || []).push(x));
    const linhas = semanasRegulares.map((s) => {
      const seg = segunda(s.semana);
      const cel = [0, 1, 2, 3, 4, 5].map((d) => {
        const dia = soma(seg, d);
        const itens = porData[dia] || [];
        const fer = D.feriados[dia];
        if (!itens.length) return `<td><span class="celula livre ${dia === h ? "hoje" : ""} ${fer ? "feriado" : ""}"><small>${curta(dia)}</small>${fer ? esc(fer) : d === 5 ? "livre" : "—"}</span></td>`;
        return `<td>${itens.map((x) => `<a class="celula ${x.p.feito ? "feito" : ""} ${dia === h ? "hoje" : ""} ${fer ? "feriado" : ""} ${d === 5 ? "sab" : ""}" href="#/s/${x.s.nnn}/${x.p.i + 1}" title="${esc(x.p.titulo)}"><small>${curta(dia)}${fer ? " · " + esc(fer) : ""}${d === 5 ? (x.s.nnn === "019" ? " · SD" : " · simulação") : ""}</small>${esc(x.p.titulo.length > 48 ? x.p.titulo.slice(0, 46) + "…" : x.p.titulo)}</a>`).join("")}</td>`;
      }).join("");
      return `<tr><td class="semtd"><a href="#/s/${s.nnn}">Semana ${s.semana}</a><small>${esc(s.tituloCurto.replace(/\s*\(.*\)$/, ""))}</small></td>${cel}</tr>`;
    }).join("");
    app.innerHTML = `<div class="cartao agenda"><div class="titulo-linha" style="margin-bottom:12px"><h1>Agenda</h1><span class="pilula">${curta(D.inicio)} → ${curta(soma(segunda(totalSemanas), 5))}</span><span class="pilula rosa">feriados marcados</span></div>
      <table><thead><tr><th>SEMANA</th><th>SEG</th><th>TER</th><th>QUA</th><th>QUI</th><th>SEX</th><th>SÁB</th></tr></thead><tbody>${linhas}</tbody></table>
      <p class="dica">Datas calculadas a partir de ${longa(D.inicio)} (semana 0). Se o plano atrasar, mude INICIO em site/build.mjs e regere.</p></div>`;
    document.title = "Agenda · Rumo ao Sênior";
  }

  /* ---------- documentos ---------- */
  function paginaDoc(nnn, tipo, arquivo) {
    const s = specPor(nnn);
    const doc = s && (s[tipo] || []).find((n) => n.arquivo === arquivo);
    if (!doc) return naoAchado();
    let html = markdown(doc.md, `specs/${s.pasta}/${tipo}/${arquivo}`);
    if (tipo === "quizzes") html = comGabarito(html);
    app.innerHTML = `<div class="cartao doc"><div class="migalha"><a href="#/s/${s.nnn}">Spec ${s.nnn} · ${esc(s.tituloCurto)}</a> / ${tipo} / ${esc(arquivo)}</div><div class="md">${html}</div>
      <p class="rodape"><a href="${D.repo}/blob/master/specs/${s.pasta}/${tipo}/${arquivo}" target="_blank" rel="noopener">abrir no GitHub</a></p></div>`;
    document.title = `${doc.titulo} · Rumo ao Sênior`;
  }
  function paginaMd(md, base, titulo) {
    app.innerHTML = `<div class="cartao doc"><div class="md">${markdown(md, base)}</div></div>`;
    document.title = `${titulo} · Rumo ao Sênior`;
  }
  function naoAchado() { app.innerHTML = `<div class="cartao doc"><h1>Não encontrei esta página</h1><p><a href="#/">Voltar ao início</a></p></div>`; }

  /* ---------- busca ---------- */
  const indice = [];
  D.specs.forEach((s) => {
    indice.push({ t: s.titulo, sub: `Spec ${s.nnn}${s.semana !== null ? " · semana " + s.semana : ""}`, href: `#/s/${s.nnn}`, txt: [s.titulo, s.objetivo, s.escopo].join(" ") });
    passos(s).forEach((p) => indice.push({ t: p.titulo, sub: `${s.tituloCurto} · ${p.diaCurto}${p.data ? " " + curta(p.data) : ""}`, href: `#/s/${s.nnn}/${p.i + 1}`, txt: p.titulo }));
    s.perguntas.forEach((q) => indice.push({ t: q, sub: `Pergunta de entrevista · ${s.tituloCurto}`, href: `#/s/${s.nnn}`, txt: q, aba: "perguntas" }));
    ["notas", "quizzes", "casos", "registros"].forEach((tp) => s[tp].forEach((n) => indice.push({ t: n.titulo, sub: `${tp} · ${s.tituloCurto}`, href: `#/doc/${s.nnn}/${tp}/${n.arquivo}`, txt: n.md })));
  });
  const norm = (x) => x.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  indice.forEach((x) => (x.n = norm(x.t + " " + x.txt)));
  const modal = $("#busca"), inp = $("#busca-input"), res = $("#busca-res");
  let sel = 0, achados = [];
  function abrirBusca() { modal.hidden = false; inp.value = ""; buscar(); inp.focus(); }
  function fecharBusca() { modal.hidden = true; }
  function buscar() {
    const termos = norm(inp.value).split(/\s+/).filter(Boolean);
    achados = termos.length ? indice.filter((x) => termos.every((t) => x.n.includes(t))).slice(0, 30) : indice.filter((x) => x.href.match(/^#\/s\/\d+$/) && !x.aba).slice(0, 30);
    sel = 0; pintar();
  }
  function pintar() {
    res.innerHTML = achados.length ? achados.map((x, i) => `<li class="${i === sel ? "sel" : ""}"><a href="${x.href}" data-aba="${x.aba || ""}">${esc(x.t.length > 90 ? x.t.slice(0, 88) + "…" : x.t)}<small>${esc(x.sub)}</small></a></li>`).join("") : `<li class="vazio" style="margin:8px">Nada encontrado.</li>`;
    res.querySelectorAll("a").forEach((a) => a.onclick = () => { if (a.dataset.aba) { E.aba = a.dataset.aba; salvar(); } fecharBusca(); });
    res.querySelector(".sel")?.scrollIntoView({ block: "nearest" });
  }
  inp.oninput = buscar;
  inp.onkeydown = (e) => {
    if (e.key === "ArrowDown") { sel = Math.min(sel + 1, achados.length - 1); pintar(); e.preventDefault(); }
    if (e.key === "ArrowUp") { sel = Math.max(sel - 1, 0); pintar(); e.preventDefault(); }
    if (e.key === "Enter" && achados[sel]) { if (achados[sel].aba) { E.aba = achados[sel].aba; salvar(); } location.hash = achados[sel].href; fecharBusca(); }
  };
  modal.onclick = (e) => { if (e.target === modal) fecharBusca(); };
  $("#abrir-busca").onclick = abrirBusca;

  let teclas = null;
  document.addEventListener("keydown", (e) => {
    const digitando = /INPUT|TEXTAREA/.test(document.activeElement?.tagName || "") && document.activeElement.type !== "checkbox";
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); abrirBusca(); return; }
    if (e.key === "Escape") { fecharBusca(); document.body.classList.remove("menu-aberto"); return; }
    if (digitando || !modal.hidden) return;
    if (e.key === "/") { e.preventDefault(); abrirBusca(); return; }
    teclas && teclas(e);
  });

  /* ---------- menu móvel ---------- */
  $("#abrir-menu").onclick = () => document.body.classList.toggle("menu-aberto");
  $("#veu").onclick = () => document.body.classList.remove("menu-aberto");

  /* ---------- rotas ---------- */
  function rotear() {
    const rota = (location.hash.replace(/^#\/?/, "") || "").split("/").map(decodeURIComponent);
    teclas = null;
    document.body.classList.remove("menu-aberto");
    if (rota[0] === "s") paginaSpec(rota[1], rota[2] ? Number(rota[2]) - 1 : null);
    else if (rota[0] === "agenda") paginaAgenda();
    else if (rota[0] === "doc") paginaDoc(rota[1], rota[2], rota.slice(3).join("/"));
    else if (rota[0] === "lacunas") paginaMd(D.lacunas, ".specify/memory/lacunas.md", "Lacunas");
    else if (rota[0] === "constituicao") paginaMd(D.constituicao, ".specify/memory/constitution.md", "Constituição");
    else paginaInicio();
    renderLateral(rota);
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", rotear);
  // Re-render a barra lateral quando o progresso muda (checkboxes chamam paginaSpec de novo).
  rotear();
})();
