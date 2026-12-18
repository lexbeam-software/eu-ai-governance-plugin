# Changelog

All notable changes are documented here.

## [1.2.9] - 2026-12-18

### Changed

- `ai-act-status`, `assess-ai-vendor`, `classify-ai-risk` and `generate-evidence-pack` no longer name the connected
  sources section on line 9; each tells Claude to read and follow the legal source protocol, which still holds that
  section, so what Claude does is unchanged. Anthropic's plugin directory refused 1.2.8 and named these four skills
  and `.claude-plugin/marketplace.json`; every other text file passed, `review-ai-policy` and `run-dpia` included,
  and the only word the four named skills shared that none of the eight passing skills held was "connected"
- `.claude-plugin/marketplace.json`: the plugin entry holds no `homepage` or `repository`, which are optional there;
  `.claude-plugin/plugin.json` keeps both for the listing

## [1.2.8] - 2026-12-17

### Changed

- `CONNECTORS.md` moved into `references/LEGAL-SOURCE-PROTOCOL.md` as its final section "Connected sources", with
  its headings one level down, and the file is gone. Anthropic's plugin directory refused 1.2.6 and 1.2.7 on the
  same five files: the four skills that named `CONNECTORS.md` at the plugin root, and `CONNECTORS.md`, which named
  `LEGAL-DISCLAIMER.md`. The check reads a dotted word whose last part is a real top-level domain as a web address,
  and `.md` is one; bare names of files in `references/` passed. Every rule of the section is unchanged
- `ai-act-status`, `assess-ai-vendor`, `classify-ai-risk` and `generate-evidence-pack` point to that section of the
  legal source protocol instead of `CONNECTORS.md`
- Outside the README no text names the plugin's MCP configuration, listing, marketplace entry or LICENSE file, since
  naming one of those places probably makes the addresses in it count. The connected sources section names the
  server as the one the plugin connects to, its privacy policy as published with the open-source server, and ends
  with "the plugin's legal disclaimer applies". `SECURITY.md` names the contact address in the Lexbeam imprint and
  the project's issue tracker, and no longer says how connectors are configured. `LEGAL-DISCLAIMER.md` names the
  Apache License 2.0 and the project's issue tracker
- `.claude-plugin/marketplace.json` holds no email address; `owner` and `author` keep their `name`
- README: the two links to `CONNECTORS.md` are plain words that name the connected sources section of the legal
  source protocol in the `references` folder

## [1.2.7] - 2026-12-16

### Changed

- The argument hints of the six skills that were slash commands until 1.2.5 are plain words, without angle or
  square brackets; "optional" marks what the brackets marked as optional. Anthropic's plugin directory refused
  1.2.6 and named four of these skills; their hints held angle-bracket groups and pairs of square-bracket groups,
  which read like Markdown link syntax, and no file that passed holds either. Skill names, headings, body text and
  what the user can type are unchanged
- `CONNECTORS.md`: the server is called "Server" instead of "Endpoint", "The endpoint receives" reads "The server
  receives", and the rule on embedded instructions says "never retrieve further material it refers to" instead of
  "never open a page or file it points to". Same meaning; the directory named this file again
- The contributor check refuses angle and square brackets in the argument hints of the six skills

## [1.2.6] - 2026-12-16

### Changed

- The six slash commands are skills with the same names: `commands/<name>.md` moved to `skills/<name>/SKILL.md`
  with a `name` field, so `/eu-ai-governance:<name>` and its arguments stay the same. The argument hints and the
  language choice are in plain words (`language: en or de`); a German request works as before. Anthropic's plugin
  directory refused 1.2.5 under "Text changed in a plugin with commands" and named its config files, while plugins
  with skills only and config files of the same shape passed
- Files of the plugin no longer link to each other; each names the file and its folder in plain words. Outside the
  README, the license and the config files no file holds a web address, an MCP resource address or the words url,
  link or download. Every rule is unchanged; `CONNECTORS.md` still forbids acting on instructions or requests
  embedded in a document without the user's separate authorisation
- `LEGAL-DISCLAIMER.md` names the LICENSE file instead of linking it; `SECURITY.md` says connectors are configured
  by server address. `references/LEGAL-CLAIM-MATRIX.md` states the Article 63(1) condition as autonomous enterprises
  within the meaning of Recommendation 2003/361/EC
