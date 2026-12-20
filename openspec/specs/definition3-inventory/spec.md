# definition3-inventory Specification

## Purpose

Definição 3 do PDCMM, "Toda propriedade da empresa deve estar catalogada":
garante que a propriedade pertence à empresa e não aos gestores, mantendo um
catálogo que permite transição de gestão imediata e transparente.

## Requirements

### Requirement: PDCMM-3.1 Catálogo de propriedade

A empresa SHALL manter um catálogo de toda a sua propriedade, incluindo a
própria documentação PDCMM, contas de serviço, contas bancárias, domínios,
assinaturas, equipamentos e balanços.

#### Scenario: Nova propriedade adquirida

- **WHEN** a empresa adquire um bem ou contrata um serviço
- **THEN** ele é registrado no catálogo de propriedade

### Requirement: PDCMM-3.2 Assinaturas registradas com informações relevantes

Toda assinatura de serviço pertencente à empresa SHALL estar registrada no
catálogo com as informações relevantes para sua gestão.

#### Scenario: Contratação de serviço em nuvem

- **WHEN** a empresa contrata uma assinatura de serviço
- **THEN** o catálogo registra o serviço, o titular da conta e as informações necessárias para administrá-lo

### Requirement: PDCMM-3.3 Informação sensível referenciada no catálogo

Informações sensíveis SHALL ser referenciadas no catálogo geral, indicando onde
encontrá-las, sem torná-las acessíveis a todos.

#### Scenario: Credenciais de um serviço

- **WHEN** um registro do catálogo possui senhas, chaves ou segredos associados
- **THEN** o catálogo indica onde estão armazenados, mas não expõe seu conteúdo

### Requirement: PDCMM-3.4 Transição de gestão

Os dados de propriedade SHALL estar disponíveis imediatamente e de forma
transparente a novos gestores quando a gestão mudar.

#### Scenario: Troca de gestor

- **WHEN** um gestor deixa a empresa e outro assume
- **THEN** o novo gestor encontra no catálogo toda a propriedade sob sua responsabilidade sem depender do gestor anterior

### Requirement: PDCMM-3.5 Movimentações do catálogo registradas

Toda movimentação do catálogo de propriedade SHALL ter histórico armazenado,
conforme a Definição 2.

#### Scenario: Cancelamento de assinatura

- **WHEN** uma assinatura é cancelada
- **THEN** o cancelamento fica registrado no histórico do catálogo
