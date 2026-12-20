# Delta: definition1-digital

## ADDED Requirements

### Requirement: PDCMM-1.5 Teste de restauração do backup

A empresa SHALL testar periodicamente a restauração de seus backups, e SHALL
registrar o resultado de cada teste.

#### Scenario: Teste periódico de restauração

- **WHEN** o período de teste definido pela empresa se completa
- **THEN** uma amostra dos artefatos é restaurada a partir do backup, o conteúdo restaurado é conferido e o resultado é registrado

#### Scenario: Restauração falha

- **WHEN** um teste de restauração falha
- **THEN** a falha é tratada como não conformidade e o backup é corrigido antes do próximo teste
