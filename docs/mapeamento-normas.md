# Mapeamento do PDCMM para ISO/IEC 27001 e LGPD

> **Material informativo, não normativo.** Este mapeamento indica onde cumprir uma
> asserção PDCMM **contribui** para um controle ou um dispositivo legal. Cumprir o
> PDCMM não garante conformidade com a ISO/IEC 27001 nem com a LGPD, e este documento
> não é aconselhamento jurídico. Consulte o texto oficial das normas e profissionais
> qualificados.

Referências usadas:

- **ISO/IEC 27001:2022**: cláusulas (por exemplo, `9.2`) e controles do Anexo A
  (por exemplo, `A.8.13`).
- **LGPD**: [Lei nº 13.709/2018](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm).
- **Digitalização de documentos**: [Lei nº 13.874/2019, art. 3º, X](https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2019/lei/l13874.htm)
  e [Decreto nº 10.278/2020](https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/decreto/d10278.htm).

## Tabela de correspondência

| PDCMM | ISO/IEC 27001:2022 | LGPD e outras | Observação |
| --- | --- | --- | --- |
| `PDCMM-A.1` a `PDCMM-A.3` | 5.2 (política), 7.4 (comunicação), 7.5 (informação documentada), A.5.1, A.5.37 | Art. 50 | Documentação publicada e acessível a todos |
| `PDCMM-A.4`, `PDCMM-A.5` | 4.3 (escopo), A.5.36 | Art. 6º, X | A declaração registra escopo e versão |
| `PDCMM-A.6` | 6.1.3 d) (Declaração de Aplicabilidade) | — | Mesmo princípio: exclusões só com justificativa |
| `PDCMM-A.7` | 5.3 (papéis e responsabilidades), A.5.2 | Art. 50 | — |
| `PDCMM-1.1` | A.5.33 | Lei 13.874/2019, art. 3º, X; Decreto 10.278/2020 | Veja a nota sobre digitalização abaixo |
| `PDCMM-1.2` | A.5.9 | — | Propriedade dos ativos de informação |
| `PDCMM-1.3`, `PDCMM-1.5`, `PDCMM-2.3` | A.8.13, A.5.30 | Art. 46 | A ISO também exige teste de restauração |
| `PDCMM-1.4` | — | — | Sem correspondente direto |
| `PDCMM-2.1`, `PDCMM-2.2` | A.5.33, A.8.15 (parcial), A.8.32 | Art. 37 (parcial) | Histórico de mudanças não substitui o registro das operações de tratamento |
| `PDCMM-3.1` a `PDCMM-3.5` | A.5.9, A.5.11 | Art. 37 (parcial) | O catálogo pode abrigar o registro das operações de tratamento |
| `PDCMM-4.1`, `PDCMM-4.3` | A.5.2, A.5.18 | — | Movimentações alimentam a revisão de acessos |
| `PDCMM-4.2` | A.5.34 | Art. 6º, III (necessidade) | Minimização de dados pessoais no catálogo |
| `PDCMM-5.1` a `PDCMM-5.3` | A.5.9, A.8.25 (parcial), A.8.32 | — | — |
| `PDCMM-6.1` a `PDCMM-6.3` | A.6.3, A.5.14 | Art. 46, Art. 47 | Treinamento e regras de compartilhamento |
| `PDCMM-6.4` | A.8.24, A.5.33 | Art. 46 | — |
| `PDCMM-6.5`, `PDCMM-6.8` | A.5.12, A.5.13 | Art. 46 | Classificação e rotulagem |
| `PDCMM-6.6`, `PDCMM-6.11` | A.5.15, A.5.18, A.6.5, A.5.11 | Art. 46 | Acesso por necessidade e revogação na saída |
| `PDCMM-6.7`, `PDCMM-6.9`, `PDCMM-6.10` | A.5.17, A.5.30 | Art. 46 | Meios de recuperação de acesso |
| `PDCMM-7.1` a `PDCMM-7.7` | 9.2 (auditoria interna), 10.2 (não conformidade e ação corretiva), A.5.35, A.5.36 | Art. 50, § 2º | Avaliações periódicas do programa de governança |

## O que o PDCMM não cobre

Se a empresa busca ISO/IEC 27001 ou um programa de LGPD completo, precisará de mais do
que o PDCMM, por exemplo:

- **Análise e tratamento de riscos** (ISO 6.1.2 e 6.1.3).
- **Gestão de incidentes** (ISO A.5.24 a A.5.28) e **comunicação de incidentes** à ANPD
  e aos titulares (LGPD, art. 48).
- **Segurança na relação com fornecedores** (ISO A.5.19 a A.5.23).
- **Encarregado pelo tratamento de dados** (LGPD, art. 41) e **bases legais** para cada
  tratamento (LGPD, arts. 7º e 11).
- **Direitos dos titulares** (LGPD, art. 18).
- **Análise crítica pela direção** (ISO 9.3).

## Nota sobre digitalização de documentos

A `PDCMM-1.1` pede que documentos recebidos em papel sejam digitalizados. No Brasil,
para que o documento digitalizado tenha o mesmo valor legal do original, a
digitalização precisa seguir o Decreto nº 10.278/2020 (por exemplo, assinatura com
certificado ICP-Brasil, padrões técnicos e metadados mínimos). O decreto não se aplica
a alguns tipos de documento, como os de identificação e os relativos ao Sistema
Financeiro Nacional. **Antes de descartar um original em papel**, confirme com o
jurídico ou a contabilidade se ele pode ser descartado; o PDCMM exige o representante
digital, não o descarte.
