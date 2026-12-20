# Política de segurança

O PDCMM é um padrão de gestão em texto, não um software. Mesmo assim, ele dá
orientações sobre dados sensíveis, backups e controle de acesso (veja as
Definições 3 e 6). Uma orientação errada pode levar empresas que adotam o padrão
a expor informações.

## O que relatar por aqui

- Uma definição, asserção ou orientação de implementação que, se seguida,
  aumenta o risco de vazamento ou perda de dados.
- Exemplos no repositório que contenham, por engano, segredos ou dados reais
  (senhas, chaves, tokens, dados pessoais).
- Qualquer problema no próprio repositório que permita alterar o padrão sem
  revisão.

Dúvidas gerais sobre boas práticas de segurança não são vulnerabilidades: abra
uma issue do tipo pergunta.

## Como relatar

**Não abra uma issue pública.** Use o
[relato privado de vulnerabilidades do GitHub](https://github.com/Hibex-Solutions/pdcmm/security/advisories/new)
(aba *Security* → *Report a vulnerability*).

Inclua, se possível:

- o trecho afetado (arquivo e seção);
- o cenário em que a orientação causa o problema;
- uma sugestão de correção.

## O que esperar

- Confirmação de recebimento em até **5 dias úteis**.
- Uma avaliação inicial em até **15 dias úteis**.
- A correção é publicada como versão PATCH (ou MAJOR, se mudar o significado de
  uma asserção) e registrada no [CHANGELOG](CHANGELOG.md), com crédito a quem
  relatou, se desejar.

## Versões suportadas

Apenas a versão mais recente do padrão recebe correções.