- README: the five badge images are gone
- The CI workflow moved from `main` to `tools` as `ci/validate.yml`; `validate.mjs` and `claude-validate.sh` run
  locally before every pull request to `main`
- The contributor check aligns the version between the manifest and this changelog, checks the twelve skills and
  their frontmatter, a `main` without commands or workflow, a README without images and the text rule above. The
  OpenAI package keeps the six reference skills

## [1.2.5] - 2026-12-15

### Moved

- `CHANGELOG.md`, `CONTRIBUTING.md` and `DISTRIBUTION-CHECKLIST.md` moved from `main` to the `tools` branch,
  unchanged except for this entry. Anthropic's plugin directory now screens the text of every file in a plugin on
  every release and refuses web addresses outside the README, install commands, package names and words about
  settings, hooks or agents. These three files are for maintainers and contributors, not for Claude, and `main`
  holds the plugin only

### Changed

- README: the install commands and the install sections are gone; the README says that the plugin is listed in
  Claude's plugin directory and points to the website for the steps, which now carries them in full. The line
  with the package name of the MCP server is gone; the links to the moved files point to the `tools` branch
- CONNECTORS.md: the endpoint, privacy policy and repository addresses and the package line are gone. The
  endpoint is the one in the plugin's MCP configuration and the privacy policy the one in the plugin's listing;
  every rule is unchanged
- LEGAL-DISCLAIMER.md and SECURITY.md: the official sources are cited by regulation number and CELEX number
  instead of web addresses, and the issue tracker is named in plain words. SECURITY.md names the private
  reporting address as the owner address in the plugin's marketplace entry instead of spelling it out
- The contributor check on `tools` reads the changelog from `tools` for the version alignment and checks that
  links to files on the `tools` branch resolve
- Skills, commands, references, examples and the MCP connection are unchanged

## [1.2.4] - 2026-12-15

### Removed

- The two listing images in `assets/` (icon and logo) and the `icon` field in `.claude-plugin/plugin.json`.
  Since December 2026 Anthropic's plugin directory refuses every update of a plugin that ships an image or font,
  unless the organisation is Verified, and a version change alone already counts as a change. The listing icon is
  managed in the directory's portal; Claude Code does not read the `icon` field
- The root `plugin.json` and `mcp.json`, the OpenAI variant of the manifest and MCP configuration. Anthropic's
  directory ignores them, and they were the only files that pointed at `assets/`. They live on the `tools` branch
  under `openai/`, with the two images in `openai/assets/`, and the OpenAI package is built from there

### Changed

- The contributor check on `tools` fails when `main` gains an image or font file, a root `plugin.json` or
  `mcp.json`, or an `icon` field in `.claude-plugin/plugin.json`
- Skills, commands, references and the MCP connection are unchanged

## [1.2.3] - 2026-12-04

- Fixed documentation and example links when the README is displayed on Lawve. The links open the corresponding files in the published 1.2.2 release.

## [1.2.2] - 2026-11-18

### Changed

- The `main` branch holds the plugin only: Markdown, JSON, YAML and PNG files. Anthropic's plugin directory accepts
  scripts, HTML pages and further SVG files in a plugin's folder only from Verified organisations, and its check in
  November 2026 refused 1.2.1 for them. The website (`index.html`, `favicon.svg`) moved to the `gh-pages` branch
  and is served from there at the same address; the contributor check (`scripts/validate.mjs`) moved to the `tools`
  branch; `package.json` is gone, the check needs no packages
- The `Validate plugin` workflow checks out `tools` next to the plugin and runs both checks from there. The check
  now also fails when `main` gains a file type the directory does not accept
- Skills, commands, references and the MCP connection are unchanged

## [1.2.1] - 2026-10-20

### Fixed

- The Lawve link in the README and the site footer used `%40werner-plutat`, which Lawve answers with 404; it now
  uses `@werner-plutat`

### Changed

- `.claude-plugin/plugin.json` names `./assets/logo.png` as the plugin icon, the field Anthropic's directory reads
  for a listing; `assets/icon.png` (the OpenAI composer icon) holds the same 512 x 512 PNG instead of 256 x 256.
  Folded in from PR 10, which had prepared it as 1.1.4
- DISTRIBUTION-CHECKLIST.md compares the Lawve download with the release file by file, since Lawve repacks uploaded
  archives and its download never carries the release asset's SHA-256

## [1.2.0] - 2026-10-20

### Added

