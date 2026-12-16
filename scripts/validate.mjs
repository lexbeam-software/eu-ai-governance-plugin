import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const root = process.cwd();
// The tools checkout this script runs from: it holds the changelog and the contributor documents.
const toolsRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const failures = [];
const passes = [];

function read(relative) {
  return fs.readFileSync(path.join(root, relative), "utf8").replace(/^\uFEFF/, "");
}

function check(name, condition, detail = "") {
  if (condition) passes.push(name);
  else failures.push(`${name}${detail ? `: ${detail}` : ""}`);
}

function filesUnder(relative) {
  const base = path.join(root, relative);
  return fs.readdirSync(base, { withFileTypes: true }).flatMap((entry) => {
    const child = path.join(relative, entry.name);
    return entry.isDirectory() ? filesUnder(child) : [child];
  });
}

// In a git worktree .git is a file, in a clone a folder; neither is part of the plugin.
const isGit = (file) => file === ".git" || file.startsWith(".git/");

const plugin = JSON.parse(read(".claude-plugin/plugin.json"));
const marketplace = JSON.parse(read(".claude-plugin/marketplace.json"));
const mcp = JSON.parse(read(".mcp.json"));

check("plugin name", plugin.name === "eu-ai-governance");
// Since 1.2.5 the changelog lives on tools, next to this script; main holds the plugin only.
const changelog = fs.readFileSync(path.join(toolsRoot, "CHANGELOG.md"), "utf8");
// Since 1.2.6 the README carries no badge images (the directory holds remote images in a plugin), so the version
// is aligned between the manifest and the changelog on tools.
check("version alignment", changelog.includes(`## [${plugin.version}]`));
check("README without images", !/!\[[^\]]*\]\(/.test(read("README.md")) && !/<img\b/i.test(read("README.md")));
check("marketplace source", marketplace.plugins?.[0]?.source === "./");
check("license metadata", plugin.license === "Apache-2.0" && marketplace.plugins?.[0]?.license === "Apache-2.0");
check("license file", fs.existsSync(path.join(root, "LICENSE")) && read("LICENSE").includes("Apache License"));
check("plugin MCP wrapper", typeof mcp.mcpServers === "object" && !Array.isArray(mcp.mcpServers));
check("Lexbeam MCP", mcp.mcpServers?.["eu-ai-act"]?.type === "http" && mcp.mcpServers?.["eu-ai-act"]?.url === "https://mcp.lexbeam.com/mcp");
check("only bundled MCP is Lexbeam", Object.keys(mcp.mcpServers ?? {}).join(",") === "eu-ai-act");

