# Semana 01 · Sessão 03 — TLS, mTLS e HTTP/1.1, HTTP/2, HTTP/3 e pool de conexões

Data: 2026-12-18 · Spec: [001-redes-e-so](../spec.md) · Tarefas T011 a T015

## Resumo

Revisão das lacunas recorrentes (portas efêmeras vs. backlog, primeira chamada lenta, commit antes do efeito), depois a camada de cima do TCP: o handshake TLS e o que ele garante, a cadeia de certificados, onde o TLS termina, mTLS e o incidente clássico do certificado vencido. Em seguida, HTTP/1.1, HTTP/2 e HTTP/3 pelo ângulo do head-of-line blocking, e o pool de conexões no cliente com seus timeouts.

Vídeos usados: `tcp` e `entrega` (revisão), `tls-http` (novo, criado antes da sessão; por enquanto sem narração) e `visibility` (quiz).

Resultado: revisão **3 de 3**. Explicação em voz alta **4 de 5**. Quiz **8 de 9**.

## Conceitos-chave

- **Dois handshakes antes do HTTP:** primeiro o do TCP (SYN → SYN-ACK → ACK) abre a conexão; depois o do TLS combina as chaves da sessão e valida o certificado do servidor. Só então sai o primeiro byte do HTTP.
- **TLS 1.2 vs. 1.3:** o 1.2 gasta 2 idas e voltas (2 RTT); o 1.3 gasta 1, porque o cliente já manda o material de chave na primeira mensagem (ClientHello). Uma ida e volta é sempre ida **e** volta.
- **O que o TLS garante:** cifra o canal (ninguém no meio lê ou altera) e prova a identidade do **servidor** pelo certificado. Não diz quem é o usuário: isso é autenticação da aplicação (token, JWT, OAuth).
- **Certificado e cadeia:** o servidor manda o certificado folha e os intermediários; o cliente sobe a cadeia até uma CA raiz do truststore e confere nome (SAN) e validade. Intermediário faltando quebra o handshake na JVM (`PKIX path building failed`), mesmo que o navegador funcione.
- **Terminação de TLS:** o LB ou o Ingress decifra a conexão para conseguir **ler o HTTP** (path, host, headers) e rotear por isso (balanceamento L7). Para trás vai HTTP puro ou uma nova conexão TLS.
- **mTLS (autenticação mútua):** cliente e servidor apresentam certificado e um valida o outro. Prova **qual serviço** está chamando (ex.: só o `pedidos` chama o `pagamentos`), não o usuário. Comum entre microsserviços, muitas vezes via service mesh.
- **Certificado vencido:** o handshake falha para **todos os clientes ao mesmo tempo**, num horário exato, e o servidor **não tem log**, porque o HTTP nunca chegou à aplicação. O erro aparece no cliente (`certificate expired`, `handshake_failure`). Confirma com o erro e com a validade (`openssl s_client`). Evita com rotação automática (cert-manager, ACM), alerta de dias até vencer e recarga sem restart.
- **HTTP/1.1 keep-alive:** reusa a conexão, mas leva **uma requisição por vez**; a próxima só sai quando a resposta anterior termina. Resposta lenta segura as de trás: **head-of-line blocking** do HTTP. O cliente compensa abrindo várias conexões.
- **HTTP/2:** multiplexa várias requisições (streams) numa conexão só. Resolve o bloqueio do HTTP, mas tudo passa por um TCP que entrega em ordem: um **pacote perdido** faz todas as streams esperarem a retransmissão.
- **HTTP/3:** roda sobre QUIC, em UDP. Cada stream é independente, então a perda trava só a stream afetada; transporte e TLS 1.3 fazem um handshake só. A diferença aparece em rede com perda (celular, wifi ruim) e na troca de rede, porque a conexão QUIC sobrevive à mudança de IP.
- **Pool no cliente:** um cliente HTTP compartilhado guarda conexões abertas por destino, com um máximo por destino. Três timeouts diferentes: **connect** (abrir TCP + TLS), **read/response** (esperar a resposta) e **acquire** do pool (esperar uma conexão livre).
- **Pool esgotado:** o parceiro fica lento, todas as conexões do pool ficam ocupadas esperando resposta e as chamadas novas esperam na fila do pool até dar `Timeout waiting for connection from pool`, com CPU baixa. Corrige com read timeout curto (libera as conexões) e circuit breaker (falha rápido sem chamar o parceiro). Pool maior só cria mais conexões presas e manda mais carga para quem já está lento.

```yaml
# mTLS no cliente (Spring Boot SSL bundle)
spring.ssl.bundle.jks.api.keystore.location: classpath:cliente.p12    # certificado deste serviço
spring.ssl.bundle.jks.api.truststore.location: classpath:ca.p12       # CAs em que ele confia
spring.ssl.bundle.jks.api.reload-on-update: true                      # troca o certificado sem restart
```

