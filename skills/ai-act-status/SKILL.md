---
name: ai-act-status
description: Assess EU AI Act readiness by actor, control domain, evidence, and operative deadline.
argument-hint: "optional inventory or evidence sources; optional language en or de"
---

# /eu-ai-governance:ai-act-status

Assess organisational readiness using the `ai-act-compliance` skill. Read and follow the legal source protocol (`LEGAL-SOURCE-PROTOCOL.md` in the `references` folder at the plugin root, two levels above this skill's folder). See the connected sources in `CONNECTORS.md` at the plugin root.

## Workflow

1. Confirm entities, jurisdictions, sector, assessment date, evidence sources, and whether the review covers providers, deployers, importers, distributors, product manufacturers, or GPAI providers.
2. Obtain or build an inventory. Do not infer completeness from a sample.
3. Use `euaiact_check_deadlines`, `euaiact_get_obligations`, and the versioned summary and the official EUR-Lex source named by `euaiact_get_article` when available. Read the complete official provision for exact wording.
4. Assess inventory and roles, Article 5 controls, Article 4 literacy, classification and change control, high-risk provider and deployer controls, GPAI governance, Article 50 transparency, incidents, and evidence assurance.
5. Mark every item `effective`, `partly effective`, `absent`, `not established`, or `not applicable with reason`. Attach evidence, owner, and due date.

## Output

Provide:

- executive status, scope, and as-of date
- inventory and role-map coverage
- deadline table with operative dates, not proposal-era triggers
- control-domain heatmap with evidence references
- top five gaps by urgency and consequence
- 30/60/90-day remediation plan
- unresolved national and sector questions
- source note

If reporting a score, explain weighting, denominator, missing-evidence treatment, and exclusions. Never convert unknowns into compliant results.

When the arguments ask for German (language de), produce idiomatic German and retain exact legal citations.
