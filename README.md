# Pedidos por restaurante | AppSec em JavaScript

Como manter pedidos separados quando duas lojas usam o número 42? Este exemplo usa dados fictícios e uma coleção independente por restaurante. A confirmação muda o estado de um pedido apenas uma vez.

## Executar

Com Node.js 22 ou superior, execute `node --test`. Não há dependências externas. Os seis testes rodam em memória.

## Decisões

- A aplicação fornece o contexto autenticado do restaurante separadamente do número do pedido. A demonstração pressupõe que a identidade já foi verificada.
- A leitura devolve uma cópia do estado. O consumidor não recebe uma referência mutável ao registro.
- O método confirm retorna true somente na primeira transição. Uma repetição entrega false, sem gerar novo evento.

## Limites

Este exemplo didático foi preparado com auxílio de IA. Não contém código de clientes, dados reais ou integrações de pagamentos. O exemplo não autentica usuários nem valida notificações. Em produção, a confirmação exige validação do provedor, do pedido, do valor e da moeda. Múltiplos processos exigem persistência, transações e restrições de unicidade no banco. Os testes demonstram o comportamento local, sem garantir essas propriedades em produção.
