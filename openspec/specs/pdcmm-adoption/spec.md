# pdcmm-adoption Specification

## Purpose

Define como uma empresa adota o PDCMM: aceitar explicitamente o conjunto de
definições, disponibilizar a documentação PDCMM a todos os colaboradores e
manter uma documentação de implementação capaz de validar cada asserção.

## Requirements

### Requirement: Adesão explícita às definições

A empresa que adota o PDCMM SHALL disponibilizar o conjunto de definições PDCMM
de forma explícita em sua estrutura, o que caracteriza sua concordância com
todas as definições.

#### Scenario: Definições publicadas na estrutura da empresa

- **WHEN** a empresa declara que adota o PDCMM
- **THEN** o conjunto de definições PDCMM está disponível de forma explícita na estrutura documental da empresa

### Requirement: Documentação de implementação por definição

A empresa SHALL manter um documento de implementação para cada definição PDCMM,
descrevendo as regras e recomendações adotadas e os passos para validar cada
asserção da definição.

#### Scenario: Definição sem documento de implementação

- **WHEN** uma definição PDCMM não possui documento de implementação
- **THEN** a implementação do PDCMM na empresa é considerada incompleta

#### Scenario: Documento de implementação com validação

- **WHEN** um documento de implementação é publicado
- **THEN** ele descreve como validar que cada asserção da definição é verdadeira no contexto da empresa

### Requirement: Documentação PDCMM disponível a todos os colaboradores

A documentação PDCMM, composta por este guia e pela documentação de
implementação da empresa, SHALL estar disponível a todos os colaboradores,
independentemente da função.

#### Scenario: Colaborador de qualquer função consulta a documentação

- **WHEN** qualquer colaborador busca a documentação PDCMM
- **THEN** ele consegue acessar o guia e a documentação de implementação de todas as definições

### Requirement: Certificação da implementação

Uma implementação PDCMM SHALL ser considerada certificada somente quando for
possível validar, por meio dos documentos de implementação, que as regras e
recomendações de todas as definições estão sendo seguidas.

#### Scenario: Validação bem-sucedida

- **WHEN** os passos de validação de todas as asserções são executados e confirmam o cumprimento
- **THEN** a implementação PDCMM é considerada certificada

#### Scenario: Asserção sem forma de validação

- **WHEN** alguma asserção não possui passos de validação documentados
- **THEN** a implementação PDCMM não pode ser certificada
