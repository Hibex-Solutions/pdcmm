# definition6-sensitive-data Specification

## Purpose

Definição 6 do PDCMM, "Os colaboradores devem saber lidar com dados
sensíveis": garante que dados sensíveis sejam protegidos, localizáveis,
acessíveis em camadas e recuperáveis, e que os colaboradores saibam tratá-los.

## Requirements

### Requirement: PDCMM-6.1 Domínio da técnica de compartilhamento

Todo colaborador SHALL dominar a técnica de compartilhamento de dados sensíveis
adotada pela empresa.

#### Scenario: Compartilhamento de uma credencial

- **WHEN** um colaborador precisa compartilhar um dado sensível
- **THEN** ele utiliza a técnica de compartilhamento documentada pela empresa

### Requirement: PDCMM-6.2 Técnica de compartilhamento documentada

A técnica de compartilhamento de dados sensíveis SHALL estar integralmente
documentada.

#### Scenario: Novo colaborador

- **WHEN** um novo colaborador ingressa na empresa
- **THEN** ele encontra a documentação da técnica de compartilhamento

### Requirement: PDCMM-6.3 Revisões periódicas de conhecimento

A empresa SHALL realizar revisões periódicas do conhecimento dos colaboradores
sobre o tratamento de dados sensíveis.

#### Scenario: Ciclo de revisão

- **WHEN** o período de revisão definido pela empresa se completa
- **THEN** o conhecimento dos colaboradores é revisado e o resultado é registrado

### Requirement: PDCMM-6.4 Armazenamento protegido

Dados sensíveis SHALL ser armazenados de forma protegida, e o processo de
proteção SHALL estar documentado.

#### Scenario: Armazenamento de um segredo

- **WHEN** um dado sensível é armazenado
- **THEN** ele é protegido conforme o processo de proteção documentado

### Requirement: PDCMM-6.5 Dados localizáveis pela documentação

Dados sensíveis SHALL ser localizáveis pela documentação, ainda que não possam
ser acessados por quem os localiza.

#### Scenario: Colaborador sem acesso procura um dado

- **WHEN** um colaborador sem permissão procura um dado sensível
- **THEN** a documentação indica onde o dado está e quem pode acessá-lo, sem revelar seu conteúdo

### Requirement: PDCMM-6.6 Acesso em camadas

O acesso a dados sensíveis SHALL estar organizado em camadas.

#### Scenario: Solicitação de acesso

- **WHEN** um colaborador solicita acesso a um dado sensível
- **THEN** o acesso concedido corresponde à camada adequada à sua necessidade

### Requirement: PDCMM-6.7 Meio de acesso sobressalente

Todo dado protegido SHALL ser acessível por pelo menos um meio alternativo
sobressalente.

#### Scenario: Perda do meio de acesso principal

- **WHEN** o meio de acesso principal a um dado protegido é perdido
- **THEN** o dado continua acessível pelo meio sobressalente

### Requirement: PDCMM-6.8 Níveis de sigilo

Dados sensíveis SHALL ser categorizados por níveis de sigilo, e cada nível SHALL
exigir passos extras de acesso e armazenamento em relação ao nível anterior.

#### Scenario: Dado de nível mais alto

- **WHEN** um dado é classificado em um nível de sigilo mais alto
- **THEN** seu acesso e armazenamento exigem mais passos que os do nível inferior

### Requirement: PDCMM-6.9 Último nível sobressalente físico

O último nível de acesso sobressalente SHALL ser físico, nunca digital, e todo
acesso sobressalente físico SHALL existir em mais de uma cópia.

#### Scenario: Recuperação de última instância

- **WHEN** todos os meios digitais de acesso a um dado crítico são perdidos
- **THEN** existe um meio físico de acesso, disponível em mais de uma cópia

### Requirement: PDCMM-6.10 Inspeção periódica de chaves

Todo dado que seja chave de segurança ou proteção SHALL passar por inspeções e
validações periódicas.

#### Scenario: Validação de chave sobressalente

- **WHEN** o ciclo de inspeção se completa
- **THEN** cada chave de segurança, inclusive as sobressalentes, é validada como funcional

### Requirement: PDCMM-6.11 Revisão de acessos em movimentações

Quando um colaborador deixa a empresa ou muda de função, seus acessos a dados
sensíveis SHALL ser revistos, e todo acesso que não for mais necessário SHALL ser
revogado.

#### Scenario: Saída de um colaborador

- **WHEN** um colaborador deixa a empresa
- **THEN** todos os seus acessos a dados sensíveis são revogados e os segredos compartilhados que ele conhecia são trocados

#### Scenario: Mudança de função

- **WHEN** um colaborador muda de time ou de função
- **THEN** seus acessos são comparados com a camada de acesso da nova função e os excedentes são revogados