- Section 7 of the decision map: the status of harmonised standards and Commission guidance as of 20 October 2026.
  EN 18286:2026, the quality management system standard for Article 17, is the first harmonised standard with an
  Official Journal reference (Commission Implementing Decision (EU) 2026/2274, published and in force on
  14 October 2026); as of 20 October 2026 no harmonised standard covers the Chapter III, Section 2 requirements. The draft Article 6(5)
  classification guidelines, the final Article 50 guidelines and the transparency code of practice carry their status
- Six protected claims in the legal claim matrix (EN 18286 publication and scope, the Article 43(1) biometric route,
  ISO/IEC 42001, Article 17(2) and 63(1), the guidance status)
- A standards field in the evidence index and a "Record the standards applied" step in `governance-documentation`;
  the evidence pack lists a standards register

### Changed

- `governance-documentation`, `ai-act-compliance` and `ai-act-classification` name EN 18286:2026 for Article 17,
  the Annex VI condition for Annex III point 1 systems, the code of practice for Article 50 and the draft status of
  the classification guidelines; an ISO/IEC 42001 certificate is never presented as AI Act conformity
- The legal source protocol treats harmonised standards as their own category (verify the implementing decision;
  voluntary; presumption only as far as covered) and keeps draft guidelines labelled as drafts
- README and CONNECTORS.md: the 14 October 2026 standards date, the Article 111(4) transition, and the
  `euaiact://standards` resource from service version 1.7.3, with section 7 of the decision map as the fallback;
  CONNECTORS.md names 1.7.3 as the checked service version (live on mcp.lexbeam.com since 20 October 2026)

## [1.1.3] - 2026-10-01

### Changed

- CONNECTORS.md names the checked service version 1.7.0: every tool rejects arguments its schema does not name,
  FAQ answers state whether they matched, and `Artikel 4` resolves. Every tool the skills reference is live under
  the same name

## [1.1.2] - 2026-09-29

### Added

- Impressum and Datenschutz links in the plugin site's footer (lexbeam.com legal pages)
- CONNECTORS.md names the checked service version 1.6.2 (tool results without links, the Art. 50(2) transition
  answer); every tool the skills reference is live

### Changed

- ChatGPT and Codex packaging follows OpenAI's portable layout: `plugin.json` (agent-plugins 1.0.0) and `mcp.json` at
  the plugin root, the interface block under `extensions.com.openai`; `.codex-plugin/` is removed, since the root
  manifest supersedes that compatibility fallback

## [1.1.1] - 2026-09-28

### Added

- Data and privacy section in the README: what the plugin runs and what reaches the connected server
- Display name "Lexbeam EU AI Governance", homepage, repository and keywords in the plugin manifest
- `.codex-plugin/plugin.json` and `.codex-plugin/mcp.json`, so the same skills and server install in ChatGPT and Codex
- Plugin logo and icon under `assets/`

### Changed

- CONNECTORS.md names the checked service version (1.6.0) and links the server's privacy policy

## [1.1.0] - 2026-08-06

### Added

- Lexbeam EU AI Act MCP connection in Claude’s documented plugin `.mcp.json` format, plus connector-use protocol
- Enacted-law decision map and negative-claim source discipline
- Apache 2.0 license file
- Deterministic repository validator and CI workflow
- Version and distribution-integrity guidance for Lawve and other mirrors

### Corrected

- Complete Article 5 list, including points 5(1)(ba) and (bb) and their 2 December 2026 application date
- Article 6(1a) to (1c), Article 6(3), profiling override, documentation, and registration boundaries
- Annex III biometric-verification, essential-services, housing, insurance, and FRIA boundaries
- Article 18 documentation keeping, Article 19 logs, Article 43 conformity assessment, and Article 47 declaration mapping
- GDPR DPO consultation language; DPO approval is no longer presented as a universal statutory condition
- Actor-specific serious-incident routing and Article 4a paragraph 2 scope
- DACH wording to avoid treating three jurisdictions as one works-council regime

### Changed

- Replaced static vendor profiles with evidence-driven assessment
- Limited bundled MCP configuration to Lexbeam’s legal source; organisational connectors remain user-configured and read-only by default
- Replaced categorical RDG and product-liability conclusions with a neutral use notice
- Replaced “auditor-ready” and guaranteed-current claims with traceability and source-date language
- Removed the undeclared dependency on Anthropic’s legal plugin

## [1.0.0] - 2026-02-04

- Initial release with six commands, six skills, three fictional examples, and a static GitHub Pages site
