# definition5-products Specification

## Purpose

Definição 5 do PDCMM, "Todos os produtos e serviços devem estar catalogados":
garante que todo produto, em qualquer estágio, tenha local definido, processo
de criação documentado e histórico consultável.

## Requirements

### Requirement: PDCMM-5.1 Processo de criação documentado

O processo de criação de produtos da empresa SHALL seguir padrões bem
especificados e documentados.

#### Scenario: Início de um novo produto

- **WHEN** a empresa inicia a criação de um produto
- **THEN** a criação segue o padrão documentado de criação de produtos

### Requirement: PDCMM-5.2 Local definido para cada produto

Cada produto, pronto, em desenvolvimento ou em idealização, SHALL residir em um
local específico e catalogado.

#### Scenario: Produto em idealização

- **WHEN** um produto ainda está apenas em idealização
- **THEN** ele já possui um local específico registrado no catálogo de produtos

### Requirement: PDCMM-5.3 Histórico consultável de produtos

Todo produto SHALL ter seu histórico consultável, conforme a Definição 2.

#### Scenario: Consulta da evolução de um produto

- **WHEN** um colaborador consulta a evolução de um produto
- **THEN** ele encontra o histórico de mudanças desde a idealização
