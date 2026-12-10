# Narração e vídeos das animações

Precisa de Node com `playwright`, Chrome, ffmpeg, Python e piper com a voz `pt-br-edresson-low`
(release v0.0.2 de `rhasspy/piper` no GitHub). Variáveis: `CHROME`, `PIPER`, `PIPER_MODEL`.

A narração atual em `site/animacoes/audio/` foi gerada com ElevenLabs (voz Evian, modelo `eleven_multilingual_v2`); o Piper continua como alternativa offline.

```
# 1. narração por passo (usada pela página e pelos vídeos)
node tools/video/passos.mjs site/animacoes/index.html /tmp/passos.json
python tools/video/narrar.py /tmp/passos.json site/animacoes/audio

# 2. vídeo de um tema (1080p, com tela final "Para levar para a entrevista")
node tools/video/capture.mjs site/animacoes/index.html outbox /tmp/vid/outbox site/animacoes/audio
python tools/video/montar.py /tmp/vid/outbox videos/09-outbox.mp4
```

Termos em inglês: ajuste a pronúncia em `pronuncia.py` (os mais longos antes dos mais curtos).

Texto da narração: cada passo em `site/animacoes/index.html` é `[título, texto da tela, fala]`. A fala é escrita no tom de professor (frases completas, o porquê, um exemplo) e é o que vira áudio; sem ela, a narração usa título + texto da tela.
