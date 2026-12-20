# Como contribuir com o PDCMM

Obrigado pelo interesse em melhorar o PDCMM! Este repositório não contém
software: ele é um **padrão de gestão** escrito em texto. Por isso, uma
contribuição aqui é, quase sempre, uma proposta de mudança no próprio padrão.

Ao participar, você concorda em seguir o nosso [Código de Conduta](CODE_OF_CONDUCT.md).

## Tipos de contribuição

| Tipo | Exemplo | Como enviar |
| --- | --- | --- |
| **Editorial** | Erro de digitação, link quebrado, frase confusa, tradução | Pull request direto, sem OpenSpec change |
| **Mudança no padrão** | Nova definição, nova asserção, alterar ou remover uma asserção | Issue de proposta + OpenSpec change + pull request |
| **Dúvida ou ideia em aberto** | "A Definição 3 se aplica a empresas sem CNPJ?" | Issue do tipo pergunta |
| **Problema de segurança** | Recomendação que expõe dados sensíveis | Veja [SECURITY.md](SECURITY.md), **não** abra issue pública |

Na dúvida entre editorial e mudança no padrão, pergunte a si mesmo: *depois da
minha mudança, uma empresa que estava em conformidade continua em conformidade?*
Se a resposta não for um "sim" óbvio, trate como mudança no padrão.

## Como o padrão é especificado (OpenSpec)

O PDCMM usa [OpenSpec](https://github.com/Fission-AI/OpenSpec) para manter as
definições como especificações versionadas e revisáveis:

- `openspec/specs/<capability>/spec.md` é a **fonte da verdade**. Cada definição
  do PDCMM é uma *capability*, e cada asserção é um *requirement* (`SHALL`/`MUST`)
  com pelo menos um *scenario* que mostra como validá-la.
- `openspec/changes/<change-id>/` guarda uma **proposta em andamento**. Ela só é
  incorporada às specs depois de aprovada e arquivada.

Uma change tem esta estrutura:

```text
openspec/changes/<change-id>/
├── proposal.md   # por que mudar e o que muda
├── design.md     # opcional: alternativas consideradas, impacto em quem já implementa
├── tasks.md      # checklist (atualizar README, implementations/, CHANGELOG...)
└── specs/
    └── <capability>/spec.md   # deltas: ADDED / MODIFIED / REMOVED Requirements
```

Exemplo de delta para uma nova asserção na Definição 2:

```markdown
## ADDED Requirements

### Requirement: PDCMM-2.4 Retenção mínima do histórico
A empresa SHALL manter o histórico de alterações dos artefatos por, no mínimo, 5 anos.

#### Scenario: Auditoria de um artefato antigo
- **GIVEN** um documento criado há 4 anos
- **WHEN** um auditor consulta seu histórico
- **THEN** todas as alterações desde a criação estão disponíveis
```

### Identificadores das asserções

Todo requirement começa com um identificador estável no formato
`PDCMM-<definição>.<número>`, como em `PDCMM-2.4` acima. A adoção do PDCMM usa a
letra `A` (`PDCMM-A.1`). Uma nova asserção recebe o próximo número livre da sua
definição; um identificador nunca é reaproveitado, nem quando a asserção é removida.
As regras completas estão em [GOVERNANCE.md](GOVERNANCE.md#identificadores-das-asserções).

### Artefatos gerados

O [checklist](docs/checklist.md), a [planilha de certificação](docs/checklist.csv) e
os [modelos de implementação](implementations/) de cada definição são gerados a partir
das specs. Depois de arquivar uma change, regenere-os:

```sh
node scripts/gerar-artefatos.mjs
```

A integração contínua roda o mesmo script com `--check` e falha se algum desses
arquivos estiver desatualizado ou se algum identificador estiver fora do padrão.

## Fluxo de uma mudança no padrão

1. **Abra uma issue** usando o modelo *Proposta de mudança no padrão*. Descreva o
   problema antes da solução. Isso evita trabalho em algo que não será aceito.
2. **Aguarde a triagem.** Um mantenedor marca a issue como `aceita para proposta`
   ou explica por que não segue adiante.
3. **Crie a change.** Faça um fork, crie um branch e gere a change:
   - com o CLI: `openspec new change <change-id>`; ou
   - com um assistente de IA configurado por `openspec init`, usando a skill
     `openspec-propose`; ou
   - à mão, seguindo a estrutura acima.

   Use um `change-id` em kebab-case que comece com um verbo, por exemplo
   `add-retencao-historico` ou `update-definicao-6-niveis-sigilo`.
4. **Valide localmente:** `openspec validate <change-id> --strict`. Se a change já
   foi arquivada no branch, rode também `node scripts/gerar-artefatos.mjs`.
5. **Abra o pull request** preenchendo o modelo. Um PR de mudança no padrão
   contém a change *e*, se já houver consenso, a atualização do texto
   correspondente (README, `implementations/`).
6. **Revisão.** Pelo menos um mantenedor listado em
   [`.github/CODEOWNERS`](.github/CODEOWNERS) precisa aprovar. Mudanças que
   quebram compatibilidade (MAJOR) ficam abertas por no mínimo 7 dias para
   comentários da comunidade.
7. **Arquivamento.** Depois do merge, um mantenedor roda
   `openspec archive <change-id>`, o que move a change para
   `openspec/changes/archive/` e incorpora os deltas às specs, e registra a
   mudança no [CHANGELOG](CHANGELOG.md).

## Versionamento

O padrão segue [Semantic Versioning](https://semver.org/lang/pt-BR/), com o
seguinte significado para um documento normativo:

- **MAJOR**: uma empresa que estava em conformidade pode deixar de estar
  (asserção removida, endurecida ou com significado alterado; definição removida).
- **MINOR**: acréscimos compatíveis (nova definição, nova asserção opcional,
  nova orientação de implementação).
- **PATCH**: correções editoriais que não mudam o significado.

Toda change deve indicar no `proposal.md` qual tipo de versão ela exige.

## Estilo de escrita

- Idioma principal: português do Brasil. Traduções são bem-vindas como
  contribuição editorial.
- Requisitos usam `SHALL`/`MUST` (obrigatório) e `SHOULD` (recomendado), como
  pede o OpenSpec. No texto em português, use "deve" e "recomenda-se".
- Uma asserção precisa ser verificável: se não for possível escrever um
  *scenario* para ela, provavelmente é uma recomendação, não uma asserção.
- Quebre linhas em torno de 80 a 100 colunas para facilitar a revisão de diffs.

## Commits

Prefira mensagens no imperativo e em português, por exemplo
`Adiciona asserção de retenção de histórico`. Referencie a issue no corpo
(`Refs #12`).

## Licença das contribuições

O texto do PDCMM é licenciado sob
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.pt-br) (veja [LICENSE](LICENSE)).
Ao enviar uma contribuição você declara que tem o direito de fazê-lo e concorda
que ela seja distribuída sob essa mesma licença.
