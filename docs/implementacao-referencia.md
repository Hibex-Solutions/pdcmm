# Implementação de referência PDCMM

Este documento reúne a implementação de referência adotada pela _Hibex Solutions_
para cada definição PDCMM. Ela é um exemplo, e não faz parte da norma: as
definições normativas estão em [`openspec/specs/`](../openspec/specs/), e cada
empresa documenta sua própria implementação a partir dos modelos em
[`implementations/`](../implementations/). Os identificadores `PDCMM-x.y` citados
abaixo estão no [checklist](./checklist.md).

## Adoção do PDCMM

> **[SUPOSIÇÃO]** Proposta inicial para as asserções de adoção da v0.2.0; nomes de arquivos são sugestões.

A documentação PDCMM reside no repositório Git `company`, acessível a todos os
colaboradores (`PDCMM-A.3`). Nele ficam:

- `docs/pdcmm-definition.md`: as definições PDCMM adotadas, na versão declarada (`PDCMM-A.1`)
- `docs/pdcmm-implementation/`: um documento de implementação por definição (`PDCMM-A.2`)
- `docs/pdcmm-conformance.md`: a declaração de conformidade, com a versão do PDCMM, o
  escopo, os responsáveis por definição e as asserções não aplicáveis
  (`PDCMM-A.5`, `PDCMM-A.6`, `PDCMM-A.7`)

Um sócio é o responsável pela adoção. Toda troca de responsável é feita por commit na
declaração, o que mantém o histórico das designações.

## Definição 1 - Tudo é digital

**USE SEMPRE DOCUMENTOS DIGITAIS E MANTENHA SEUS ARQUIVOS EM UM LOCAL CENTRALIZADO**.

- Use um serviço de armazenamento em nuvem, e centralize os dados em um único local
- Faça backup periódico para mídias físicas que estejam sob propriedade da empresa
- **[SUPOSIÇÃO]** A cada trimestre, restaure uma amostra do backup em um diretório vazio, compare com a
  origem (por exemplo, com `git fsck` e comparando o último commit de cada repositório)
  e registre o resultado em `certifications/backup-tests.md` (`PDCMM-1.5`)

## Definição 2 - Tudo deve ter histórico armazenado

**ARMAZENE TUDO EM REPOSITÓRIOS GIT.**

