# Delta: definition6-sensitive-data

## ADDED Requirements

### Requirement: PDCMM-6.11 Revisão de acessos em movimentações

Quando um colaborador deixa a empresa ou muda de função, seus acessos a dados
sensíveis SHALL ser revistos, e todo acesso que não for mais necessário SHALL ser
revogado.

#### Scenario: Saída de um colaborador

- **WHEN** um colaborador deixa a empresa
- **THEN** todos os seus acessos a dados sensíveis são revogados e os segredos compartilhados que ele conhecia são trocados

#### Scenario: Mudança de função

- **WHEN** um colaborador muda de time ou de função
- **THEN** seus acessos são comparados com a camada de acesso da nova função e os excedentes são revogados
