# definition7-recertification Specification

## Purpose

Definição 7 do PDCMM, "As asserções devem ser certificadas interna e
periodicamente": garante que o cumprimento de todas as definições seja validado
pela própria empresa em ciclos regulares, com registro, independência de quem
valida e tratamento das não conformidades.

## Requirements

### Requirement: PDCMM-7.1 Documento de validação para cada asserção

Toda asserção de todas as definições PDCMM SHALL ter um documento de validação
de asserção que descreva os passos para verificá-la e a evidência esperada.

#### Scenario: Asserção sem documento de validação

- **WHEN** uma asserção não possui documento de validação
- **THEN** a certificação da definição correspondente é considerada incompleta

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

### Requirement: PDCMM-7.3 Periodicidade definida

A certificação SHALL acontecer em intervalos regulares, definidos na
documentação de implementação da empresa.

#### Scenario: Prazo de certificação atingido

- **WHEN** o intervalo definido desde a última certificação se completa
- **THEN** um novo ciclo de certificação de todas as definições é iniciado

### Requirement: PDCMM-7.4 Independência de quem valida

Quem valida uma definição SHALL NOT ser o único responsável pela implementação
dessa definição.

#### Scenario: Atribuição de validadores

- **WHEN** os validadores de um ciclo são definidos
- **THEN** cada definição é validada por pelo menos uma pessoa além do responsável pela sua implementação

### Requirement: PDCMM-7.5 Registro do resultado

O resultado de cada certificação SHALL ser registrado e mantido no histórico,
conforme a Definição 2.

#### Scenario: Consulta de uma certificação passada

- **WHEN** um colaborador consulta uma certificação anterior
- **THEN** ele encontra o resultado de cada asserção, as evidências e quem a validou

### Requirement: PDCMM-7.6 Ação corretiva para não conformidades

Toda não conformidade encontrada SHALL gerar uma ação corretiva com responsável
e prazo, e a ação SHALL ser verificada no ciclo de certificação seguinte.

#### Scenario: Asserção não conforme

- **WHEN** uma asserção é considerada não conforme
- **THEN** uma ação corretiva é registrada com responsável e prazo, e sua conclusão é verificada no próximo ciclo

### Requirement: PDCMM-7.7 Autocertificação

O próprio processo de certificação SHALL ser certificado em cada ciclo, como
qualquer outra definição.

#### Scenario: Validação da Definição 7

- **WHEN** um ciclo de certificação é executado
- **THEN** as asserções desta definição também são validadas e registradas
