# Plano 013 — Cloud I (AWS): rede, compute, storage, filas, IAM

Deriva da [spec.md](spec.md). Sessões de seg a sex, 13:30 às 15:00, no formato da [constituição](../../.specify/memory/constitution.md).

## Abordagem

Montar uma arquitetura de referência camada por camada: rede, compute, dados, integração e identidade, terminando com a revisão pelo Well-Architected.

## Distribuição por dia

| Dia | Sessão | Tema |
|---|---|---|
| Seg | 01 | VPC, subnets, roteamento e security groups |
| Ter | 02 | Compute: EC2, ECS/Fargate e Lambda |
| Qua | 03 | Storage e bancos gerenciados: S3, EBS, RDS/Aurora, DynamoDB; multi-região active-active e failover por DNS |
| Qui | 04 | SQS, SNS, EventBridge e IAM |
| Sex | 05 | Casos de falha e perguntas de entrevista: AZ fora do ar, bucket público, credencial vazada, NAT como gargalo |

## Materiais

- AWS Well-Architected Framework
- Documentação oficial: Amazon VPC, IAM, Amazon RDS (Multi-AZ)

## Riscos e pontos de atenção

- Listar serviços sem explicar como se conectam.
- Deixar segurança e IAM para depois.
