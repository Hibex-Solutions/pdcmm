# Modelos de implementação

Esta pasta tem os modelos que uma empresa copia para montar a própria
documentação PDCMM. Copie-os para o local onde a empresa guarda a documentação
(a implementação de referência usa um repositório Git chamado `company`) e
substitua os textos em _itálico_.

| Modelo | Para que serve | Asserções |
| --- | --- | --- |
| [pdcmm-adoption.md](./pdcmm-adoption.md) | Como a empresa cumpre a adoção do PDCMM | `PDCMM-A.*` |
| [definition1-digital.md](./definition1-digital.md) | Implementação da Definição 1 | `PDCMM-1.*` |
| [definition2-history.md](./definition2-history.md) | Implementação da Definição 2 | `PDCMM-2.*` |
| [definition3-inventory.md](./definition3-inventory.md) | Implementação da Definição 3 | `PDCMM-3.*` |
| [definition4-collaborators.md](./definition4-collaborators.md) | Implementação da Definição 4 | `PDCMM-4.*` |
| [definition5-products.md](./definition5-products.md) | Implementação da Definição 5 | `PDCMM-5.*` |
| [definition6-sensitive-data.md](./definition6-sensitive-data.md) | Implementação da Definição 6 | `PDCMM-6.*` |
| [definition7-recertification.md](./definition7-recertification.md) | Implementação da Definição 7 | `PDCMM-7.*` |
| [conformance-declaration.md](./conformance-declaration.md) | Declaração de conformidade | `PDCMM-A.5`, `PDCMM-A.6`, `PDCMM-A.7` |
| [certification-record.md](./certification-record.md) | Registro de um ciclo de certificação | `PDCMM-7.2` a `PDCMM-7.6` |

Os modelos de definição são gerados a partir das specs por
[`scripts/gerar-artefatos.mjs`](../scripts/gerar-artefatos.mjs), então sempre
trazem o texto normativo da versão atual. Neste repositório, não os edite à mão:
altere a spec e rode o script.

Quer ver um exemplo preenchido? Veja a
[implementação de referência da Hibex Solutions](../docs/implementacao-referencia.md).
