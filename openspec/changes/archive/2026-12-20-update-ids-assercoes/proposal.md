# Proposta: identificadores estáveis para as asserções

## Por quê

Empresas que adotam um padrão precisam citar cada regra de forma curta e sem
ambiguidade: em políticas internas, em registros de certificação, em tickets de
ação corretiva e em conversas com auditores e clientes. Hoje uma asserção só pode
ser citada pelo nome, que é longo e pode mudar numa revisão editorial.

Padrões adotados na prática, como a ISO/IEC 27001 (controles `A.5.9`, `A.8.13`) e
o OWASP ASVS (`V2.1.1`), dão a cada regra um identificador estável. O PDCMM passa
a fazer o mesmo.

## Tipo de versão

PATCH: o significado de nenhuma asserção muda; apenas o nome de cada requirement
ganha um prefixo.

## O que muda

- Cada asserção recebe o identificador `PDCMM-<definição>.<número>`, no início do
  nome do requirement. A adoção do PDCMM usa a letra `A` (`PDCMM-A.1`).
- A numeração segue a ordem atual das asserções em cada spec.

## Regras dos identificadores

- Um identificador nunca muda de significado e nunca é reaproveitado. Uma asserção
  removida aposenta o seu identificador.
- Uma nova asserção recebe o próximo número livre da sua definição, mesmo que seja
  inserida no meio da spec.
- Mudanças de redação que não alteram o significado mantêm o identificador.

## Alternativas consideradas

- **Identificador no corpo do requirement, e não no nome.** Evitaria renomear, mas
  o identificador não apareceria no título renderizado nem nos deltas, que localizam
  requirements pelo nome. Descartada.
- **Identificadores derivados da posição, calculados por script.** Mudariam ao
  inserir uma asserção no meio da spec, o que quebra as referências das empresas.
  Descartada.
