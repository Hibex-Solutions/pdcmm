# Guia de adoção do PDCMM

Este guia ajuda uma empresa a sair do "concordamos com o PDCMM" até a primeira
certificação interna. Ele **não é normativo**: as obrigações estão nas
[specs](../openspec/specs/) e no [checklist](./checklist.md). Aqui estão a ordem
sugerida, os papéis e as dúvidas mais comuns.

## O que a empresa ganha

- **Troca de gestão sem perda de controle.** Contas, domínios, assinaturas, acessos e
  produtos estão catalogados e não dependem da memória de uma pessoa
  (`PDCMM-3.4`, `PDCMM-6.11`).
- **Due diligence pronta.** Investidores, compradores e clientes grandes pedem
  inventário de ativos, de propriedade intelectual e de acessos. Com o PDCMM, isso já
  existe e tem histórico.
- **Onboarding mais curto.** Quem entra encontra quem é quem, onde está cada produto e
  como lidar com dados sensíveis (Definições 4, 5 e 6).
- **Base para normas maiores.** Boa parte do que o PDCMM exige também é pedido pela
  ISO/IEC 27001 e pela LGPD. Veja o [mapeamento](./mapeamento-normas.md).
- **Prova, e não promessa.** Cada asserção tem passos de validação e cada ciclo de
  certificação deixa registro (Definição 7).

## Papéis

| Papel | Quem costuma ser | O que faz |
| --- | --- | --- |
| Patrocinador | Sócio ou diretor | Decide adotar, define o escopo e garante tempo para o trabalho |
| Responsável pela adoção (`PDCMM-A.7`) | Alguém de operações, tecnologia ou um sócio | Coordena as fases, mantém a declaração de conformidade e conduz os ciclos de certificação |
| Responsável por definição (`PDCMM-A.7`) | Quem já cuida do assunto no dia a dia | Escreve e mantém o documento de implementação da definição |
| Validador (`PDCMM-7.4`) | Qualquer colaborador que não seja o único responsável pela definição | Executa os passos de validação e registra evidências |

Uma pessoa pode acumular papéis. O único limite é a `PDCMM-7.4`: ninguém valida
sozinho a definição que implementa.

## Fases sugeridas

Cada fase termina com um critério objetivo de "pronto". A empresa só se declara em
conformidade ao final da Fase 4; antes disso, ela está **em adoção**.

### Fase 0 - Decisão e escopo

- Escolha a versão do PDCMM que será seguida (a mais recente publicada).
- Defina o escopo: a empresa toda ou uma unidade, um conjunto de produtos.
- Designe o responsável pela adoção e os responsáveis por definição.
- Escolha onde a documentação PDCMM vai morar. Precisa ter histórico (Definição 2) e
  ser acessível a todos (`PDCMM-A.3`). A [referência](./implementacao-referencia.md)
  usa um repositório Git chamado `company`.
- Copie os [modelos](../implementations/) para esse local.

**Pronto quando:** a documentação PDCMM existe, com os responsáveis registrados
(`PDCMM-A.1`, `PDCMM-A.7`).

### Fase 1 - Fundação: tudo digital e com histórico

- Centralize os artefatos em armazenamento da empresa e tire-os de contas pessoais.
- Garanta histórico de mudanças nos locais de armazenamento.
- Configure o backup, **com histórico**, e faça o primeiro teste de restauração.

**Pronto quando:** as asserções `PDCMM-1.*` e `PDCMM-2.*` têm "Como cumprimos" e
"Como validar" preenchidos, e o primeiro teste de restauração está registrado.

### Fase 2 - Catálogos: propriedade, pessoas e produtos

- Monte o catálogo de propriedade: contas, domínios, assinaturas, equipamentos,
  contas bancárias. Comece pelo que causaria mais dano se fosse perdido.
- Monte o catálogo de colaboradores, só com identificação e alocação.
- Monte o catálogo de produtos, incluindo os que estão em idealização.

