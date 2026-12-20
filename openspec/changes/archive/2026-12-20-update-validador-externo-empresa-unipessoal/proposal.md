# Proposta: validador externo em empresas sem colaboradores suficientes

## Por quê

A `PDCMM-7.2` exige que a certificação seja feita por colaboradores da empresa, e a
`PDCMM-7.4` exige que quem valida uma definição não seja o único responsável por ela.
Uma empresa com uma única pessoa nunca cumpre as duas ao mesmo tempo, e a
`PDCMM-A.6` proíbe declarar a Definição 7 como não aplicável. Na prática, o PDCMM
ficava fechado para empresas de uma pessoa só, justamente as que nascem digitais com
mais frequência.

## Tipo de versão

MINOR: relaxa uma exigência. Toda empresa em conformidade continua em conformidade.

## O que muda

- `definition7-recertification`: **MODIFIED** `PDCMM-7.2` Certificação interna. A
  certificação continua sendo conduzida pela empresa, mas, quando ela não tiver
  colaboradores suficientes para cumprir a `PDCMM-7.4`, uma pessoa externa designada
  pode validar, sob acordo de confidencialidade e com registro.
- A `PDCMM-7.4` não muda: a independência de quem valida continua obrigatória.

## Alternativas consideradas

- **Permitir autovalidação em empresas de uma pessoa.** Esvazia a `PDCMM-7.4`, que é
  o que dá valor à certificação. Descartada.
- **Permitir declarar a Definição 7 como não aplicável.** A situação que ela regula
  existe em qualquer empresa. Descartada.
- **Manter como está e registrar não conformidade permanente.** Impede a empresa de
  se declarar em conformidade sem que ela possa fazer nada a respeito. Descartada.

## Cuidados

A pessoa externa valida com base nas evidências e nos documentos de validação. Ela não
precisa, e não deve, receber acesso a dados sensíveis para isso: a `PDCMM-6.5` já
garante que eles sejam localizáveis sem serem revelados.
