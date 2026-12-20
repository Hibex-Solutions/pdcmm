#!/usr/bin/env node
// Gera, a partir das specs em openspec/specs/, os artefatos derivados do padrão:
//
//   docs/checklist.md           lista de todas as asserções, por definição
//   docs/checklist.csv          a mesma lista, para planilhas de certificação
//   implementations/<spec>.md   modelo de documento de implementação de cada definição
//
// Também valida os identificadores das asserções (PDCMM-<definição>.<número>).
//
// Uso:
//   node scripts/gerar-artefatos.mjs           regrava os arquivos
//   node scripts/gerar-artefatos.mjs --check   falha se algum arquivo estiver desatualizado
//
// Sem dependências: roda com Node.js 18 ou mais recente.

import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const specsDir = join(root, "openspec", "specs");
const checkOnly = process.argv.includes("--check");
const errors = [];

function definitionKey(capability) {
  if (capability === "pdcmm-adoption") return "A";
  const match = /^definition(\d+)-/.exec(capability);
  if (!match) throw new Error(`Capability sem número de definição: ${capability}`);
  return match[1];
}

function parseSpec(capability) {
  const file = join(specsDir, capability, "spec.md");
  const text = readFileSync(file, "utf8").replace(/\r\n/g, "\n");
  const purpose = /## Purpose\n\n([\s\S]*?)\n\n## /.exec(text)?.[1].replace(/\s+/g, " ").trim() ?? "";
  const key = definitionKey(capability);
  let title;
  if (key === "A") {
    title = "Adoção do PDCMM";
  } else {
    const quoted = /"([^"]+)"/.exec(purpose);
    if (!quoted) errors.push(`${capability}: o Purpose não traz o nome da definição entre aspas`);
    title = `Definição ${key} - ${quoted ? quoted[1] : capability}`;
  }

  const requirements = [];
  const blocks = text.split(/^### Requirement: /m).slice(1);
  for (const block of blocks) {
    const [header, ...rest] = block.split("\n");
    const body = rest.join("\n").split(/^#### Scenario:/m)[0].replace(/\s+/g, " ").trim();
    const scenarios = (block.match(/^#### Scenario:/gm) ?? []).length;
    const match = /^PDCMM-([A-Z]|\d+)\.(\d+) (.+)$/.exec(header.trim());
    if (!match) {
      errors.push(`${capability}: requirement sem identificador PDCMM-<definição>.<número>: "${header.trim()}"`);
      continue;
    }
    if (match[1] !== key) {
      errors.push(`${capability}: o identificador PDCMM-${match[1]}.${match[2]} não pertence à definição ${key}`);
    }
    requirements.push({ id: `PDCMM-${match[1]}.${match[2]}`, name: match[3], body, scenarios });
  }
  return { capability, key, title, purpose, requirements };
}

const specs = readdirSync(specsDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => parseSpec(entry.name))
  .sort((a, b) => (a.key === "A" ? -1 : b.key === "A" ? 1 : Number(a.key) - Number(b.key)));

const seen = new Map();
for (const spec of specs) {
  for (const req of spec.requirements) {
    if (seen.has(req.id)) errors.push(`Identificador duplicado: ${req.id} (${seen.get(req.id)} e ${spec.capability})`);
    seen.set(req.id, spec.capability);
  }
}

const total = specs.reduce((sum, spec) => sum + spec.requirements.length, 0);
const specLink = (spec, from) => `${from}openspec/specs/${spec.capability}/spec.md`;

function checklistMarkdown() {
  const lines = [
    "# Checklist de asserções PDCMM",
    "",
    "<!-- Arquivo gerado por scripts/gerar-artefatos.mjs a partir de openspec/specs/. Não edite à mão. -->",
    "",
    `O PDCMM tem ${total} asserções, distribuídas na adoção do padrão e nas ${specs.length - 1} definições.`,
    "Cada asserção tem um identificador estável (`PDCMM-<definição>.<número>`) que pode ser",
    "citado em políticas internas, registros de certificação e ações corretivas.",
    "",
    "Para conduzir uma certificação (Definição 7), use a versão em planilha,",
    "[`checklist.csv`](./checklist.csv), que já traz as colunas de resultado, evidência,",
    "responsável e ação corretiva. Ela abre no Google Sheets, no LibreOffice e no Excel",
    "(em _Dados > De texto/CSV_, com codificação UTF-8).",
    "",
    "O texto normativo e os cenários de validação de cada asserção estão nas specs",
    "linkadas em cada seção.",
    "",
    "| Definição | Asserções |",
    "| --- | --- |",
    ...specs.map((spec) => `| [${spec.title}](#${slug(spec.title)}) | ${spec.requirements.length} |`),
    `| **Total** | **${total}** |`,
  ];
  for (const spec of specs) {
    lines.push("", `## ${spec.title}`, "", `Especificação: [${spec.capability}](${specLink(spec, "../")})`, "");
    lines.push("| ID | Asserção | Texto normativo |", "| --- | --- | --- |");
    for (const req of spec.requirements) {
      lines.push(`| \`${req.id}\` | ${req.name} | ${req.body.replace(/\|/g, "\\|")} |`);
    }
  }
  return lines.join("\n") + "\n";
}

function slug(title) {
  return title
    .toLowerCase()
    .replace(/[^\p{L}\p{N} -]/gu, "")
    .replace(/ /g, "-");
}

function csvField(value) {
  return /[",\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;
}

function checklistCsv() {
  const header = [
    "ID", "Definição", "Asserção", "Texto normativo", "Aplicável (sim/não)",
    "Justificativa de não aplicabilidade", "Resultado (conforme/não conforme)",
    "Evidência", "Validado por", "Data da validação", "Ação corretiva", "Responsável pela ação", "Prazo",
  ];
  const rows = [header];
  for (const spec of specs) {
    for (const req of spec.requirements) {
      rows.push([req.id, spec.title, req.name, req.body, "", "", "", "", "", "", "", "", ""]);
    }
  }
  return rows.map((row) => row.map(csvField).join(",")).join("\n") + "\n";
}

function implementationTemplate(spec) {
  const lines = [
    `# ${spec.title}`,
    "",
    `<!-- Modelo gerado por scripts/gerar-artefatos.mjs a partir de openspec/specs/${spec.capability}/spec.md. -->`,
    "",
    "> **Modelo de documento de implementação PDCMM.** Copie este arquivo para a",
    "> documentação PDCMM da sua empresa e substitua os textos em _itálico_. Cada",
    "> asserção precisa dizer como a empresa a cumpre e como outra pessoa consegue",
    "> validar isso: as seções \"Como validar\" e \"Evidência esperada\" formam o",
    "> documento de validação exigido pela `PDCMM-7.1`.",
    "",
    "| Campo | Valor |",
    "| --- | --- |",
    "| Versão do PDCMM | _ex.: 0.2.0_ |",
    `| Responsável por esta ${spec.key === "A" ? "adoção" : "definição"} (\`PDCMM-A.7\`) | _nome e função_ |`,
    "| Última revisão | _AAAA-MM-DD_ |",
    "",
    "## Visão geral",
    "",
    `_Resuma em poucas linhas como a empresa cumpre ${spec.key === "A" ? "a adoção do PDCMM" : "esta definição"}: ferramentas, locais e processos._`,
    "",
    `Especificação normativa: [${spec.capability}](${specLink(spec, "../")}).`,
  ];
  for (const req of spec.requirements) {
    lines.push(
      "",
      `## ${req.id} ${req.name}`,
      "",
      `> ${req.body}`,
      "",
      "- **Como cumprimos:** _regras, ferramentas e responsáveis que fazem esta asserção ser verdadeira._",
      "- **Como validar:** _passos que um colaborador consegue seguir para confirmar o cumprimento._",
      "- **Evidência esperada:** _o que comprova o cumprimento: um registro, um relatório, uma consulta._",
    );
  }
  return lines.join("\n") + "\n";
}

const outputs = new Map([
  [join(root, "docs", "checklist.md"), checklistMarkdown()],
  [join(root, "docs", "checklist.csv"), checklistCsv()],
  ...specs.map((spec) => [join(root, "implementations", `${spec.capability}.md`), implementationTemplate(spec)]),
]);

if (errors.length) {
  console.error(errors.map((e) => `erro: ${e}`).join("\n"));
  process.exit(1);
}

const stale = [];
for (const [file, content] of outputs) {
  const current = existsSync(file) ? readFileSync(file, "utf8") : null;
  if (current === content) continue;
  stale.push(file.slice(root.length + 1));
  if (!checkOnly) writeFileSync(file, content);
}

if (checkOnly && stale.length) {
  console.error("Arquivos desatualizados em relação às specs:\n" + stale.map((f) => `  ${f}`).join("\n"));
  console.error("Rode `node scripts/gerar-artefatos.mjs` e inclua o resultado no commit.");
  process.exit(1);
}
console.log(`${total} asserções em ${specs.length} specs. ${checkOnly ? "Artefatos em dia." : `${stale.length} arquivo(s) atualizado(s).`}`);