// Anthropic's directory accepts scripts, programs and other restricted files only from Verified organisations.
// The plugin branch therefore holds Markdown, text, JSON and YAML files only; the website lives on gh-pages
// and this check on the tools branch.
// Since 15 December 2026 the directory also refuses every update of a plugin that ships an image or font
// (AUTO_REFUSED: "Remove every image and font, including the icon"), and a version bump already counts as a
// change. So main ships no image or font, no icon field, and no root plugin.json or mcp.json (the OpenAI
// variant, which pointed at the images); those live under openai/ on this branch.
const allowedFile = /\.(md|txt|json|ya?ml)$|(^|\/)(LICENSE|\.gitignore)$/;
const imageOrFontName = /\.(png|apng|jpe?g|gif|webp|avif|heic|heif|bmp|tiff?|ico|icns|svgz?|ttf|otf|ttc|woff2?|eot)$/i;
const imageOrFontMagic = [
  [0x89, 0x50, 0x4e, 0x47], [0xff, 0xd8, 0xff], [0x47, 0x49, 0x46, 0x38], [0x00, 0x00, 0x01, 0x00],
  [0x77, 0x4f, 0x46, 0x46], [0x77, 0x4f, 0x46, 0x32], [0x4f, 0x54, 0x54, 0x4f], [0x00, 0x01, 0x00, 0x00]
];
const shipped = filesUnder(".").filter((file) => !isGit(file));
for (const file of shipped) {
  const head = fs.readFileSync(path.join(root, file)).subarray(0, 512);
  const isWebp = head.subarray(0, 4).toString("latin1") === "RIFF" && head.subarray(8, 12).toString("latin1") === "WEBP";
  check(`allowed file type ${file}`, allowedFile.test(file));
  check(`no shebang ${file}`, !head.subarray(0, 2).equals(Buffer.from("#!")));
  check(`no image or font file ${file}`, !imageOrFontName.test(file) && !isWebp &&
    !imageOrFontMagic.some((magic) => magic.every((byte, i) => head[i] === byte)) &&
    !/^\s*(<\?xml[^>]*>\s*)?<svg[\s>]/i.test(head.toString("latin1")));
}
check("no root plugin.json", !fs.existsSync(path.join(root, "plugin.json")));
check("no root mcp.json", !fs.existsSync(path.join(root, "mcp.json")));
check("no icon in .claude-plugin/plugin.json", !Object.hasOwn(plugin, "icon"));
// Since 1.2.6 the CI workflow lives on tools (ci/validate.yml); main ships no workflow, like the plugins that passed.
check("no workflow on main", !shipped.some((file) => file.startsWith(".github/")));
check("no package manager file", !shipped.some((file) => /(^|\/)(package\.json|package-lock\.json|pnpm-workspace\.yaml|\.npmrc|bunfig\.toml|uv\.toml)$/.test(file)));

// Since 1.2.6 the six slash commands are skills with the same names (skills/<name>/SKILL.md), so each still runs
// as /eu-ai-governance:<name>. Anthropic's directory checks plugins with commands more strictly than plugins
// with skills only.
const workflowSkills = ["ai-act-status", "assess-ai-vendor", "classify-ai-risk", "generate-evidence-pack", "review-ai-policy", "run-dpia"];
const referenceSkills = ["ai-act-classification", "ai-act-compliance", "ai-vendor-assessment", "dpia-ai", "governance-documentation", "risk-management"];
const skills = filesUnder("skills").filter((file) => file.endsWith("/SKILL.md"));
check("no commands folder", !fs.existsSync(path.join(root, "commands")));
check("twelve skills", skills.length === 12, String(skills.length));
check("skill names", skills.map((file) => path.basename(path.dirname(file))).sort().join(",") ===
  [...workflowSkills, ...referenceSkills].sort().join(","));

for (const name of workflowSkills) {
  const file = `skills/${name}/SKILL.md`;
  const text = fs.existsSync(path.join(root, file)) ? read(file) : "";
  // Since 1.2.7 the argument hints are plain words: the directory refused 1.2.6 on hints with <...> groups and
  // [...] [...] pairs, which read like Markdown link syntax.
  check(`${file} frontmatter`, new RegExp(`^---\\nname: ${name}\\ndescription: .+\\nargument-hint: "[^"<>\\[\\]]+"\\n---\\n\\n# /eu-ai-governance:${name}\\n`).test(text));
}

for (const name of referenceSkills) {
  const file = `skills/${name}/SKILL.md`;
  const text = fs.existsSync(path.join(root, file)) ? read(file) : "";
  check(`${file} frontmatter`, new RegExp(`^---\\nname: ${name}\\ndescription: .+\\n---\\n`).test(text));
  check(`${file} source protocol`, text.includes("LEGAL-SOURCE-PROTOCOL.md"));
}

const textFiles = filesUnder(".").filter((file) => /\.(md|html|json)$/.test(file) && !isGit(file));
const corpus = textFiles.map((file) => `${file}\n${read(file)}`).join("\n");

