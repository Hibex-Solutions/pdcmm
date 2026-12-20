# PDCMM - Purely Digital Company Management Model

> Em português: Modelo de Gestão de Empresa Puramente Digital.

PDCMM é um padrão para documentar os processos de gestão de uma empresa
puramente digital, criado por _Hibex Solutions_ para documentar seus próprios
processos e disponibilizar a seus colaboradores, e de forma gratuita sob os
termos da [Licença Creative Commons Atribuição 4.0 Internacional (CC BY 4.0)](./LICENSE)
a quem desejar implementar o padrão em suas próprias empresas.

## Definição de empresa puramente digital

Entendemos por uma empresa puramente digital, a que oferece produtos ou
serviços que não são físicos desde o nascimento, ou seja, já nasceram como
serviços digitais. Portanto precisam gerenciar seus serviços e produtos tendo
como base as plataformas digitais de software.

Desde seus produtos e serviços, o gerenciamento de seus colaboradores, os
trabalhos realizados por eles, o processo de produção, entrega e suporte a
usuários finais, além da gestão de campanhas de marketing, e tudo mais que seja
necessário para funcionamento da empresa; tudo é feito através do uso de
software, sejam próprios ou de terceiros.

Isso nos revela que o mundo do software é real a essas empresas desde o seu
nascimento, e permanecerá dessa forma nos dias que se seguem. Para essas
empresas, o software não é um luxo ou complemento a necessidades, mas trata-se
da sua realidade e existência.

Essa é uma **"Empresa Puramente Digital"** _(Purely Digital Company)_.

## A proposta PDCMM

A proposta é que tais empresas devem não somente gerenciar seus artefatos de
softwares e documentos de forma digital, mas o seu próprio modelo de gestão
deve ser palpável digitalmente também. Basicamente toda a propriedade
intelectual é digital, e compreende seu inventário de softwares, processos e
todas as informações relevantes para a manutenção da empresa.

PDCMM é uma forma de estruturar essas informações digitais e
disponibilizá-las de forma transparente, segura e bem documentada aos
colaboradores de uma _Empresa Puramente Digital_.

## Como implementar PDCMM?

A implementação de PDCMM em uma empresa consiste em seguir 3 (três) simples passos:

### 1. Concordar com o conjunto de definições PDCMM

Quando você disponibiliza este _Conjunto de Definições PDCMM_ de forma explícita
em sua estrutura, você está concordando com elas.

### 2. Disponibilizar a documentação PDCMM aos colaboradores

A documentação PDCMM é a junção deste guia, mais a documentação de
implementação das definições (que é próprio de cada empresa). Juntos formam
a _documentação PDCMM_, e essa documentação deve estar disponível a todos os
colaboradores, independente da função na empresa.

### 3. Seguir todas as definições da documentação PDCMM

O ato de seguir as definições é uma questão cultural da empresa, e a forma como
isso é validado também é próprio de cada empresa, porém isso estará definido na
documentação de implementação. Portanto, a documentação de implementação do
PDCMM deve expor as recomendações e regras de implementação, bem como a forma
de validar se tais recomendações e regras estão sendo seguidas adequadamente.

Quando é possível validar o seguimento das recomendações e regras, também é
possível validar que este passo 3 (três) está em conformidade, e isso é o que
certifica um PDCMM devidamente implementado.

## O Guia PDCMM

O PDCMM de uma empresa é o conjunto de documentos digitais, incluindo este guia,
mas também todas suas referências, histórico de mudança nos documentos,
histórico de registros de ações internas, além da própria cultura da empresa ao
seguir as definições PDCMM.

> O PDCMM de uma empresa pode ser interpretado como seu _inventário de
> propriedade intelectual digital_.

Este guia define o que é um PDCMM e contém 7 (sete) definições formais, cada
uma com um conjunto de asserções que certificam como validar uma implementação.

Porém, este guia, propositalmente não define como implementar as definições em
si. Ao invés disso, deixa a cargo de cada empresa complementar o PDCMM, com a
disponibilização de um documento de implementação para cada uma das 7 (sete)
definições. Esse conjunto de documentos de implementação são chamados de
**"documentação de implementação PDCMM"**.

Portanto uma empresa deve unir este guia a seus documentos de implementação, e
juntos formarão a **"documentação PDCMM"**.

## As definições PDCMM

