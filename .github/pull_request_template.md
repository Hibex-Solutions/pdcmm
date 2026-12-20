<!-- markdownlint-disable-file MD041 -->
## Resumo

<!-- O que muda e por quê. -->

Issue relacionada: #

## Tipo de mudança

- [ ] Editorial (PATCH): não muda o significado do padrão
- [ ] Acréscimo compatível (MINOR): nova definição, asserção ou orientação
- [ ] Mudança incompatível (MAJOR): pode tirar empresas da conformidade
- [ ] Governança do repositório (CI, modelos, documentos da comunidade)

## OpenSpec

<!-- Obrigatório para mudanças MINOR e MAJOR. Apague esta seção em mudanças editoriais. -->

- Change: `openspec/changes/<change-id>/`
- [ ] `openspec validate <change-id> --strict` passa
- [ ] `proposal.md` indica o tipo de versão (MAJOR/MINOR/PATCH)
- [ ] Cada asserção nova ou alterada tem pelo menos um scenario
- [ ] Cada asserção nova tem um identificador `PDCMM-<definição>.<número>` inédito
- [ ] Rodei `node scripts/gerar-artefatos.mjs` e incluí os arquivos regenerados

## Checklist

- [ ] Li o [CONTRIBUTING.md](https://github.com/Hibex-Solutions/pdcmm/blob/main/CONTRIBUTING.md)
- [ ] Atualizei o texto correspondente (README e `implementations/`), se aplicável
- [ ] Adicionei uma entrada em `CHANGELOG.md`, na seção "Não publicado"
- [ ] Não incluí segredos nem dados pessoais reais em exemplos
