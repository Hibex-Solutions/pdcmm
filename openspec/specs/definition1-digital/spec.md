# definition1-digital Specification

## Purpose

Definição 1 do PDCMM, "Tudo é digital": garante que todos os artefatos da
empresa existam em formato digital, em armazenamento de propriedade da empresa
e preferencialmente em formatos legíveis.

## Requirements

### Requirement: Armazenamento digital de todos os artefatos

A empresa SHALL armazenar de forma digital todos os seus artefatos, incluindo
documentos (fiscais ou não), código de software, registros e cadastros.

#### Scenario: Documento recebido em papel

- **WHEN** a empresa recebe ou produz um documento em meio físico
- **THEN** o documento é digitalizado e armazenado junto aos demais artefatos digitais

#### Scenario: Novo artefato de software

- **WHEN** um novo código, registro ou cadastro é criado
- **THEN** ele existe em formato digital no armazenamento da empresa

### Requirement: Armazenamento de propriedade da empresa

O armazenamento dos artefatos SHALL ser de propriedade da empresa, de modo que
ela detenha a posse de todos os seus artefatos digitais.

#### Scenario: Artefato em conta pessoal

- **WHEN** um artefato da empresa é encontrado apenas em uma conta ou dispositivo pessoal de um colaborador
- **THEN** ele é movido para o armazenamento de propriedade da empresa

### Requirement: Backup periódico

A empresa SHALL realizar backups periódicos de seu armazenamento digital.

#### Scenario: Verificação de backup

- **WHEN** a validação periódica da definição é executada
- **THEN** existe um backup recente do armazenamento da empresa, sob posse da empresa

### Requirement: Preferência por formatos legíveis

A empresa SHALL armazenar a informação em formatos legíveis em um editor de
texto simples, restringindo formatos binários às situações em que um formato
legível não seja possível.

#### Scenario: Documento que pode ser texto

- **WHEN** um artefato pode ser representado em formato de texto legível
- **THEN** ele é armazenado nesse formato e não em formato binário

#### Scenario: Binário gerado para distribuição

- **WHEN** uma versão binária é necessária apenas para distribuição
- **THEN** a fonte legível é armazenada e o binário é gerado a partir dela por ferramentas
