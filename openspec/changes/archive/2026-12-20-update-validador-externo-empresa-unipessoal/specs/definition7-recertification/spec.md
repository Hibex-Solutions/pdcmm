# Delta: definition7-recertification

## MODIFIED Requirements

### Requirement: PDCMM-7.2 Certificação interna

A certificação das definições SHALL ser conduzida pela própria empresa e realizada
por seus colaboradores. Quando a empresa não tiver colaboradores suficientes para
cumprir a `PDCMM-7.4`, a validação SHALL ser feita por uma pessoa externa designada
pela empresa, sob acordo de confidencialidade, e essa designação SHALL constar do
registro da certificação.

#### Scenario: Execução de um ciclo de certificação

- **WHEN** um ciclo de certificação é executado
- **THEN** as validações são conduzidas por colaboradores da empresa, seguindo os documentos de validação

#### Scenario: Empresa de uma pessoa

- **WHEN** a empresa tem um único colaborador, responsável por todas as definições
- **THEN** uma pessoa externa designada, sob acordo de confidencialidade, valida as asserções com base nas evidências, sem receber acesso aos dados sensíveis, e a designação fica registrada
