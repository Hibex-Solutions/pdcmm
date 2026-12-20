# definition2-history Specification

## Purpose

Definição 2 do PDCMM, "Tudo deve ter histórico armazenado": garante que toda
mudança no inventário tecnológico seja registrada e consultável, permitindo
auditoria e análise de falhas e oportunidades. Depende da Definição 1.

## Requirements

### Requirement: PDCMM-2.1 Registro de toda mudança

A empresa SHALL registrar toda criação, alteração e remoção de arquivos e
documentos que compõem seu inventário tecnológico.

#### Scenario: Alteração de documento

- **WHEN** um documento da empresa é alterado
- **THEN** a mudança fica registrada com o conteúdo anterior recuperável

#### Scenario: Remoção de arquivo

- **WHEN** um arquivo da empresa é removido
- **THEN** a remoção fica registrada e o conteúdo removido continua recuperável pelo histórico

### Requirement: PDCMM-2.2 Histórico consultável

O histórico de mudanças SHALL estar disponível para consulta por pessoas com
acesso aos mecanismos de registro, para auditoria e busca de padrões e falhas.

#### Scenario: Auditoria de um artefato

- **WHEN** uma pessoa com acesso ao mecanismo de registro audita um artefato
- **THEN** ela consegue ver quem mudou, quando e o que foi mudado

### Requirement: PDCMM-2.3 Backup inclui o histórico

Os backups exigidos pela Definição 1 SHALL conter o histórico de mudanças e não
apenas o conteúdo atual dos arquivos.

#### Scenario: Restauração a partir de backup

- **WHEN** o armazenamento é restaurado a partir de um backup
- **THEN** o histórico de mudanças dos artefatos também é restaurado
