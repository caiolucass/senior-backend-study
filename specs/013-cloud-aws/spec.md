# Spec 013 — Cloud I (AWS): rede, compute, storage, filas, IAM

**Status:** rascunho · **Semana:** 13 · **Plano:** [plan.md](plan.md) · **Tarefas:** [tasks.md](tasks.md)

## Objetivo da semana

No fim da semana, eu devo conseguir desenhar uma arquitetura multi-AZ com segurança básica.

## Por que importa para um sênior

Em entrevistas e no dia a dia, sênior desenha a infraestrutura junto com o serviço. Saber como a rede, o IAM e os serviços gerenciados se encaixam evita falhas de disponibilidade e de segurança.

## Escopo

- VPC, subnets públicas e privadas, route tables, NAT, security groups
- Compute: EC2, ECS/Fargate, Lambda
- Storage e bancos: S3, EBS, RDS/Aurora, DynamoDB
- Filas e eventos: SQS, SNS, EventBridge
- IAM: políticas, roles, menor privilégio
- Multi-AZ vs multi-região; AWS Well-Architected
- Multi-região active-active: replicação entre regiões, conflitos de escrita e failover por DNS

## Fora do escopo

- Certificações e serviços fora do caminho de um backend (ML, analytics).

## Critérios de domínio

- [ ] Consigo desenhar uma arquitetura multi-AZ com segurança básica
- [ ] Consigo desenhar uma VPC com subnets e explicar o fluxo de tráfego de entrada e saída
- [ ] Consigo escolher entre EC2, ECS e Lambda para um caso
- [ ] Consigo escrever uma política IAM de menor privilégio
- [ ] Consigo desenhar RDS multi-AZ e explicar o failover
- [ ] Consigo explicar os pilares do Well-Architected
- [ ] Consigo conduzir o system design da semana (upload de arquivos grandes (versão curta do caso 08)) dizendo requisitos, arquitetura e onde falha

## Perguntas de entrevista-alvo

- Desenhe uma aplicação web multi-AZ na AWS.
- Como um serviço numa subnet privada acessa a internet?
- Como você dá acesso ao S3 para um serviço sem usar chaves de acesso?
- Multi-AZ ou multi-região? Quando cada um?
