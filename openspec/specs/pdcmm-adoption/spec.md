# pdcmm-adoption Specification

## Purpose

Define como uma empresa adota o PDCMM: aceitar explicitamente o conjunto de
definições, disponibilizar a documentação PDCMM a todos os colaboradores e
manter uma documentação de implementação capaz de validar cada asserção.

## Requirements

### Requirement: PDCMM-A.1 Adesão explícita às definições

A empresa que adota o PDCMM SHALL disponibilizar o conjunto de definições PDCMM
de forma explícita em sua estrutura, o que caracteriza sua concordância com
todas as definições.

#### Scenario: Definições publicadas na estrutura da empresa

- **WHEN** a empresa declara que adota o PDCMM
- **THEN** o conjunto de definições PDCMM está disponível de forma explícita na estrutura documental da empresa

### Requirement: PDCMM-A.2 Documentação de implementação por definição

A empresa SHALL manter um documento de implementação para cada definição PDCMM,
descrevendo as regras e recomendações adotadas e os passos para validar cada
asserção da definição.

#### Scenario: Definição sem documento de implementação

- **WHEN** uma definição PDCMM não possui documento de implementação
- **THEN** a implementação do PDCMM na empresa é considerada incompleta

#### Scenario: Documento de implementação com validação

- **WHEN** um documento de implementação é publicado
- **THEN** ele descreve como validar que cada asserção da definição é verdadeira no contexto da empresa

### Requirement: PDCMM-A.3 Documentação PDCMM disponível a todos os colaboradores

A documentação PDCMM, composta por este guia e pela documentação de
implementação da empresa, SHALL estar disponível a todos os colaboradores,
independentemente da função.

#### Scenario: Colaborador de qualquer função consulta a documentação

- **WHEN** qualquer colaborador busca a documentação PDCMM
- **THEN** ele consegue acessar o guia e a documentação de implementação de todas as definições

### Requirement: PDCMM-A.4 Certificação da implementação

Uma implementação PDCMM SHALL ser considerada certificada somente quando for
possível validar, por meio dos documentos de implementação, que as regras e
recomendações de todas as definições estão sendo seguidas, em todas as asserções
aplicáveis.

#### Scenario: Validação bem-sucedida

- **WHEN** os passos de validação de todas as asserções aplicáveis são executados e confirmam o cumprimento
- **THEN** a implementação PDCMM é considerada certificada

#### Scenario: Asserção sem forma de validação

- **WHEN** alguma asserção aplicável não possui passos de validação documentados
- **THEN** a implementação PDCMM não pode ser certificada

### Requirement: PDCMM-A.5 Declaração de conformidade

A empresa que se declara em conformidade com o PDCMM SHALL manter uma declaração
de conformidade, disponível a todos os colaboradores, que informe a versão do
PDCMM seguida, o escopo da adoção, a data da última certificação e as asserções
declaradas não aplicáveis.

#### Scenario: Consulta da declaração

- **WHEN** um colaborador, cliente ou auditor pergunta qual PDCMM a empresa segue
- **THEN** a declaração informa a versão do PDCMM, o escopo, a data da última certificação e as asserções não aplicáveis

#### Scenario: Nova versão do PDCMM publicada

- **WHEN** a empresa passa a seguir uma nova versão do PDCMM
- **THEN** a declaração só é atualizada para a nova versão depois que as asserções novas ou alteradas forem certificadas

### Requirement: PDCMM-A.6 Asserções não aplicáveis justificadas

Uma asserção SHALL ser declarada não aplicável somente quando a situação que ela
regula não existe na empresa, com justificativa registrada na declaração de
conformidade e revista a cada ciclo de certificação. As asserções da adoção do
PDCMM e da Definição 7 SHALL NOT ser declaradas não aplicáveis.

#### Scenario: Situação inexistente

- **WHEN** a empresa não possui a situação regulada por uma asserção, por exemplo, nunca recebe documentos em papel
- **THEN** a asserção pode ser declarada não aplicável, com a justificativa registrada

#### Scenario: Asserção difícil de cumprir

- **WHEN** a situação regulada existe, mas a empresa ainda não cumpre a asserção
- **THEN** a asserção é registrada como não conforme, com ação corretiva, e não como não aplicável

### Requirement: PDCMM-A.7 Responsáveis designados

A empresa SHALL designar um responsável pela adoção do PDCMM como um todo e um
responsável pela implementação de cada definição, e SHALL registrar essas
designações na documentação PDCMM.

#### Scenario: Responsável sai da empresa

- **WHEN** o responsável por uma definição deixa a empresa ou a função
- **THEN** um novo responsável é designado e a mudança fica registrada no histórico