const forbidden = [
  ["proposal backstop", /backstop 2 December 2027|Commission decision.{0,80}(six|6) months/is],
  ["stale Annex III date", /Annex III.{0,100}(2 August 2026|Aug(?:ust)? 2, 2026)/is],
  ["stale Annex I date", /Annex I.{0,100}(2 August 2027|Aug(?:ust)? 2, 2027)/is],
  ["DPO approval mandate", /must be reviewed and approved by (?:your )?(?:Data Protection Officer|DPO)/i],
  ["Article 18 miscite", /Article 18\s*[-–—:]\s*Conformity assessment/i],
  ["Article 19 miscite", /Article 19\s*[-–—:]\s*EU declaration of conformity/i],
  ["categorical PHG exclusion", /No claim under PHG arises/i],
  ["universal DACH works council", /works council.{0,30}mandatory in DACH/i],
  ["guaranteed currency", /stays current the day/i],
  ["wrong value-chain citation", /Article 21\(4\)/i],
  ["obligations tool used for unsupported roles", /euaiact_get_obligations.{0,80}(?:each relevant actor|by actor)/is],
  ["unnamespaced command", /(?:^|[\s>])\/(?!eu-ai-governance:)(?:classify-ai-risk|ai-act-status|assess-ai-vendor|run-dpia|review-ai-policy|generate-evidence-pack)\b/m]
];

for (const [name, pattern] of forbidden) check(`no ${name}`, !pattern.test(corpus));

const requiredAnchors = [
  "5(1)(ba)", "5(1)(bb)", "without right", "Article 6(1a)", "Article 6(3)",
  "profiling", "Article 49(2)", "one-to-one biometric verification", "does not create a generic housing category",
  "life and health insurance", "Article 27(4)", "Article 18", "Article 19", "Article 43", "Article 47",
  "Article 4a", "This paragraph does not create any obligation", "2 December 2027", "2 August 2028"
];
for (const anchor of requiredAnchors) check(`legal anchor ${anchor}`, corpus.includes(anchor));

// The directory's text rule (16 December 2026): outside the README, LICENSE and the config files no file holds a
// Markdown link, a web address, the words url, link or download, an option such as --lang, or a ${...} variable.
// Files refer to each other in plain words that name the file and its folder.
const configFile = /^(README\.md|LICENSE|\.claude-plugin\/(plugin|marketplace)\.json|\.mcp\.json)$/;
const textRule = [
  ["Markdown link", /\]\(/], ["web address", /:\/\/|www\./i], ["word url", /\burls?\b/i],
  ["word link", /\blink/i], ["word download", /download/i], ["option syntax", /(^|[\s`"(\[])--[a-z]/im], ["variable", /\$\{/]
];
for (const file of shipped.filter((item) => /\.(md|txt|json|ya?ml)$/.test(item) && !configFile.test(item))) {
  const text = read(file);
  for (const [name, pattern] of textRule) check(`text rule ${file} ${name}`, !pattern.test(text));
}

for (const file of textFiles.filter((item) => item.endsWith(".md"))) {
  const text = read(file);
  const links = [...text.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)].map((match) => match[1]);
  for (const target of links) {
    const onTools = target.match(/^https:\/\/github\.com\/lexbeam-software\/eu-ai-governance-plugin\/(?:blob|tree)\/tools(?:\/([^#?]*))?/);
    if (onTools) {
      check(`${file} link ${target}`, fs.existsSync(path.join(toolsRoot, decodeURIComponent(onTools[1] ?? ""))));
      continue;
    }
    if (/^(https?:|mailto:|#)/.test(target)) continue;
    const clean = decodeURIComponent(target.split("#")[0]);
    check(`${file} link ${target}`, fs.existsSync(path.resolve(root, path.dirname(file), clean)));
  }
}

console.log(`PASS ${passes.length}`);
for (const name of passes) console.log(`  ✓ ${name}`);
if (failures.length) {
  console.error(`FAIL ${failures.length}`);
  for (const failure of failures) console.error(`  ✗ ${failure}`);
  process.exit(1);
}
console.log("VALIDATION OK");
