# Revor Skills

AI agent skills and reference docs for Revor project workflows.

## Overview

This repository contains reusable AI agent skills for working with Revor-related development, documentation, outreach, and project-specific workflows.

Each skill is defined by a `SKILL.md` file and may include additional reference documents, examples, or supporting files.

The repository currently includes:

- `revor-account-setup`: plan, credits, seat usage and channel access.
- `revor-agent-setup`: agent drafts, channel assignment, knowledge, previews and activation.
- `revor-outreach`: direct actions, campaigns, delivery and replies.
- `revor-company-research`: API-backed company research using public-web evidence, domain-based contact discovery, and customs trade data, with a sourced, decision-oriented response in chat.
- `revor-contact-search`: single-domain and batch contact discovery, table enrichment and profile verification.
- `revor-company-discovery`: quick company and people searches, saved tables, imports and expansion.

More Revor workflow skills can be added under `skills/` as the project evolves.

## Installation

Install from GitHub:

```bash
npx skills add laiye-revor/revor-skills
```

The Skills prefer the connected REVOR AI MCP when its tools are available. MCP authentication uses the client's secure OAuth or secret flow, so users should never paste an API key into chat. The bundled scripts remain available as a fallback for hosts without MCP support.

## Repository Structure

```txt
skills/
  revor-account-setup/
    SKILL.md
  revor-agent-setup/
    SKILL.md
  revor-company-research/
    SKILL.md
    scripts/
      revor-api.mjs
  revor-contact-search/
    SKILL.md
    scripts/
      revor-contacts.mjs
  revor-company-discovery/
    SKILL.md
    scripts/
      revor-websets.mjs
  revor-outreach/
    SKILL.md
    references/
      accounts.md
      dispatch/
        dispatch.md
        linkedin-post-like.md
```

## Skill Layout

A typical skill directory contains:

- `SKILL.md`: the main skill definition, trigger guidance, and execution rules.
- `references/`: supporting documentation used only when relevant to the task.
- Optional examples or supporting files for more complex workflows.

## Notes

Some skills may require Revor configuration, such as `REVOR_API_KEY`, before they can perform live API-backed actions. See the relevant skill's `SKILL.md` for exact requirements.

Company discovery now uses the clearer `/api/v2/prospect-lists` entry points. Existing clients using `/api/v2/websets` remain compatible; request parameters and response fields keep their existing names.

## ChatGPT Plugin package

Build the submission ZIP from these same six Skills:

```bash
node scripts/build-chatgpt-plugin.mjs
```

The output is `dist/chatgpt/revor-ai-1.1.0.zip`. The ChatGPT export includes the five linked
workflow guides, normalizes frontmatter metadata and excludes standalone
client setup, scripts and REST examples. See [submission instructions](plugins/chatgpt/README.md)
for review materials and validation limits. Builds use the current working tree;
review pending changes before submitting a release.
