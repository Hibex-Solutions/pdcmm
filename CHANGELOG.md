# Changelog

Todas as mudanças relevantes no padrão PDCMM são registradas neste arquivo.

O formato segue [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/) e o
padrão adota [Semantic Versioning](https://semver.org/lang/pt-BR/). Veja em
[CONTRIBUTING.md](CONTRIBUTING.md#versionamento) o que MAJOR, MINOR e PATCH
significam para um documento normativo.

Enquanto o padrão estiver em `0.x`, qualquer versão MINOR pode conter mudanças
incompatíveis.

## [Não publicado]

## [0.2.0] - 2026-12-20

### Adicionado

- Guia de contribuição com fluxo de proposta via OpenSpec change.
- Código de Conduta (Contributor Covenant 3.0).
- Política de segurança com relato privado de vulnerabilidades.
- Modelos de issue e pull request, e arquivo CODEOWNERS.
- Este CHANGELOG.
- Definição 7, "As asserções devem ser certificadas interna e periodicamente",
  como spec `definition7-recertification`.
- Implementação de referência das Definições 6 e 7, e estrutura do repositório
  de plataforma na Definição 5.
- Banner ilustrativo do projeto em `.github/assets/banner.svg`.
- Identificadores estáveis para todas as asserções, no formato
  `PDCMM-<definição>.<número>` (por exemplo, `PDCMM-6.11`).
- Asserções `PDCMM-A.5` (declaração de conformidade), `PDCMM-A.6` (asserções não
  aplicáveis justificadas) e `PDCMM-A.7` (responsáveis designados).
- Asserção `PDCMM-1.5` (teste de restauração do backup).
- Asserção `PDCMM-6.11` (revisão de acessos em movimentações de colaboradores).
- Checklist de asserções em Markdown e CSV, gerado a partir das specs.
- Modelos de implementação com "como cumprimos", "como validar" e "evidência" para
  cada asserção, mais modelos de declaração de conformidade e de registro de
  certificação.
- Guia de adoção, mapeamento para ISO/IEC 27001:2022 e LGPD e documento de governança.
- Verificação na CI de identificadores e de artefatos gerados.
- `PDCMM-7.2` permite que uma pessoa externa designada, sob acordo de
  confidencialidade, valide as asserções quando a empresa não tiver colaboradores
  suficientes para cumprir a `PDCMM-7.4`, o que abre o PDCMM a empresas de uma pessoa.

### Alterado

- Correções de digitação e concordância no README e na implementação de referência.
- Licença do texto alterada de Apache-2.0 para Creative Commons Atribuição 4.0
  Internacional (CC BY 4.0), mais adequada a um padrão em texto. A v0.1.0
  continua disponível sob Apache-2.0.
- README reorganizado: badges, sumário, passos de adoção, roadmap e seção de
  contribuição.
- **Incompatível:** `PDCMM-A.4` passa a exigir a validação apenas das asserções
  aplicáveis, e as novas asserções `PDCMM-A.5`, `PDCMM-A.7`, `PDCMM-1.5` e
  `PDCMM-6.11` são obrigatórias. Uma empresa em conformidade com a v0.1.0 precisa
  cumpri-las para declarar a próxima versão.

## [0.1.0] - 2024-07-11

### Adicionado

- Primeira versão do guia PDCMM em português, com a definição de empresa
  puramente digital, os 3 passos de implementação e as Definições 1 a 7.
- Modelos de documentos de implementação em `implementations/`.

### Problemas conhecidos

- A Definição 7 tem apenas o título.
- A Definição 6 não tem a seção "Implementando".
- A Definição 5 tem um TODO pendente sobre "estrutura de projetos de plataforma".

[Não publicado]: https://github.com/Hibex-Solutions/pdcmm/compare/v0.2.0...HEAD
[0.2.0]: https://github.com/Hibex-Solutions/pdcmm/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/Hibex-Solutions/pdcmm/releases/tag/v0.1.0
