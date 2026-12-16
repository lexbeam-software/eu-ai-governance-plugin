# Contributor checks for the EU AI Governance plugin

This branch holds the checks for [the plugin on `main`](https://github.com/lexbeam-software/eu-ai-governance-plugin).
They live here because Anthropic's plugin directory accepts scripts in a plugin's folder only from Verified
organisations. The plugin itself ships no scripts and runs none on your machine. Since 1.2.4 it also ships no
images or fonts: the directory refuses every update of a plugin that carries one (seen 15 December 2026), and the
listing icon is managed in the directory's portal.

Since 1.2.5 this branch also holds the documents for maintainers and contributors: `CHANGELOG.md`,
`CONTRIBUTING.md` and `DISTRIBUTION-CHECKLIST.md`. The directory screens the text of every file in a plugin on
every release, and these three are not for Claude, so they moved here from `main`. `validate.mjs` reads the
changelog from here for the version check: add the entry for a new version on this branch before raising the
version on `main`.

## Run the checks

From a checkout of `main`, with this branch checked out next to it:

```bash
git worktree add ../eu-ai-governance-tools origin/tools
node ../eu-ai-governance-tools/scripts/validate.mjs
sh ../eu-ai-governance-tools/scripts/claude-validate.sh
```

`validate.mjs` needs Node 20 or later and no packages. It checks component structure, versions, links, license
presence, the MCP configuration, exact legal anchors, known stale-law phrases and that `main` holds only the file
types the directory accepts: no image or font file, no root `plugin.json` or `mcp.json`, and no `icon` field in
`.claude-plugin/plugin.json`. `claude-validate.sh` runs `claude plugin validate . --strict`.

Since 1.2.6 the six slash commands are skills with the same names (`skills/<name>/SKILL.md`), next to the six
reference skills, and `main` ships no workflow: the directory refused 1.2.5 under "Text changed in a plugin with
commands", and the plugins that passed carry skills only and no workflow. `validate.mjs` therefore also checks the
twelve skills, that `main` has no `commands/` or `.github/` folder, that the README has no images, and the text rule:
outside the README, `LICENSE` and the config files no Markdown link, web address, the words url, link or download,
option syntax such as `--lang` or `${...}` variable. **Run `validate.mjs` and `claude-validate.sh` locally before
every pull request to `main`**; no CI runs there. The former workflow is kept unchanged as `ci/validate.yml`; it is
not active on this branch.

## Build the OpenAI package

`main` is the Claude plugin. The OpenAI Plugins Directory takes an uploaded ZIP in its own format, so its
manifest (`openai/plugin.json`, with the listing, the review test cases and the publication settings), its MCP
configuration (`openai/mcp.json`) and its listing images (`openai/assets/logo.png` and `openai/assets/icon.png`,
512 x 512 PNG, the bytes `main` carried up to 1.2.3) live here, not on `main`:

```bash
sh ../eu-ai-governance-tools/scripts/build-openai-zip.sh . dist
```

The script copies `skills/`, `references/`, `LICENSE` and `LEGAL-DISCLAIMER.md` from `main` and `assets/` from
`openai/assets/`, takes the version from `main`'s `.claude-plugin/plugin.json`, checks the result with
`check-openai.mjs` against OpenAI's limits and writes `dist/lexbeam-eu-ai-governance-openai-VERSION.zip`. With
`OPENAI_DRAFT=1` it builds a `-draft` ZIP before the demo recording URL exists.
