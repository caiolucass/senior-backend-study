# Sincronização com o Notion

O repositório é a fonte da verdade. A base "Notas de estudo" no Notion (página "Base de estudo — senior-backend-study") é só uma cópia de leitura, usada para busca semântica e, nas semanas finais, como base de conhecimento do simulador por voz.

- `exportar.py` gera um JSON com uma entrada por arquivo sincronizável (notas, quizzes, `lacunas.md`, casos de system design e registros de simulação): título, tipo, spec, sessão, data, nota do quiz, temas e o conteúdo em Markdown com links absolutos para o GitHub.
- A chave de cada linha no Notion é o `Caminho` do arquivo no repo.
- A skill `encerrar-sessao` roda o script com os arquivos novos ou alterados e cria ou atualiza as linhas pelo conector do Notion. A skill `iniciar-sessao` busca na base os erros recorrentes do tema do dia.

```
python tools/notion/exportar.py                                  # tudo
python tools/notion/exportar.py specs/001-redes-e-so/notas/sessao-01.md .specify/memory/lacunas.md
```
