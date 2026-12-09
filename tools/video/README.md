# Vídeos narrados das animações

Veja `.claude/skills/gerar-animacoes/SKILL.md`. Resumo:

```
node tools/video/capture.mjs site/animacoes/index.html outbox /tmp/vid/outbox
python tools/video/montar.py /tmp/vid/outbox videos/09-outbox.mp4
```

Variáveis: `CHROME` (caminho do Chrome, opcional), `PIPER` (binário do piper), `PIPER_MODEL` (arquivo `.onnx` da voz).
