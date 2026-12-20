# Checklist de asserções PDCMM

<!-- Arquivo gerado por scripts/gerar-artefatos.mjs a partir de openspec/specs/. Não edite à mão. -->

O PDCMM tem 44 asserções, distribuídas na adoção do padrão e nas 7 definições.
Cada asserção tem um identificador estável (`PDCMM-<definição>.<número>`) que pode ser
citado em políticas internas, registros de certificação e ações corretivas.

Para conduzir uma certificação (Definição 7), use a versão em planilha,
[`checklist.csv`](./checklist.csv), que já traz as colunas de resultado, evidência,
responsável e ação corretiva. Ela abre no Google Sheets, no LibreOffice e no Excel
(em _Dados > De texto/CSV_, com codificação UTF-8).

O texto normativo e os cenários de validação de cada asserção estão nas specs
linkadas em cada seção.

| Definição | Asserções |
| --- | --- |
| [Adoção do PDCMM](#adoção-do-pdcmm) | 7 |
| [Definição 1 - Tudo é digital](#definição-1---tudo-é-digital) | 5 |
| [Definição 2 - Tudo deve ter histórico armazenado](#definição-2---tudo-deve-ter-histórico-armazenado) | 3 |
| [Definição 3 - Toda propriedade da empresa deve estar catalogada](#definição-3---toda-propriedade-da-empresa-deve-estar-catalogada) | 5 |
| [Definição 4 - A composição dos colaboradores deve estar catalogada](#definição-4---a-composição-dos-colaboradores-deve-estar-catalogada) | 3 |
| [Definição 5 - Todos os produtos e serviços devem estar catalogados](#definição-5---todos-os-produtos-e-serviços-devem-estar-catalogados) | 3 |
| [Definição 6 - Os colaboradores devem saber lidar com dados sensíveis](#definição-6---os-colaboradores-devem-saber-lidar-com-dados-sensíveis) | 11 |
| [Definição 7 - As asserções devem ser certificadas interna e periodicamente](#definição-7---as-asserções-devem-ser-certificadas-interna-e-periodicamente) | 7 |
| **Total** | **44** |

## Adoção do PDCMM

Especificação: [pdcmm-adoption](../openspec/specs/pdcmm-adoption/spec.md)

| ID | Asserção | Texto normativo |
| --- | --- | --- |
| `PDCMM-A.1` | Adesão explícita às definições | A empresa que adota o PDCMM SHALL disponibilizar o conjunto de definições PDCMM de forma explícita em sua estrutura, o que caracteriza sua concordância com todas as definições. |
| `PDCMM-A.2` | Documentação de implementação por definição | A empresa SHALL manter um documento de implementação para cada definição PDCMM, descrevendo as regras e recomendações adotadas e os passos para validar cada asserção da definição. |
| `PDCMM-A.3` | Documentação PDCMM disponível a todos os colaboradores | A documentação PDCMM, composta por este guia e pela documentação de implementação da empresa, SHALL estar disponível a todos os colaboradores, independentemente da função. |
| `PDCMM-A.4` | Certificação da implementação | Uma implementação PDCMM SHALL ser considerada certificada somente quando for possível validar, por meio dos documentos de implementação, que as regras e recomendações de todas as definições estão sendo seguidas, em todas as asserções aplicáveis. |
| `PDCMM-A.5` | Declaração de conformidade | A empresa que se declara em conformidade com o PDCMM SHALL manter uma declaração de conformidade, disponível a todos os colaboradores, que informe a versão do PDCMM seguida, o escopo da adoção, a data da última certificação e as asserções declaradas não aplicáveis. |
| `PDCMM-A.6` | Asserções não aplicáveis justificadas | Uma asserção SHALL ser declarada não aplicável somente quando a situação que ela regula não existe na empresa, com justificativa registrada na declaração de conformidade e revista a cada ciclo de certificação. As asserções da adoção do PDCMM e da Definição 7 SHALL NOT ser declaradas não aplicáveis. |
| `PDCMM-A.7` | Responsáveis designados | A empresa SHALL designar um responsável pela adoção do PDCMM como um todo e um responsável pela implementação de cada definição, e SHALL registrar essas designações na documentação PDCMM. |

## Definição 1 - Tudo é digital

Especificação: [definition1-digital](../openspec/specs/definition1-digital/spec.md)

| ID | Asserção | Texto normativo |
| --- | --- | --- |
| `PDCMM-1.1` | Armazenamento digital de todos os artefatos | A empresa SHALL armazenar de forma digital todos os seus artefatos, incluindo documentos (fiscais ou não), código de software, registros e cadastros. |
| `PDCMM-1.2` | Armazenamento de propriedade da empresa | O armazenamento dos artefatos SHALL ser de propriedade da empresa, de modo que ela detenha a posse de todos os seus artefatos digitais. |
| `PDCMM-1.3` | Backup periódico | A empresa SHALL realizar backups periódicos de seu armazenamento digital. |
| `PDCMM-1.4` | Preferência por formatos legíveis | A empresa SHALL armazenar a informação em formatos legíveis em um editor de texto simples, restringindo formatos binários às situações em que um formato legível não seja possível. |
| `PDCMM-1.5` | Teste de restauração do backup | A empresa SHALL testar periodicamente a restauração de seus backups, e SHALL registrar o resultado de cada teste. |

## Definição 2 - Tudo deve ter histórico armazenado

Especificação: [definition2-history](../openspec/specs/definition2-history/spec.md)

| ID | Asserção | Texto normativo |
| --- | --- | --- |
| `PDCMM-2.1` | Registro de toda mudança | A empresa SHALL registrar toda criação, alteração e remoção de arquivos e documentos que compõem seu inventário tecnológico. |
| `PDCMM-2.2` | Histórico consultável | O histórico de mudanças SHALL estar disponível para consulta por pessoas com acesso aos mecanismos de registro, para auditoria e busca de padrões e falhas. |
| `PDCMM-2.3` | Backup inclui o histórico | Os backups exigidos pela Definição 1 SHALL conter o histórico de mudanças e não apenas o conteúdo atual dos arquivos. |

## Definição 3 - Toda propriedade da empresa deve estar catalogada

Especificação: [definition3-inventory](../openspec/specs/definition3-inventory/spec.md)

| ID | Asserção | Texto normativo |
| --- | --- | --- |
| `PDCMM-3.1` | Catálogo de propriedade | A empresa SHALL manter um catálogo de toda a sua propriedade, incluindo a própria documentação PDCMM, contas de serviço, contas bancárias, domínios, assinaturas, equipamentos e balanços. |
| `PDCMM-3.2` | Assinaturas registradas com informações relevantes | Toda assinatura de serviço pertencente à empresa SHALL estar registrada no catálogo com as informações relevantes para sua gestão. |
| `PDCMM-3.3` | Informação sensível referenciada no catálogo | Informações sensíveis SHALL ser referenciadas no catálogo geral, indicando onde encontrá-las, sem torná-las acessíveis a todos. |
| `PDCMM-3.4` | Transição de gestão | Os dados de propriedade SHALL estar disponíveis imediatamente e de forma transparente a novos gestores quando a gestão mudar. |
| `PDCMM-3.5` | Movimentações do catálogo registradas | Toda movimentação do catálogo de propriedade SHALL ter histórico armazenado, conforme a Definição 2. |

## Definição 4 - A composição dos colaboradores deve estar catalogada

Especificação: [definition4-collaborators](../openspec/specs/definition4-collaborators/spec.md)

| ID | Asserção | Texto normativo |
| --- | --- | --- |
| `PDCMM-4.1` | Catálogo de colaboradores acessível a todos | A empresa SHALL manter um catálogo com a identificação de todos os colaboradores e sua alocação em times e departamentos, acessível a todos os colaboradores, do presidente aos demais. |
| `PDCMM-4.2` | Somente dados de identificação | O catálogo de colaboradores SHALL conter apenas a identificação e a alocação dos colaboradores, sem dados estritamente pessoais como números de documentos ou endereços. |
| `PDCMM-4.3` | Registro de movimentações e marcos | Toda movimentação de colaboradores entre times ou funções, e todo marco importante de sua passagem pela empresa, SHALL ser registrado. |

## Definição 5 - Todos os produtos e serviços devem estar catalogados

Especificação: [definition5-products](../openspec/specs/definition5-products/spec.md)

| ID | Asserção | Texto normativo |
| --- | --- | --- |
| `PDCMM-5.1` | Processo de criação documentado | O processo de criação de produtos da empresa SHALL seguir padrões bem especificados e documentados. |
| `PDCMM-5.2` | Local definido para cada produto | Cada produto, pronto, em desenvolvimento ou em idealização, SHALL residir em um local específico e catalogado. |
| `PDCMM-5.3` | Histórico consultável de produtos | Todo produto SHALL ter seu histórico consultável, conforme a Definição 2. |

## Definição 6 - Os colaboradores devem saber lidar com dados sensíveis

Especificação: [definition6-sensitive-data](../openspec/specs/definition6-sensitive-data/spec.md)

| ID | Asserção | Texto normativo |
| --- | --- | --- |
| `PDCMM-6.1` | Domínio da técnica de compartilhamento | Todo colaborador SHALL dominar a técnica de compartilhamento de dados sensíveis adotada pela empresa. |
| `PDCMM-6.2` | Técnica de compartilhamento documentada | A técnica de compartilhamento de dados sensíveis SHALL estar integralmente documentada. |
| `PDCMM-6.3` | Revisões periódicas de conhecimento | A empresa SHALL realizar revisões periódicas do conhecimento dos colaboradores sobre o tratamento de dados sensíveis. |
| `PDCMM-6.4` | Armazenamento protegido | Dados sensíveis SHALL ser armazenados de forma protegida, e o processo de proteção SHALL estar documentado. |
| `PDCMM-6.5` | Dados localizáveis pela documentação | Dados sensíveis SHALL ser localizáveis pela documentação, ainda que não possam ser acessados por quem os localiza. |
| `PDCMM-6.6` | Acesso em camadas | O acesso a dados sensíveis SHALL estar organizado em camadas. |
| `PDCMM-6.7` | Meio de acesso sobressalente | Todo dado protegido SHALL ser acessível por pelo menos um meio alternativo sobressalente. |
| `PDCMM-6.8` | Níveis de sigilo | Dados sensíveis SHALL ser categorizados por níveis de sigilo, e cada nível SHALL exigir passos extras de acesso e armazenamento em relação ao nível anterior. |
| `PDCMM-6.9` | Último nível sobressalente físico | O último nível de acesso sobressalente SHALL ser físico, nunca digital, e todo acesso sobressalente físico SHALL existir em mais de uma cópia. |
| `PDCMM-6.10` | Inspeção periódica de chaves | Todo dado que seja chave de segurança ou proteção SHALL passar por inspeções e validações periódicas. |
| `PDCMM-6.11` | Revisão de acessos em movimentações | Quando um colaborador deixa a empresa ou muda de função, seus acessos a dados sensíveis SHALL ser revistos, e todo acesso que não for mais necessário SHALL ser revogado. |

## Definição 7 - As asserções devem ser certificadas interna e periodicamente

Especificação: [definition7-recertification](../openspec/specs/definition7-recertification/spec.md)

| ID | Asserção | Texto normativo |
| --- | --- | --- |
| `PDCMM-7.1` | Documento de validação para cada asserção | Toda asserção de todas as definições PDCMM SHALL ter um documento de validação de asserção que descreva os passos para verificá-la e a evidência esperada. |
| `PDCMM-7.2` | Certificação interna | A certificação das definições SHALL ser conduzida pela própria empresa e realizada por seus colaboradores. Quando a empresa não tiver colaboradores suficientes para cumprir a `PDCMM-7.4`, a validação SHALL ser feita por uma pessoa externa designada pela empresa, sob acordo de confidencialidade, e essa designação SHALL constar do registro da certificação. |
| `PDCMM-7.3` | Periodicidade definida | A certificação SHALL acontecer em intervalos regulares, definidos na documentação de implementação da empresa. |
| `PDCMM-7.4` | Independência de quem valida | Quem valida uma definição SHALL NOT ser o único responsável pela implementação dessa definição. |
| `PDCMM-7.5` | Registro do resultado | O resultado de cada certificação SHALL ser registrado e mantido no histórico, conforme a Definição 2. |
| `PDCMM-7.6` | Ação corretiva para não conformidades | Toda não conformidade encontrada SHALL gerar uma ação corretiva com responsável e prazo, e a ação SHALL ser verificada no ciclo de certificação seguinte. |
| `PDCMM-7.7` | Autocertificação | O próprio processo de certificação SHALL ser certificado em cada ciclo, como qualquer outra definição. |
