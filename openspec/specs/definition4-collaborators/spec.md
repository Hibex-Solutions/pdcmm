# definition4-collaborators Specification

## Purpose

Definição 4 do PDCMM, "A composição dos colaboradores deve estar catalogada":
garante que todo colaborador possa identificar e contatar os demais, reduzindo
burocracia, sem expor dados estritamente pessoais.

## Requirements

### Requirement: PDCMM-4.1 Catálogo de colaboradores acessível a todos

A empresa SHALL manter um catálogo com a identificação de todos os
colaboradores e sua alocação em times e departamentos, acessível a todos os
colaboradores, do presidente aos demais.

#### Scenario: Colaborador procura um contato

- **WHEN** um colaborador precisa falar com alguém de outro time
- **THEN** ele encontra no catálogo a identificação e a alocação dessa pessoa

### Requirement: PDCMM-4.2 Somente dados de identificação

O catálogo de colaboradores SHALL conter apenas a identificação e a alocação dos
colaboradores, sem dados estritamente pessoais como números de documentos ou
endereços.

#### Scenario: Inclusão de dado pessoal

- **WHEN** alguém tenta registrar no catálogo um dado estritamente pessoal de um colaborador
- **THEN** o dado não é incluído no catálogo acessível a todos

### Requirement: PDCMM-4.3 Registro de movimentações e marcos

Toda movimentação de colaboradores entre times ou funções, e todo marco
importante de sua passagem pela empresa, SHALL ser registrado.

#### Scenario: Mudança de time

- **WHEN** um colaborador muda de time ou de função
- **THEN** a movimentação fica registrada no catálogo e em seu histórico

#### Scenario: Memorando relevante

- **WHEN** ocorre um marco importante na passagem de um colaborador, como um memorando
- **THEN** o marco fica registrado
