# Spec 019 — System design

**Status:** rascunho · **Quando:** sábados, a partir da semana 4 · **Plano:** [plan.md](plan.md) · **Tarefas:** [tasks.md](tasks.md)

## Objetivo

No fim da trilha, eu devo conseguir conduzir uma entrevista de system design de 45 minutos seguindo um método fixo, sem consulta.

## Por que importa para um sênior

System design é a etapa que mais pesa na avaliação de senioridade. O entrevistador quer ver estrutura, estimativas, trade-offs e preocupação com falhas, não uma arquitetura decorada.

## Escopo

Método fixo, treinado até virar automático:

1. Requisitos funcionais e não funcionais
2. Estimativas (QPS médio e de pico, storage, banda)
3. API e modelo de dados
4. Arquitetura de alto nível
5. Aprofundar 2 ou 3 pontos críticos
6. Falhas, gargalos e trade-offs
7. Observabilidade e evolução

Caso 00 (revisão integradora, pedido do Caio em 2026-12-17): checkout de e-commerce (pagamento externo, Kafka para estoque, SQS para e-mail, 10x na Black Friday, nunca cobrar duas vezes) que junta tudo o que já foi estudado nas semanas 0 e 1. Conduzido pelo Caio no método fixo, com estimativas só em ordem de grandeza (sem conta); não substitui os casos 01 a 12.

Além dos sábados, toda semana termina com um mini-caso de 15 min na última sessão (ver a seção "System design da semana" no `plan.md` de cada spec 001 a 018). Ele treina o método com os temas da semana; os casos abaixo continuam completos aos sábados.

Casos, em ordem de dificuldade:

1. Encurtador de URL
2. Rate limiter distribuído
3. Sistema de notificações
4. Fila de jobs / scheduler
5. Feed / timeline
6. Chat em tempo real
7. Processamento de pagamentos (sem consulta, 45 min)
8. Upload e processamento de arquivos grandes (sem consulta, 45 min)
9. Streaming de vídeo (sem consulta, 45 min)
10. Busca e web crawler (sem consulta, 45 min)
11. Ride-hailing: matching de motorista e localização em tempo real (sem consulta, 45 min)
12. RAG / busca semântica: chunking, embeddings, banco vetorial, retrieval e geração (sem consulta, 45 min)

## Fora do escopo

- Design de frontend e de produto.
- Implementação dos casos em código.

## Critérios de domínio

- [ ] Consigo seguir as 7 etapas do método sem esquecer nenhuma
- [ ] Consigo fazer estimativas de ordem de grandeza em menos de 5 minutos
- [ ] Consigo escolher 2 ou 3 pontos para aprofundar e justificar a escolha
- [ ] Consigo apontar o principal modo de falha de cada componente
- [ ] Consigo resolver os casos 07 e 08 em 45 minutos, sem consulta
- [ ] Consigo nota ≥ 4 de 5 em todos os critérios da avaliação nos dois últimos casos

## Perguntas de entrevista-alvo

- Desenhe um encurtador de URL que atenda 100 milhões de URLs por mês.
- Como você limitaria requisições por usuário num sistema com várias instâncias?
- Como garantir que um pagamento não seja processado duas vezes?
- Onde o seu desenho falha primeiro com 10x de tráfego?
- Desenhe um assistente que responde perguntas sobre a documentação interna da empresa (RAG). Como você mede se a resposta está certa?
