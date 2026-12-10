# Constituição do estudo

Versão 1.2.0 · ratificada em 2026-12-06

Esta é a fonte maior do repositório. Specs, planos, tarefas e skills seguem o que está aqui. Em caso de conflito, a constituição vence.

## Objetivo

Levar o Caio de engenheiro backend pleno para **sênior**, com conhecimento e comunicação suficientes para ser aprovado em entrevistas sênior (técnica, system design e comportamental) para vagas de backend com Java, Spring e AWS.

Ponto de partida: 5+ anos de experiência com Java, Spring, AWS, Redis e Kubernetes. As lacunas são confirmadas na spec 000 (diagnóstico).

## Critérios de sucesso

O estudo está pronto quando o Caio consegue, sem consulta:

1. **Garantias e limites:** dizer o que uma solução garante e onde ela falha.
2. **Trade-offs:** apresentar alternativas e justificar a escolha.
3. **Operação:** explicar como detectar e recuperar falhas.
4. **Comunicação:** responder com estrutura, em 3 a 5 minutos.

E, de forma mensurável:

- Nota média ≥ 4 de 5 nas simulações de entrevista das semanas 17 e 18.
- Os casos 07 a 12 de system design resolvidos em 45 min, sem consulta (o 12 é RAG / busca semântica).
- 6 histórias comportamentais escritas e treinadas.
- Quizzes com ≥ 80% de acerto nas revisões.

Autoavaliação nos quatro critérios a cada 3 semanas, registrada em `.specify/memory/lacunas.md`.

## Princípios

1. **Do zero, ligado a falhas reais.** Todo conceito é ensinado desde a base e conectado a um incidente de produção plausível.
2. **Explicar com as próprias palavras.** Depois de cada bloco, o Caio explica o tema. Resposta rasa é corrigida antes de avançar.
3. **Os quatro sinais de um sênior.** Toda discussão cobra garantias, trade-offs, operação e comunicação.
4. **Sem laboratórios.** Nada de projetos ou laboratórios de código até decisão explícita do Caio.
5. **Tudo versionado.** Specs, notas, quizzes, casos e registros ficam neste repositório.
6. **Português.** Todo o conteúdo e a conversa são em português, com respostas diretas.
7. **Uma pergunta por vez.** Revisão, checagens, quiz e simulações fazem uma pergunta, esperam a resposta, corrigem e só então seguem.
8. **Visual.** Todo bloco de conceito que tem animação começa pelo vídeo do tema, mostrado na própria sessão.
9. **O repo é a fonte da verdade.** O Notion (base "Notas de estudo") é só uma cópia de leitura, sincronizada ao encerrar cada sessão e consultada ao começar a próxima para achar os erros recorrentes.

## Rotina

**Seg a sex, 13:30 às 15:00 (horário de São Paulo), 1h30 por sessão:**

| Tempo | Atividade |
|---|---|
| 10 min | Revisão ativa da sessão anterior |
| 45 min | Conceito do zero, com exemplos e casos reais de falha |
| 15 min | Explicar o tema em voz alta, com perguntas no estilo entrevistador |
| 10 min | Quiz de até 10 perguntas, uma por vez |
| 10 min | Gerar os arquivos da sessão, atualizar o repositório e sincronizar o Notion |

Na sexta, no lugar do conceito novo: perguntas de entrevista e estudos de caso (uma falha é descrita e o Caio diagnostica). Toda sexta, a partir da semana 1, o Caio também escreve e treina uma história comportamental (spec 017).

O aquecimento de 2 minutos de estimativa de carga (requisições por dia → por segundo) está pausado a pedido do Caio desde 2026-12-09; a estimativa volta nos casos de system design.

**Sábado:** system design (spec 019, a partir da semana 4) e/ou simulação de entrevista por áudio (spec 020: a cada 2 semanas até a semana 9, depois toda semana).

**Domingo:** leve, só leitura, ou descanso.

## Fluxo SDD

Para cada semana: **spec → plan → tasks → sessões**.

1. `spec.md`: o quê e por quê. Objetivo, escopo, critérios de domínio e perguntas de entrevista-alvo.
2. `plan.md`: como. Abordagem, distribuição por dia, materiais e riscos.
3. `tasks.md`: passos. Tarefas `T001…` para cada etapa de cada sessão.
4. Sessões: executam as tarefas e geram notas e quizzes dentro da pasta da spec.

Regras:

- Nenhuma sessão começa sem `spec.md` e `plan.md` da semana. Se faltarem, roda-se a skill `preparar-semana` antes.
- A spec é revisada com o Caio a partir das lacunas abertas e marcada como **aprovada** antes da primeira sessão.
- Mudança de escopo durante a semana volta para a spec primeiro, depois para o plan e as tasks.

## Convenções de arquivos

- Specs: `specs/NNN-tema/` com `spec.md`, `plan.md` e `tasks.md` (NNN com três dígitos, tema em kebab-case).
- Notas: `specs/NNN-tema/notas/sessao-YY.md`.
- Quiz: `specs/NNN-tema/quizzes/sessao-YY.md`.
- System design: `specs/019-system-design/casos/NN-caso.md`.
- Simulações: `specs/020-simulacoes-entrevista/registros/NN-formato.md`.
- Lacunas: `.specify/memory/lacunas.md`.
- Templates: `.specify/templates/`.
- PDF acumulado: `pdf/estudo-acumulado.pdf`, gerado a partir de todas as `specs/*/notas/` em ordem.
- Notion: base "Notas de estudo", uma linha por arquivo do repo (chave = caminho), gerada por `tools/notion/exportar.py`.
- Marcadores de tarefa: `[ ]` a fazer · `[~]` em andamento · `[x]` feito (com data).

## Commits

- Uma branch `feature/<nome>` por entrega (sessão, spec, caso), com PR para a `master`; o Caio faz o merge. Depois do merge, só a `master` fica.
- Mensagem: `semana XX - sessão YY: tema` (ou `spec NNN: tema`, `system design: caso`, `simulação: formato`).
- Nunca usar force-push. Nunca commitar segredos.

## Governança

- Mudanças nesta constituição sobem a versão: maior para mudança de objetivo ou princípio, menor para regra nova, patch para correção de texto.
- Toda mudança é registrada no histórico abaixo, com data e motivo.

## Histórico

| Versão | Data | Mudança |
|---|---|---|
| 1.0.0 | 2026-12-06 | Ratificação: adoção do Spec-Driven Development |
| 1.1.0 | 2026-12-08 | Regras novas do diagnóstico: estimativa de carga no aquecimento e uma história comportamental por sexta |
| 1.2.0 | 2026-12-10 | Uma pergunta por vez, vídeo no bloco de conceito, Notion como cópia de leitura (RAG), estimativa diária pausada, caso 12 (RAG) e commits por branch `feature/` + PR |