> Use [Git Large File Storage](https://git-lfs.com) para arquivos grandes e binários

Você também pode usar outros mecanismos, por exemplo: Se usar Google Drive ou serviços de
armazenamento na nuvem, eles já têm o histórico de modificações embutido. Porém nesses casos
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
Nem tudo deve estar totalmente legível a todos, pois podem existir dados "secretos". Para tal,
pode haver, dentro do diretório de inventário, referências a outros repositórios Git como
submódulos, como: `inventory/accounting` para dados contábeis ou ainda `inventory/financial`
para dados financeiros.

Quando houver repositórios de inventário, estes devem ser nomeados com o prefixo `company-inventory`.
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

- Chaves de sistemas operacionais para computadores adquiridos
- Nomes de usuários, senhas e segredos para serviços contratados

Caso existam softwares proprietários para gestão desses inventários, ou outros mecanismos para tal,
a aplicação deve residir no repositório do inventário, ou deve ser referenciado lá.

> A "Definição 3" depende da "Definição 2", pois espera-se que toda movimentação seja registrada.

## Definição 4 - A composição dos colaboradores deve estar catalogada

Deve existir um repositório Git para armazenar informações de colaboradores, e este repositório
deve ser referenciado como um submódulo Git em `collaborators/`. O repositório deve conter pelo
menos um arquivo `README.md` para esses registros, mas podem estar distribuídos em outros arquivos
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

### Estrutura do repositório de plataforma

> **[SUPOSIÇÃO]** O documento "estrutura de projetos de plataforma" não existia. A
> estrutura mínima abaixo foi proposta para substituí-lo.

O repositório `/products/platform` deve seguir pelo menos a estrutura abaixo:

```text
platform/
├── README.md        # visão geral da plataforma e índice de todos os produtos que a compõem
├── docs/            # arquitetura, decisões (ADRs) e especificações transversais
└── products/        # um submódulo Git para cada produto de software da plataforma
    └── <produto>/
```

- O `README.md` da plataforma deve listar cada produto, seu propósito, o time responsável
  e a situação atual (em idealização, em desenvolvimento, em produção ou descontinuado)
- Decisões que afetam mais de um produto devem ser registradas em `docs/` da plataforma
- Cada produto continua responsável por suas próprias especificações e documentação

## Definição 6 - Os colaboradores devem saber lidar com dados sensíveis

**NUNCA ARMAZENE SEGREDOS EM TEXTO PURO. USE UM COFRE DE SEGREDOS E DOCUMENTE ONDE CADA UM ESTÁ.**

> **[SUPOSIÇÃO]** Toda esta seção é uma proposta inicial, seguindo o estilo das demais
> definições. Os nomes de arquivos, os níveis de sigilo e as periodicidades são sugestões.

A documentação desta definição deve residir no repositório `company`, em
`docs/sensitive-data.md`, e deve descrever:

- Os níveis de sigilo adotados pela empresa e o que cada nível exige para acesso e armazenamento
- A técnica oficial de compartilhamento de dados sensíveis entre colaboradores
- O processo de proteção (onde e como os dados são armazenados) e o processo de recuperação

Sugerimos, no mínimo, os seguintes níveis de sigilo:

| Nível | Exemplo | Exigência mínima |
| ----- | ------- | ---------------- |
| Público | Site institucional, documentação aberta | Nenhuma |
| Interno | Esta documentação PDCMM, `collaborators/` | Ser colaborador |
| Confidencial | `inventory/financial`, contratos | Acesso nominal e registrado |
| Restrito | Chaves raiz, senhas de contas administrativas | Cofre de segredos, autenticação multifator e cópia física sobressalente |

Os dados sensíveis devem ser armazenados em um cofre de segredos (gerenciador de senhas
corporativo ou serviço de gestão de segredos do provedor de nuvem). Quando for necessário
mantê-los em repositórios Git, eles devem estar criptografados (ex.: [SOPS](https://github.com/getsops/sops)
ou [git-crypt](https://github.com/AGWA/git-crypt)), nunca em texto puro.

O inventário (Definição 3) deve referenciar o local de cada dado sensível, nunca o dado em si.
Assim os dados podem ser encontrados pela documentação ainda que não possam ser acessados.

Para os dados do nível mais alto, o meio sobressalente final deve ser físico (ex.: códigos de
recuperação impressos) e existir em pelo menos 2 (duas) cópias guardadas em locais distintos,
sob responsabilidade de pessoas diferentes.

Revisões periódicas:

- Pelo menos uma vez por ano, cada colaborador deve passar por uma revisão de conhecimento
  sobre a técnica de compartilhamento, e o resultado deve ser registrado
- Pelo menos uma vez por ano, as chaves de segurança/proteção e as cópias físicas devem ser
  inspecionadas, testando de fato a recuperação de acesso por meio delas

Saída e mudança de função (`PDCMM-6.11`), **[SUPOSIÇÃO]** proposta inicial:

- A saída de um colaborador segue um roteiro em `docs/offboarding.md`, que lista cada
  serviço do inventário com acesso a revogar
- Segredos compartilhados que a pessoa conhecia (senhas de contas comuns, chaves de API)
  são trocados no mesmo dia, e a troca é registrada no inventário
- Na mudança de função, os acessos da pessoa são comparados com os da camada da nova
  função, e os excedentes são revogados

> A "Definição 6" depende da "Definição 3", pois os dados sensíveis fazem parte do inventário.

## Definição 7 - As asserções devem ser certificadas interna e periodicamente

> **[SUPOSIÇÃO]** Proposta inicial; a periodicidade anual e os nomes de diretórios são sugestões.

**CERTIFIQUE TODAS AS DEFINIÇÕES PELO MENOS UMA VEZ POR ANO E REGISTRE O RESULTADO NO GIT.**

Os documentos de validação de asserção devem residir no repositório `company`, em
`docs/validations/`, com um arquivo por definição (ex.: `docs/validations/definition1.md`).
Cada documento lista as asserções da definição e, para cada uma, os passos necessários para
verificá-la e a evidência esperada. Os [modelos de implementação](../implementations/) já
trazem esses campos para cada asserção.

Cada ciclo de certificação deve ser registrado em `certifications/`, com um diretório por
ciclo nomeado pela data de início (ex.: `certifications/2026-12-01/`), contendo pelo menos um
`README.md`, a partir do [modelo de registro](../implementations/certification-record.md), com:

- A versão do guia PDCMM utilizada
- Os colaboradores que participaram e qual definição cada um validou
- O resultado de cada asserção: conforme, não conforme ou não aplicável, com a evidência
- As ações corretivas abertas, com responsável e prazo
- A situação das ações corretivas abertas no ciclo anterior

A cada mudança relevante, como troca de gestão, entrada ou saída de colaboradores com acesso a
dados restritos, ou adoção de um novo serviço essencial, recomenda-se uma certificação
extraordinária das definições afetadas.

> A "Definição 7" depende de todas as demais definições, pois as certifica, e da "Definição 2",
> pois seus registros também devem ter histórico.
