<!-- markdownlint-disable-next-line MD041 -->
![Uma empresa digital representada como um prédio de pixels, com sete janelas acesas ligadas por circuitos às sete definições do PDCMM](./.github/assets/banner.svg)

# PDCMM - Purely Digital Company Management Model

[![CI](https://github.com/Hibex-Solutions/pdcmm/actions/workflows/ci.yml/badge.svg)](https://github.com/Hibex-Solutions/pdcmm/actions/workflows/ci.yml)
[![Licença: CC BY 4.0](https://img.shields.io/badge/licen%C3%A7a-CC%20BY%204.0-lightgrey.svg)](./LICENSE)
[![Especificado com OpenSpec](https://img.shields.io/badge/especificado%20com-OpenSpec-0ea5e9.svg)](https://github.com/Fission-AI/OpenSpec)
[![Contribuições bem-vindas](https://img.shields.io/badge/contribui%C3%A7%C3%B5es-bem--vindas-brightgreen.svg)](./CONTRIBUTING.md)

> **Modelo de Gestão de Empresa Puramente Digital.** Um padrão aberto para
> documentar, de forma digital, verificável e transparente, como uma empresa
> nascida no software é gerida.

O PDCMM foi criado pela _Hibex Solutions_ para documentar os próprios processos
e disponibilizá-los aos seus colaboradores. Ele é publicado gratuitamente, sob
a licença [CC BY 4.0](./LICENSE), para qualquer empresa que queira adotá-lo.

**Neste documento:**
[O que é](#o-que-é-uma-empresa-puramente-digital) ·
[A proposta](#a-proposta-pdcmm) ·
[As 7 definições](#as-definições-pdcmm) ·
[Como adotar](#como-adotar-o-pdcmm) ·
[Estrutura](#estrutura-do-repositório) ·
[Contribuindo](#contribuindo) ·
[Licença](#licença)

## O que é uma empresa puramente digital?

É uma empresa cujos produtos ou serviços **nasceram digitais**: não são, nem
foram, físicos. Por isso, tudo nela é gerido sobre plataformas de software,
próprias ou de terceiros:

- os produtos e serviços;
- os colaboradores e o trabalho que eles realizam;
- a produção, a entrega e o suporte aos usuários finais;
- o marketing e tudo mais que a empresa precisa para funcionar.

Para essas empresas, o software não é um luxo nem um complemento. É a sua
realidade e a sua existência, desde o nascimento. Essa é uma
**Empresa Puramente Digital** _(Purely Digital Company)_.

## A proposta PDCMM

Se toda a propriedade intelectual de uma empresa é digital (seu inventário de
softwares, processos e informações), então **o próprio modelo de gestão também
deve ser digital e palpável**, e não apenas os artefatos que ela produz.

O PDCMM é uma forma de estruturar essas informações e disponibilizá-las de modo
transparente, seguro e bem documentado aos colaboradores.

> O PDCMM de uma empresa pode ser interpretado como seu _inventário de
> propriedade intelectual digital_: este guia, os documentos de implementação,
> o histórico de mudanças desses documentos, o registro das ações internas e a
> própria cultura da empresa ao seguir as definições.

### Guia + implementação = documentação PDCMM

Este guia diz **o que** precisa ser verdade, mas propositalmente não diz
**como** fazer. Cada empresa escreve um documento de implementação para cada
definição.

| Peça | Quem escreve | O que contém |
| --- | --- | --- |
| **Guia PDCMM** (este repositório) | Comunidade PDCMM | As definições e as asserções que validam cada uma |
| **Documentação de implementação** | Cada empresa | Como a empresa cumpre cada definição e como verifica isso |
| **Documentação PDCMM** | — | A soma das duas, disponível a todos os colaboradores |

## As definições PDCMM

O padrão tem 7 (sete) definições formais. Cada uma tem um conjunto de
**asserções**: frases que devem ser sempre verdadeiras e que dizem como validar
uma implementação.

As definições são mantidas como especificações
[OpenSpec](https://github.com/Fission-AI/OpenSpec) em
[`openspec/specs/`](./openspec/specs/). Cada definição é uma _capability_, e
cada asserção é um _requirement_ normativo (`SHALL`/`MUST`) acompanhado de
cenários (`WHEN`/`THEN`) que mostram como validá-lo.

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

Quer ver um exemplo real? A _Hibex Solutions_ publica a própria implementação
em [`docs/implementacao-referencia.md`](./docs/implementacao-referencia.md).

## Como adotar o PDCMM

Adotar o PDCMM em uma empresa leva 3 (três) passos:

1. **Concordar com as definições.** Ao disponibilizar o conjunto de definições
   PDCMM de forma explícita na sua estrutura, a empresa declara que concorda
   com elas.
2. **Disponibilizar a documentação PDCMM.** Escreva os documentos de
   implementação (partindo dos [modelos](./implementations/)) e deixe a
   documentação PDCMM acessível a todos os colaboradores, independentemente da
   função.
3. **Seguir as definições e validar que são seguidas.** Seguir as definições é
   uma questão de cultura. Por isso, cada documento de implementação deve expor
   as regras e recomendações e também **como verificar** se elas estão sendo
   cumpridas.

Quando é possível validar o cumprimento dessas regras, o passo 3 está em
conformidade, e é isso que certifica um PDCMM devidamente implementado.

## Estrutura do repositório

```text
openspec/
  config.yaml          # configuração do OpenSpec (idioma pt-BR)
  specs/<capability>/  # definições PDCMM normativas (fonte da verdade)
  changes/             # propostas de mudança em andamento
implementations/       # modelos dos documentos de implementação de cada empresa
docs/                  # implementação de referência da Hibex Solutions
.github/               # CI, modelos de issue e pull request
```

## Roadmap

Pendências conhecidas no padrão:

- [ ] Definição 7: texto e asserções ainda não escritos.
- [ ] Definição 6: implementação de referência ainda não escrita.
- [ ] Definição 5: falta a referência à documentação sobre "estrutura de projetos de plataforma".

Ideias para o futuro:

- [ ] Versão do padrão em inglês.
- [ ] Mais exemplos de implementação, além da referência da Hibex Solutions.

O histórico de versões está no [CHANGELOG](./CHANGELOG.md).

## Contribuindo

Contribuições são muito bem-vindas, de correções de texto a novas asserções.

- **Correção editorial** (erro de digitação, link quebrado, frase confusa):
  abra um pull request direto.
- **Mudança no padrão** (nova definição, nova asserção, alteração de uma
  asserção): abra uma [issue de proposta](https://github.com/Hibex-Solutions/pdcmm/issues/new/choose)
  e depois um OpenSpec change em `openspec/changes/<nome-da-mudanca>/`.
- **Dúvidas e ideias:** abra uma issue do tipo pergunta.

Antes de abrir um pull request, valide localmente:

```sh
npx @fission-ai/openspec@2.4.1 validate --all --strict
npx markdownlint-cli2 "**/*.md"
```

A integração contínua executa essas validações e uma verificação de links em
todo pull request. O passo a passo completo está em
[CONTRIBUTING.md](./CONTRIBUTING.md).

Ao participar, você concorda com o nosso [Código de Conduta](./CODE_OF_CONDUCT.md).
Encontrou algo que expõe dados sensíveis? Siga a [política de segurança](./SECURITY.md)
em vez de abrir uma issue pública.

## Licença

O texto deste padrão está licenciado sob a
[Creative Commons Atribuição 4.0 Internacional (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/deed.pt-br).
Você pode copiar, adaptar e redistribuir o PDCMM, inclusive para uso comercial,
desde que dê o crédito adequado, por exemplo:

> Baseado no PDCMM, de Hibex Solutions (<https://github.com/Hibex-Solutions/pdcmm>),
> licenciado sob CC BY 4.0.

Versões publicadas até julho de 2024 (v0.1.0) foram distribuídas sob a Licença
Apache 2.0 e continuam disponíveis sob aqueles termos.
