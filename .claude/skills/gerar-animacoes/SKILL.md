---
name: gerar-animacoes
description: Use ao preparar uma semana, ao encerrar uma sessão ou quando o Caio pedir animação ou vídeo de um tema, para criar a animação passo a passo e o vídeo narrado.
---

Cada tema estudado tem uma animação em `site/animacoes/index.html` (publicada no GitHub Pages em `/animacoes/`) e um vídeo MP4 narrado gerado a partir dela. O roadmap em `site/roadmap/` mostra as 10 áreas de system design, a semana que cobre cada item e quais já têm animação.

## Animação (HTML)

1. Escolha o mecanismo que o tema precisa mostrar: o que acontece passo a passo e onde quebra. Use as lacunas de `.specify/memory/lacunas.md` para decidir o que destacar.
2. Em `site/animacoes/index.html`, acrescente um objeto no array `T`, na ordem das sessões:
   `{id, name, ses:'S01', spec:'NNN', scene:()=>..., steps:[[título, texto]...], take:[...], slip:[...]}`.
   - `scene` desenha um SVG de 600×350 com os helpers `box`, `tbl`, `arr`, `tok`, `txt`, `note`, `fr`, `xm`, `bar`.
   - `v:'2-4'` mostra o elemento só nesses passos (índices a partir de 0); `hi` destaca em azul; `bad` pinta de vermelho (falha).
   - `tok(rótulo,'0:x,y|3:x,y|5:-')` move uma ficha entre posições; `-` esconde.
   - `steps`: 5 a 11 passos, texto curto (1 a 3 frases), sempre dizendo o que garante e o que quebra.
   - `take`: resposta de entrevista em 3 linhas. `slip`: onde o Caio errou (das notas e do quiz).
3. Rótulos com no máximo ~28 caracteres; nada sobreposto. Confira com um screenshot de cada passo se houver navegador.
4. Em `tools/roadmap/areas.json`, acrescente o `id` no terceiro campo do item que o tema cobre. Rode `python tools/roadmap/gerar.py` para atualizar o roadmap.

## Vídeo (MP4 narrado)

Precisa de Node com `playwright`, Chrome, ffmpeg e piper com a voz `pt-br-edresson-low` (do release v0.0.2 de `rhasspy/piper` no GitHub). Se faltar algo na máquina, gere o vídeo numa sessão do projeto no Claude (nuvem), que tem tudo isso.

1. `node tools/video/capture.mjs site/animacoes/index.html <id> /tmp/vid/<id>` (captura cada passo a 1280×720).
2. `python tools/video/montar.py /tmp/vid/<id> videos/NN-<id>.mp4` (narra cada passo e monta o MP4).
3. Termos em inglês saem errados na voz: acrescente a pronúncia em `tools/video/pronuncia.py` (termos mais longos antes dos mais curtos).
4. `videos/` não vai para o git. Entregue o MP4 ao Caio pelo chat do projeto ou na pasta local.
