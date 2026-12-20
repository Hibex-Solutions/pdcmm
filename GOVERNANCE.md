# Governança do PDCMM

Este documento diz quem decide sobre o padrão, como uma versão é publicada e o que
uma empresa que adota o PDCMM pode esperar de estabilidade.

## Quem mantém

O PDCMM é criado e mantido pela [Hibex Solutions](https://hibex.co), que o publica
como padrão aberto sob [CC BY 4.0](./LICENSE). Os mantenedores estão listados em
[`.github/CODEOWNERS`](./.github/CODEOWNERS) e são os únicos que aprovam mudanças e
publicam versões.

Pessoas de fora da Hibex Solutions podem se tornar mantenedoras depois de contribuir
de forma consistente com o padrão. O convite é feito pelos mantenedores atuais e
registrado no `CODEOWNERS`.

## Como as decisões são tomadas

- **Mudanças editoriais** (PATCH) precisam da aprovação de um mantenedor.
- **Mudanças no padrão** (MINOR e MAJOR) seguem o fluxo do
  [CONTRIBUTING](./CONTRIBUTING.md#fluxo-de-uma-mudança-no-padrão): issue de proposta,
  OpenSpec change com justificativa e aprovação de um mantenedor.
- **Mudanças incompatíveis** (MAJOR) ficam abertas por no mínimo 7 dias para
  comentários antes do merge.
- Uma proposta recusada recebe a explicação na própria issue.

Os mantenedores buscam consenso. Quando ele não existe, a decisão é da Hibex
Solutions, registrada na issue ou no pull request.

## Identificadores das asserções

Cada asserção tem um identificador `PDCMM-<definição>.<número>` (a adoção usa a letra
`A`), para que empresas possam citá-la em políticas, registros e ações corretivas.

- Um identificador nunca muda de significado e nunca é reaproveitado.
- Uma asserção removida aposenta o seu identificador.
- Uma nova asserção recebe o próximo número livre da sua definição.
- Mudanças de redação que não alteram o significado mantêm o identificador.

A integração contínua rejeita identificadores ausentes, fora do formato ou repetidos.

## Versões e publicação

O padrão segue [Semantic Versioning](https://semver.org/lang/pt-BR/), com o
significado descrito em [CONTRIBUTING](./CONTRIBUTING.md#versionamento). Cada versão
publicada:

1. tem a sua seção no [CHANGELOG](./CHANGELOG.md), com data;
2. recebe uma tag Git `vX.Y.Z` e uma _release_ no GitHub;
3. é referenciada pela versão nas declarações de conformidade das empresas
   (`PDCMM-A.5`).

Uma versão publicada nunca é alterada. Correções geram uma nova versão.

## Estabilidade antes da 1.0

Enquanto o padrão estiver em `0.x`, uma versão MINOR pode conter mudanças
incompatíveis, sempre sinalizadas no CHANGELOG. Uma empresa que adota uma versão
`0.x` deve esperar ajustes e acompanhar o CHANGELOG.

A versão 1.0.0 será publicada quando:

- todas as orientações marcadas como **[SUPOSIÇÃO]** na implementação de referência
  tiverem sido validadas ou reescritas;
- o padrão tiver sido aplicado em pelo menos um ciclo completo de certificação, além
  da Hibex Solutions, com o aprendizado incorporado;
- não houver propostas de mudança incompatível abertas.

A partir da 1.0.0, mudanças incompatíveis só entram em versões MAJOR.

## Uso do nome

Qualquer empresa pode declarar que "adota o PDCMM, versão X.Y.Z", desde que mantenha
a declaração de conformidade exigida pela `PDCMM-A.5`. A certificação PDCMM é interna
(Definição 7): nenhuma empresa é "certificada pela Hibex Solutions", e o nome da Hibex
Solutions não deve ser usado para sugerir isso.

Uma política adaptada, com asserções alteradas, pode ser descrita como "baseada no
PDCMM", com o crédito exigido pela licença, mas não como conformidade com o PDCMM.