```java
// um cliente só (bean): HTTP/2, mTLS e pool
@Bean RestClient api(RestClient.Builder b, SslBundles ssl) {
  var http = HttpClient.newBuilder()
    .version(HttpClient.Version.HTTP_2)
    .sslContext(ssl.getBundle("api").createSslContext())
    .connectTimeout(Duration.ofSeconds(2))
    .build();
  return b.requestFactory(new JdkClientHttpRequestFactory(http)).build();
}
```

## HTTP/1.1 vs. HTTP/2 vs. HTTP/3

| | HTTP/1.1 | HTTP/2 | HTTP/3 |
|---|---|---|---|
| Transporte | TCP | TCP | QUIC sobre UDP |
| Requisições por conexão | uma por vez | várias (streams) | várias (streams independentes) |
| Head-of-line blocking | no HTTP: resposta lenta segura as de trás | resolvido no HTTP; continua no TCP (perda trava todas) | perda trava só a stream afetada |
| Onde ganha | simples, universal | muitas chamadas paralelas | rede com perda e troca de rede |

## Armadilhas comuns

- Dizer que o TLS autentica o usuário: ele cifra o canal e prova a identidade do servidor.
- Dizer que no mTLS "só o cliente" mostra certificado: os dois mostram.
- Contar o handshake em "caminhos de ida": a unidade é a ida e volta (RTT).
- Dizer que o LB decifra para "estabelecer a conexão HTTP": ele decifra para **ler** o HTTP e rotear (L7).
- Achar que o HTTP/2 elimina todo bloqueio: a perda no TCP ainda trava todas as streams.
- Chamar o HTTP/3 de "mais seguro": ele é mais **isolado** (perda por stream), não mais criptografado.
- Dizer que o pool está "lento ou com falha": ele está **cheio**, e a causa é o parceiro lento.
- Responder a correção quando a pergunta é a causa, ou colar a resposta de outro cenário (pool num caso de certificado vencido).

## Perguntas de entrevista

**O TLS garante que o usuário que chamou sua API é quem ele diz ser?**
Modelo: "Não. O TLS cifra o canal e prova a identidade do servidor pelo certificado. Quem é o usuário fica com a autenticação da aplicação, com token ou OAuth. No mTLS, o cliente também mostra certificado, mas isso prova qual serviço chama, não qual usuário."

**Às 00:00, todas as chamadas do `pedidos` para o `pagamentos` (mTLS) falham, e o `pagamentos` não tem log. Por quê?**
Modelo: "Certificado vencido. O handshake TLS falha, a requisição HTTP nunca chega à aplicação, então não há log, e todos os clientes caem juntos num horário exato. Confirmo pelo erro no cliente e pela validade com `openssl s_client`; evito com rotação automática e alerta de dias até vencer."

**O HTTP/2 resolveu o head-of-line blocking?**
Modelo: "No HTTP, sim: ele multiplexa requisições numa conexão e uma resposta lenta não segura as outras. No TCP, não: um pacote perdido faz todas as streams esperarem a retransmissão. O HTTP/3 resolve isso com QUIC sobre UDP, onde a perda trava só a stream afetada."

**`Timeout waiting for connection from pool` com CPU baixa: o que está acontecendo?**
Modelo: "O parceiro ficou lento, todas as conexões do pool estão ocupadas esperando resposta e as chamadas novas esperam na fila do pool até o timeout. Corrijo com read timeout curto e circuit breaker; aumentar o pool só cria mais conexões presas e mais carga no parceiro."

**Explicação em voz alta (resposta modelo):**
"Antes do HTTP, o handshake TCP abre a conexão e o TLS combina as chaves e valida o certificado do servidor (no mTLS, o do cliente também). Se um certificado vence, o handshake falha para todos de uma vez e o servidor não tem log, porque o HTTP nunca chegou. Para muitas chamadas paralelas uso HTTP/2, que multiplexa requisições numa conexão, mas uma perda no TCP ainda trava todas as streams. Com o parceiro lento, encurto o read timeout e ponho circuit breaker; aumentar o pool só cria mais conexões presas."

## Dúvidas e lacunas do Caio

- Nomear os dois handshakes (TCP e TLS) e o que cada um faz, sem dica.
- Portas efêmeras vs. backlog: trocou de novo na revisão (3ª sessão seguida); certo no refazimento e no quiz.
- TIME_WAIT segura a porta **depois do fechamento**; não tem relação com "processamento das antigas".
- Responder só o que foi perguntado: na pergunta de causa, dizer a causa (parceiro lento, pool cheio) antes da correção; ler as pistas (mTLS, horário exato, sem log) antes de responder.
- Visibility timeout: dizer "recebe", não "consumida".
- Pontos fortes: primeira chamada lenta explicada pelo handshake (sem culpar o DNS), at-most-once correto, TLS vs. autenticação, certificado vencido sem log, HTTP/2 vs. HTTP/3.
