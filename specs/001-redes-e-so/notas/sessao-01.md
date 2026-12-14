# Semana 01 · Sessão 01 — O caminho da requisição e DNS

Data: 2026-12-14 · Spec: [001-redes-e-so](../spec.md) · Tarefas T001 a T005

## Resumo

Primeira sessão da semana de redes. Revisão das lacunas de entrega (efeito/commit, outbox, visibility timeout), depois o mapa completo da requisição (DNS → TCP → TLS → LB/Ingress → Tomcat → filtros → DispatcherServlet → controller), o cache de DNS em camadas e por que um failover não pega, e como medir em que etapa está o tempo.

Vídeos usados: `entrega`, `outbox`, `visibility` (revisão), `navegador` (mapa) e `dns-failover` (novo).

Resultado: revisão **2,5 de 3**. Explicação em voz alta: failover **4 de 5**, caminho da API **2,5 de 5**. Quiz **6 de 8**.

Além do roteiro original, a sessão cobriu: pool preso no IP antigo, sintoma read-only, cache curto vs. zero e medição por etapa com `curl -w`.

## Conceitos-chave

- **Mapa:** DNS (nome → IP) → TCP (handshake, 1 RTT) → TLS (chaves e certificado, +1 RTT no 1.3, +2 no 1.2) → LB/Ingress (termina o TLS, escolhe instância) → Tomcat (thread do pool, padrão 200) → filtros (Spring Security) → DispatcherServlet → controller.
- **Conexão nova paga TCP + TLS** (2 a 3 RTTs antes do primeiro byte). Pool com keep-alive paga isso uma vez.
- **Cache de DNS guarda a resposta** (nome → IP) até o TTL; **conexão** é o canal TCP/TLS aberto. Conexão nova normalmente pega o DNS do cache, mas sempre paga TCP + TLS.
- **Camadas de cache:** navegador → SO → JVM (`networkaddress.cache.ttl`; no OpenJDK 30 s por padrão, para sempre com security manager ou `-1`) → resolver.
- **Failover:** o primário cai, uma réplica é promovida e o endpoint DNS do banco passa a apontar para ela.
- **Por que a app fica no IP antigo:** caches guardam o IP até o TTL e **conexão já aberta não consulta o DNS**: o pool segue no antigo até cair ou vencer o `maxLifetime`.
- **Sintoma:** se o antigo morreu, erro de conexão; se virou réplica, **leitura funciona e escrita falha com read-only**, e o health check (que só lê) passa.
- **Correção:** TTL baixo no registro, cache da JVM curto, `maxLifetime` curto no Hikari e validação de conexão.
- **Cache curto, não zero:** zero faz uma consulta DNS por conexão nova (latência, carga no resolver) e, se o DNS cair, nenhuma conexão nova abre.
- **Medir por etapa:** `curl -w` com `time_namelookup`, `time_connect`, `time_appconnect`, `time_starttransfer`. Primeiro byte − TLS alto = servidor: threads do Tomcat, `hikaricp.connections.pending`, latência das queries.
- **p99:** o tempo abaixo do qual ficam 99% das requisições. A média esconde a cauda.

## Armadilhas comuns

- Achar que o DNS é refeito a cada chamada.
- Chamar o cache de DNS de "cache compartilhado" (soa como Redis).
- Dizer que o TTL "não foi atualizado": o TTL é o prazo; os caches guardam o IP até ele vencer.
- Pular a definição do failover e o sintoma ao explicar o caso.
- Responder com a correção de outra pergunta (TTL, cache, `maxLifetime` na pergunta do primeiro acesso).
- Confundir "terminar o TLS" (onde o tráfego é decifrado: LB/Ingress) com o fim do handshake.

## Perguntas de entrevista

**Fizemos failover do banco e a aplicação continuou no IP antigo por minutos. Por quê?**
Modelo: "O primário caiu e uma réplica foi promovida; o DNS do banco passou a apontar para ela. A JVM guardou o IP antigo até o TTL e o pool manteve conexões abertas, que não consultam o DNS. A app vê erro de conexão ou escrita falhando com read-only, enquanto o health check passa. Corrijo com TTL baixo, cache da JVM curto, `maxLifetime` curto e validação de conexão."

**O que acontece quando o cliente chama sua API?**
Modelo: "O cliente resolve o nome (DNS, normalmente do cache), abre TCP (1 RTT) e TLS (+1 RTT); com pool isso é pago uma vez. A requisição chega no LB/Ingress, que termina o TLS e escolhe uma instância. No pod, o Tomcat dá uma thread, os filtros do Spring Security validam o token, o DispatcherServlet acha o método e o controller roda."

**Por que a primeira chamada é mais lenta?**
Modelo: "A primeira paga handshake TCP e TLS; as seguintes reaproveitam a conexão aberta do pool e vão direto ao HTTP."

**O curl mostra DNS, connect e TLS normais e primeiro byte em 1,8 s. Onde olhar?**
Modelo: "O tempo está entre a requisição e o primeiro byte, então é do servidor. Olho threads do Tomcat, pool do banco e latência das queries."

## Dúvidas e lacunas do Caio

- Visibility timeout: o relógio começa quando um consumidor recebe a mensagem; estourou, a **mesma** mensagem é reentregue a outro consumidor (não é "publicar de novo").
- Commit → efeito perde (at-most-once); efeito → commit duplica (at-least-once). Fácil de inverter sob pressão.
- Outbox: a palavra é "mesma transação"; o que ele não garante é "publicação única".
- Primeira chamada lenta: o custo é o handshake TCP + TLS, não o DNS (que vem do cache).
- Caminho da API: não pular LB/Ingress, Tomcat, filtros e DispatcherServlet; "terminar o TLS" é onde o tráfego é decifrado (LB/Ingress).
- Revisar p99 (o que é e por que a média engana).
- Pontos fortes: diagnóstico pelo curl (descartar etapas e ir às threads, pool e queries); pool preso no IP antigo; sintoma read-only.
