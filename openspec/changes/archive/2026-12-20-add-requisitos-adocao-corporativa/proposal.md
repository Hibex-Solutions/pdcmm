# Proposta: requisitos para adoção corporativa

## Por quê

Ao revisar o PDCMM do ponto de vista de uma empresa que precisa adotá-lo e
demonstrar que o segue (para a diretoria, um cliente, um investidor ou um auditor),
apareceram cinco lacunas:

1. **Ninguém é responsável.** A `PDCMM-7.4` fala no "responsável pela
   implementação" de uma definição, mas nenhuma asserção exige que esse responsável
   exista.
2. **Não há como declarar conformidade.** Uma empresa não tem uma forma padronizada
   de dizer _qual versão_ do PDCMM segue, _em qual escopo_ e _quando_ foi certificada.
   Como o padrão evolui, "seguimos o PDCMM" sem versão não significa nada.
3. **"Não aplicável" é usado, mas não é definido.** A implementação de referência da
   Definição 7 registra asserções como "não aplicável", porém a norma não diz quando
   isso é aceitável. Sem regra, "não aplicável" vira uma forma de esconder lacunas.
4. **Backup sem teste de restauração.** A `PDCMM-1.3` exige backup periódico, mas não
   que ele seja restaurável. Um backup que nunca foi restaurado não prova nada; a
   ISO/IEC 27001:2022 (controle A.8.13) também exige testes.
5. **Acessos não são revistos quando alguém sai.** A Definição 4 registra as
   movimentações de colaboradores e a Definição 6 organiza o acesso em camadas, mas
   nada exige revogar acessos a dados sensíveis quando um colaborador sai ou muda de
   função, que é uma das causas mais comuns de incidentes.

## Tipo de versão

MINOR na série `0.x`, **com mudança incompatível**: as asserções `PDCMM-A.5`,
`PDCMM-A.7`, `PDCMM-1.5` e `PDCMM-6.11` são novas obrigações, então uma empresa
em conformidade com a v0.1.0 pode deixar de estar. Pela regra de versionamento,
isso seria MAJOR depois da 1.0.0; enquanto o padrão estiver em `0.x`, é aceito em
uma versão MINOR e registrado no CHANGELOG.

## O que muda

- `pdcmm-adoption`:
  - **ADDED** `PDCMM-A.5` Declaração de conformidade
  - **ADDED** `PDCMM-A.6` Asserções não aplicáveis justificadas
  - **ADDED** `PDCMM-A.7` Responsáveis designados
  - **MODIFIED** `PDCMM-A.4` Certificação da implementação: passa a considerar
    apenas as asserções aplicáveis
- `definition1-digital`: **ADDED** `PDCMM-1.5` Teste de restauração do backup
- `definition6-sensitive-data`: **ADDED** `PDCMM-6.11` Revisão de acessos em
  movimentações

## Ideias avaliadas e descartadas

- **Níveis de maturidade normativos** (por exemplo, "PDCMM nível 1, 2 e 3"). Facilitariam
  a adoção gradual, mas permitiriam declarar conformidade sem cumprir as definições de
  dados sensíveis e de certificação, o que esvazia o padrão. No lugar, o
  [guia de adoção](../../../../docs/guia-de-adocao.md) propõe fases **não normativas**: a
  empresa só se declara em conformidade ao final.
- **Exigir publicação externa da declaração.** Nem toda empresa quer expor a própria
  gestão. A declaração precisa existir e estar disponível aos colaboradores; torná-la
  pública é uma escolha da empresa.
- **Exigir rotação periódica de todos os segredos.** É boa prática, mas a periodicidade
  certa depende do tipo de segredo. A `PDCMM-6.11` exige a troca dos segredos
  compartilhados quando alguém que os conhecia sai, que é o caso de maior risco.
