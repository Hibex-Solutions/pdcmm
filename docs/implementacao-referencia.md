# Implementação de referência PDCMM

Este documento reúne a implementação de referência adotada pela _Hibex Solutions_
para cada definição PDCMM. Ela é um exemplo, e não faz parte da norma: as
definições normativas estão em [`openspec/specs/`](../openspec/specs/), e cada
empresa documenta sua própria implementação em [`implementations/`](../implementations/).

## Definição 1 - Tudo é digital

**USE SEMPRE DOCUMENTOS DIGITAIS E MANTENHA SEUS ARQUIVOS EM UM LOCAL CENTRALIZADO**.

- Use um serviço de armazenamento em nuvem, e centralize os dados em um único local
- Faça backup periódico para mídias físicas que estejam sob propriedade da empresa

## Definição 2 - Tudo deve ter histórico armazenado

**ARMAZENE TUDO EM REPOSITÓRIOS GIT.**

> Use [Git Large File Storage](https://git-lfs.com) para arquivos grandes e binários

Você também pode usar outros mecanismos, por exemplo: Se usar Google Drive ou serviços de
armazenamento na nuvem, eles já tem o histórico de modificações embutidos. Porém nesses casos
você precisa garantir que seus backups também contenham o histórico e não só o conteúdo dos arquivos.

> A "Definição 2" depende da "Definição 1" e também a implementa

## Definição 3 - Toda propriedade da empresa deve estar catalogada

A primeira propriedade da empresa é esta documentação PDCMM, e portanto fará parte de seu
inventário.

Precisamos de um repositório Git chamado `company`, ele conterá esta definição como documentação
além de outros documentos e todo o inventário digital, seja diretamente ou referenciado.

Esta definição estará armazenada como `docs/pdcmm-definition.md`.

Para inventário deve haver um arquivo nomeado `inventory/README.md`, que conterá um índice de
inventário digital. O inventário digital deve estar descrito de forma resumida ou indexada
neste arquivo porém devem existir outros arquivos que o complementem.

Como existem vários tipos de inventário, inclusive financeiros, fiscais, tecnológicos, etc.
Nem tudo deve estar totalmente legível a todos, pois podem existir dados "secretos". Para tal
podem haver dentro do diretório de inventário referência a outros repositórios Git como
submódulos, como: `inventory/accounting` para dados contábeis ou ainda `inventory/financial`
para dados financeiros.

Quando repositórios de inventário, tais devem ser nomeados com o prefixo `company-inventory`.
Ex: `company-inventory-accounting` e `company-inventory-financial`.

Exemplos de registros de inventário:

- Uma conta de serviço na AWS em nome da empresa
- Uma conta bancária aberta em uma instituição financeira em um CNPJ da empresa
- Um registro de domínio em um provedor DNS qualquer
- Assinatura no Google Workspace ou Azure DevOps
- Assinatura de softwares auxiliares
- Aquisição de computadores
- Balanço financeiro e fiscal anual/mensal

Quanto ao inventário, não apenas as informações de registro são importantes, mas também os
dados sensíveis relacionados a cada registro, como:

- Chaves de sistema operacionais para computadores adquiridos
- Nomes de usuários, senhas e segredos para serviços contratados

Caso existam softwares proprietário para gestão desses inventários, ou outros mecanismos para tal,
a aplicação deve residir no repositório do inventário, ou deve ser referenciado lá.

> A "Definição 3" depende da "Definição 2", pois espera-se que toda movimentação seja registrada.

## Definição 4 - A composição dos colaboradores deve estar catalogada

Deve existir um repositório Git para armazenar informações de colaboradores, e este repositório
deve ser referenciado como um submódulo Git em `collaborators/`. O repositório deve conter pelo
menos um arquivo `README.md` para esses registros, mas pode estar distribuídos em outros arquivos
e diretórios dentro do repositório, desde que sejam mapeados em `collaborators/README.md`.

Caso exista um software proprietário para essa gestão, ou outros mecanismos para tal, esses devem
residir no repositório de colaboradores, ou deve ser referenciado lá.

O repositório de colaboradores deve ser nomeado como `company-collaborators`.

## Definição 5 - Todos os produtos e serviços devem estar catalogados

Deve existir um repositório Git para armazenar informações de produtos, e este repositório
deve ser referenciado como um submódulo Git em `products/`. O repositório deve conter pelo
menos um arquivo `README.md` para descrever os produtos.

Cada produto pode ter seu próprio repositório, mas esses repositórios devem estar mapeados
como submódulos Git nesse repositório de produtos, e também devem ser mapeados no arquivo
`README.md`, portanto `/products/README.md`.

Espera-se que cada produto tenha suas especificações e documentações relevantes em si mesmo,
porém, essas documentações também podem ser referenciadas em um repositório global de
documentações `/docs` na raiz deste repositório central.

O repositório de produtos deve ser nomeado como `company-products`.

> Muitas vezes trata-se de uma plataforma de software, e neste caso o repositório de
> produtos é na verdade a descrição de um produto de plataforma.

Quando a empresa tiver apenas um produto principal, ele será sua plataforma de software,
então deve existir um repositório para o produto de plataforma, e este deve estar no
subdiretório de produtos com o nome `/products/platform`.

Quando existirem vários produtos de software distribuídos entre os times da empresa,
mesmo assim devem ser consolidados em um repositório de plataforma, de forma que
`/products/platform` sempre existirá como produto central, e ele deve referenciar todos
os demais produtos de software que compõem a plataforma.

> **Pendente:** incluir referência à documentação sobre "estrutura de projetos de plataforma".

## Definição 6 - Os colaboradores devem saber lidar com dados sensíveis

> **Pendente:** a implementação de referência desta definição ainda será escrita.

## Definição 7 - As asserções devem ser certificadas interna e periodicamente

> **Pendente:** esta definição ainda será escrita.