As definições PDCMM são mantidas como especificações [OpenSpec](https://github.com/Fission-AI/OpenSpec)
em [`openspec/specs/`](./openspec/specs/). Cada definição é uma _capability_, e
cada asserção é um _requirement_ normativo (escrito com `SHALL`/`MUST`)
acompanhado de cenários (`WHEN`/`THEN`) que descrevem como validá-lo.

_Uma asserção_ é uma frase que deve ser considerada verdade sempre.

_Um documento de validação de asserção_ descreve os passos necessários para
validar se de fato a asserção é verdadeira no contexto validado, e portanto,
são os passos para certificação da definição.

| # | Definição | Especificação | Modelo de implementação |
| --- | --- | --- | --- |
| — | Adoção do PDCMM | [pdcmm-adoption](./openspec/specs/pdcmm-adoption/spec.md) | — |
| 1 | Tudo é digital | [definition1-digital](./openspec/specs/definition1-digital/spec.md) | [definition1-digital.md](./implementations/definition1-digital.md) |
| 2 | Tudo deve ter histórico armazenado | [definition2-history](./openspec/specs/definition2-history/spec.md) | [definition2-history.md](./implementations/definition2-history.md) |
| 3 | Toda propriedade da empresa deve estar catalogada | [definition3-inventory](./openspec/specs/definition3-inventory/spec.md) | [definition3-inventory.md](./implementations/definition3-inventory.md) |
| 4 | A composição dos colaboradores deve estar catalogada | [definition4-collaborators](./openspec/specs/definition4-collaborators/spec.md) | [definition4-collaborators.md](./implementations/definition4-collaborators.md) |
| 5 | Todos os produtos e serviços devem estar catalogados | [definition5-products](./openspec/specs/definition5-products/spec.md) | [definition5-products.md](./implementations/definition5-products.md) |
| 6 | Os colaboradores devem saber lidar com dados sensíveis | [definition6-sensitive-data](./openspec/specs/definition6-sensitive-data/spec.md) | [definition6-sensitive-data.md](./implementations/definition6-sensitive-data.md) |
| 7 | As asserções devem ser certificadas interna e periodicamente | _Pendente_ | [definition7-recertification.md](./implementations/definition7-recertification.md) |

A _Hibex Solutions_ publica sua própria implementação como exemplo em
[`docs/implementacao-referencia.md`](./docs/implementacao-referencia.md).

### Pendências conhecidas

- Definição 7: texto e asserções ainda não escritos.
- Definição 6: implementação de referência ainda não escrita.
- Definição 5: falta a referência à documentação sobre "estrutura de projetos de plataforma".

## Estrutura do repositório

```text
openspec/
  config.yaml          # configuração do OpenSpec (idioma pt-BR)
  specs/<capability>/  # definições PDCMM normativas
  changes/             # propostas de mudança em andamento
implementations/       # modelos dos documentos de implementação de cada empresa
docs/                  # implementação de referência da Hibex Solutions
```

## Propondo mudanças nas definições

Mudanças nas definições seguem o fluxo do OpenSpec: abra uma proposta em
`openspec/changes/<nome-da-mudanca>/` com `proposal.md`, `tasks.md` e os _deltas_
das specs afetadas (`## ADDED`, `## MODIFIED`, `## REMOVED Requirements`).
Depois da aprovação, a mudança é arquivada com `openspec archive` e as specs em
`openspec/specs/` são atualizadas.

Antes de abrir um pull request, valide localmente:

```sh
npx @fission-ai/openspec@2.4.1 validate --all --strict
npx markdownlint-cli2 "**/*.md"
```

A integração contínua executa essas validações e uma verificação de links em
todo pull request. O passo a passo completo está em [CONTRIBUTING.md](./CONTRIBUTING.md).

## Licença

O texto deste padrão está licenciado sob a
[Creative Commons Atribuição 4.0 Internacional (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/deed.pt-br).
Você pode copiar, adaptar e redistribuir o PDCMM, inclusive para uso comercial,
desde que dê o crédito adequado, por exemplo:

> Baseado no PDCMM, de Hibex Solutions (<https://github.com/Hibex-Solutions/pdcmm>),
> licenciado sob CC BY 4.0.

Versões publicadas até julho de 2024 (v0.1.0) foram distribuídas sob a Licença
Apache 2.0 e continuam disponíveis sob aqueles termos.
