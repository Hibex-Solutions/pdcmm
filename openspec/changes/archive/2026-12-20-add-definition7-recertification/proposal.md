# Proposta: adicionar a Definição 7 - Recertificação interna e periódica

## Por quê

O guia PDCMM anuncia 7 (sete) definições, mas a Definição 7, "As asserções devem
ser certificadas interna e periodicamente", tinha apenas o título. Sem ela, o
passo 3 de "Como implementar PDCMM?" (seguir as definições e validar que estão
sendo seguidas) não tem regra que garanta que a validação se repita ao longo do
tempo.

## Tipo de versão

MINOR: acrescenta uma nova definição sem alterar as existentes.

## O que muda

- Nova capability `definition7-recertification`, com as asserções da Definição 7
- A Definição 7 passa a constar no índice de definições do `README.md`
- A implementação de referência ganha as seções das Definições 6 e 7 e a
  estrutura do repositório de plataforma, que estava pendente na Definição 5

## Suposições a validar

- **[SUPOSIÇÃO]** As asserções foram deduzidas do passo 3 de "Como implementar
  PDCMM?" e do título do modelo `implementations/definition7-recertification.md`;
  não havia texto original da Definição 7.
- **[SUPOSIÇÃO]** A norma não fixa a periodicidade: ela é definida por cada
  empresa. A implementação de referência sugere ciclo anual.
