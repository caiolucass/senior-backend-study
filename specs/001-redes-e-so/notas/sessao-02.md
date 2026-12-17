# Semana 01 · Sessão 02 — TCP: handshake, RTT, perda, TIME_WAIT, portas efêmeras e backlog

Data: 2026-12-17 · Spec: [001-redes-e-so](../spec.md) · Tarefas T006 a T010

## Resumo

Revisão das lacunas recorrentes (primeira chamada lenta, visibility timeout, commit → efeito), depois o TCP do ponto de vista de quem opera um serviço: o custo de uma conexão nova, por que perda de pacote aparece no p99, slow start, TIME_WAIT, portas efêmeras esgotadas e backlog cheio. Tudo ligado a uma correção: reusar conexões.

Vídeos usados: `navegador`, `visibility` e `entrega` (revisão) e `tcp` (novo; por enquanto sem narração).

Resultado: revisão **3 de 3**. Explicação em voz alta **3 de 5**. Quiz **7 de 8**.

## Conceitos-chave

- **RTT:** tempo de uma ida e volta na rede.
- **Handshake de 3 vias:** SYN → SYN-ACK → ACK, 1 RTT antes de qualquer dado. Depois vem o TLS: +1 RTT no 1.3, +2 no 1.2. São dois handshakes, um depois do outro.
- **Conexão nova paga TCP + TLS a cada chamada.** O pool mantém conexões abertas (keep-alive): o custo é pago uma vez e as chamadas seguintes vão direto ao HTTP. O DNS normalmente vem do cache e não entra nessa conta.
- **Keep-alive** é a conexão que continua aberta depois da resposta; o **pool** guarda essas conexões para reuso.
- **Perda de pacote e p99:** o TCP garante entrega em ordem; o pacote perdido só é reenviado depois do RTO (no mínimo 200 ms no Linux). Poucas requisições são atingidas, então a média dilui o atraso; o p99 mostra exatamente essas requisições.
- **p99:** ordene as requisições da mais rápida para a mais lenta; o p99 é o tempo abaixo do qual ficam 99% delas. Mostra a cauda que a média esconde.
- **Slow start:** conexão nova começa enviando pouco e aumenta a janela a cada ida e volta sem perda. Resposta grande em conexão nova leva mais idas e voltas do que numa conexão já em uso.
- **TIME_WAIT:** estado da conexão depois de fechada, em quem fecha primeiro, por 60 s no Linux. Segura a porta local para que pacotes atrasados não caiam numa conexão nova.
- **Portas efêmeras:** uma conexão é identificada por IP e porta de origem e de destino. Para o mesmo destino só a porta local muda, e a faixa tem cerca de 28 mil portas. Abrir e fechar uma conexão por chamada deixa portas presas em TIME_WAIT; sob carga, elas acabam e aparece `Cannot assign requested address` (no cliente, na hora).
- **Backlog:** fila do kernel com as conexões que terminaram o handshake e esperam a aplicação chamar `accept()`. Cheia, o kernel descarta o SYN: o cliente vê `connect timeout` e o servidor não tem log, porque a requisição nunca chegou à aplicação. No Tomcat, é o `acceptCount` (sessão 04).
- **Correção:** reusar conexões, com um cliente HTTP compartilhado (bean), pool e keep-alive. Tuning de kernel (faixa de portas, `tcp_tw_reuse`) vem depois e só alivia.

```java
// ruim: cliente novo a cada chamada = conexão nova (TCP + TLS) toda vez
var http = HttpClient.newHttpClient();
// bom: um cliente só (bean), com pool e keep-alive
@Bean HttpClient http() {
  return HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(2)).build();
}
```

## Portas esgotadas vs. backlog cheio

| | Portas efêmeras esgotadas | Backlog cheio |
|---|---|---|
| Onde | cliente (sua app) | servidor (kernel do destino) |
| Causa | conexão nova por chamada, portas presas em TIME_WAIT | a aplicação não aceita conexões rápido o bastante |
| Erro | `Cannot assign requested address` (imediato) | `connect timeout` |
| Confirma com | `ss -s`: milhares de conexões em TIME_WAIT | log do servidor vazio; fila de accept cheia |

## Armadilhas comuns

- Atribuir a lentidão da primeira chamada ao DNS.
- Dizer "o handshake utilizando o TCP": são dois handshakes, TCP e depois TLS.
- Achar que o p99 "tira a média": ele mostra a cauda.
- Confundir slow start com servidor lento: slow start é o começo de toda conexão TCP nova.
- Inverter causa e correção: pool com keep-alive é a correção, não a causa das portas esgotadas.
- Juntar backlog e portas efêmeras na mesma explicação.
- Chamar a porta local de "porta HTTP"; dizer "timeout" no lugar de TIME_WAIT.
- Confirmar portas esgotadas pelo p99: quem confirma é o `ss`.

## Perguntas de entrevista

**Por que abrir uma conexão nova a cada chamada HTTP é caro?**
Modelo: "Conexão nova paga o handshake TCP e o TLS, que são idas e voltas na rede antes do primeiro byte. O pool mantém conexões abertas (keep-alive), então esse custo é pago uma vez e as chamadas seguintes vão direto ao HTTP."

**Por que perda pequena de pacotes não mexe na média, mas piora o p99?**
Modelo: "A requisição que perde um pacote espera a retransmissão do TCP, centenas de ms. São poucas, então a média dilui; o p99 mostra a cauda, então é lá que aparece."

**Sob carga, o serviço dá erro ao conectar num único destino, com CPU baixa e destino saudável. O que é?**
Modelo: "Portas efêmeras esgotadas no cliente: a app abre e fecha uma conexão por chamada, e cada porta fica presa em TIME_WAIT por 60 s. Confirmo com `ss -s` e com o erro Cannot assign requested address. Corrijo reusando conexões: cliente HTTP compartilhado com pool e keep-alive. Tuning de kernel só depois."

**Os clientes veem timeout ao conectar e o servidor não tem log. Onde as requisições se perderam?**
Modelo: "Na fila do backlog do kernel do servidor: a aplicação não aceitou as conexões a tempo, a fila encheu e o kernel passou a descartar o SYN. Elas nunca chegaram à aplicação, por isso não há log."

## Dúvidas e lacunas do Caio

- Separar portas efêmeras esgotadas (cliente, `Cannot assign requested address`) de backlog cheio (servidor, `connect timeout`).
- Na confirmação, citar `ss -s` com milhares de conexões em TIME_WAIT, não o p99.
- Na perda de pacote, dizer o mecanismo: retransmissão do TCP.
- Slow start é sobre conexão nova, não sobre servidor lento.
- Pontos fortes: correção por reuso de conexões; at-least-once com consumidor idempotente; backlog sem log no servidor.