**Pronto quando:** as Definições 3, 4 e 5 têm documento de implementação completo e os
catálogos existem.

### Fase 3 - Dados sensíveis

- Classifique os dados em níveis de sigilo e escolha o cofre de segredos.
- Documente a técnica de compartilhamento e treine todos os colaboradores.
- Crie os meios de acesso sobressalentes, incluindo as cópias físicas do último nível.
- Defina o procedimento de saída e de mudança de função (`PDCMM-6.11`).

**Pronto quando:** a Definição 6 tem documento de implementação completo, o
treinamento foi registrado e as cópias físicas existem.

### Fase 4 - Primeira certificação e declaração

- Escreva o documento de implementação da Definição 7 e defina a periodicidade.
- Execute o primeiro ciclo usando o [checklist em planilha](./checklist.csv) e o
  [modelo de registro](../implementations/certification-record.md).
- Abra ações corretivas para as não conformidades e repita a validação delas.
- Publique a [declaração de conformidade](../implementations/conformance-declaration.md)
  internamente.

**Pronto quando:** todas as asserções aplicáveis estão conformes e a declaração está
disponível a todos os colaboradores (`PDCMM-A.4`, `PDCMM-A.5`).

## Tamanho da empresa

O PDCMM é o mesmo para qualquer tamanho. O que muda é o esforço:

| Porte | Como costuma ficar |
| --- | --- |
| Até ~20 pessoas | Um único repositório ou pasta para tudo; dois ou três responsáveis acumulando definições; certificação anual em poucos dias |
| ~20 a ~200 pessoas | Repositórios separados para inventário, colaboradores e produtos; responsáveis nas áreas; certificação anual com validadores de áreas diferentes |
| Mais de ~200 pessoas | Escopo por unidade ou por produto; ferramentas próprias de catálogo integradas ao repositório central; certificação possivelmente dividida ao longo do ano |

## Perguntas frequentes

### Preciso usar Git?

Não. A norma não cita ferramentas. A implementação de referência usa Git porque ele
cumpre as Definições 1 e 2 de forma simples, mas Google Drive, SharePoint ou outra
plataforma servem, desde que guardem histórico e que o backup inclua esse histórico
(`PDCMM-2.3`).

### A certificação PDCMM é uma certificação oficial?

Não. A certificação PDCMM é **interna**: a própria empresa valida as asserções
(`PDCMM-7.2`). Ela não é acreditada por nenhum organismo e a Hibex Solutions não
certifica empresas. A declaração de conformidade e os registros de certificação
servem como evidência organizada para quem precisar avaliá-la.

### O PDCMM substitui a ISO/IEC 27001 ou um programa de LGPD?

Não. Ele cobre parte do que essas normas pedem e ajuda a cumpri-las, mas não trata,
por exemplo, de análise de riscos, resposta a incidentes ou encarregado de dados.
O [mapeamento](./mapeamento-normas.md) lista o que fica de fora.

### Uma empresa de uma pessoa só pode adotar o PDCMM?

Pode. Como ninguém valida sozinho a definição que implementa (`PDCMM-7.4`), a empresa
designa uma pessoa externa de confiança, como o contador, um mentor ou um sócio de
outra empresa, para validar as asserções (`PDCMM-7.2`). A designação é registrada na
certificação, sob acordo de confidencialidade. Essa pessoa valida pelas evidências e
pelos documentos de validação, sem receber acesso aos dados sensíveis.

### Saiu uma versão nova do PDCMM. O que fazer?

Leia o [CHANGELOG](../CHANGELOG.md). Continue declarando a versão antiga até
certificar as asserções novas ou alteradas, e só então atualize a declaração
(`PDCMM-A.5`).

### Posso adaptar o PDCMM para a minha empresa?

Sim. O texto é licenciado sob CC BY 4.0: você pode copiar e adaptar, inclusive para
uso comercial, dando o crédito. Mas, se mudar asserções, não declare conformidade com
o PDCMM; declare que sua política é "baseada no PDCMM".
