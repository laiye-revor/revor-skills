---
name: revor-company-discovery
description: Find target companies or people by market, role and fit. Choose a quick sample, a qualified saved prospect list or an exhibitor directory. Use for imports, reviewing or expanding existing lists and preparing rows for research or outreach.
description_zh: 按市场、岗位和匹配条件寻找企业或人员，区分快速探索、正式名单与展商搜索，处理名单导入、查看和追加。
description_en: Find target companies or people by market, role and fit. Choose a quick sample, a qualified saved prospect list or an exhibitor directory. Use for imports, reviewing or expanding existing lists and preparing rows for research or outreach.
version: 1.4.0
author: Revor AI
---

# Build the right prospect list

Start from what the user already has. A prospect list is a saved table, called a webset in tool fields. Each row represents a company or person. A company row may later hold multiple contacts. A search creates rows, research enriches them and outreach selects recipients. A request to find companies alone authorizes no messages.

## Reuse or import

For “my existing leads”, locate the table with revor_list_prospect_lists and inspect revor_get_prospect_list. Read the selected rows first. A completed imported list can go directly to contact research or outreach without a fresh search or a qualification score.

For supplied records use revor_import_prospects. For a file initialize with revor_initialize_prospect_import, upload the actual bytes privately if the host supports it, then use revor_complete_prospect_import and revor_get_prospect_import. Never claim an import from a filename or share a signed upload URL. For missing company domains check revor_get_company_completion and its estimate before authorized revor_complete_company_profiles. Track existing work without increasing a budget.

## Choose a search

Use revor_quick_search_companies or revor_quick_search_people for up to 25 exploratory candidates. When actual import records or HS codes define the evidence, use customs data. Clarify ambiguous buyer searches before spending credits if the distinction matters. Explain that results can lack verified fit or contact details. Even a search with no results can consume credits. For an explicit budget, establish that the request fits before executing.

Choose revor_create_prospect_list when the user needs scored results, more candidates, a persistent list or downstream batch research. Translate the goal into the target kind, geography and observable criteria. Use revor_whoami for standard list limits when available. Specify ces2027 or nrf2027 only for the corresponding exhibitor directory, which has its own limits. For additional results on a completed search use revor_expand_prospect_list with the additional count. Reuse an idempotency key only for an exact retry.

## Verify the result

Check preparation_job.id with revor_get_job, then webset.id with revor_get_prospect_list. Preparation can finish before discovery. Read revor_get_prospect_search_plan for criteria or strategy. Read revor_list_prospects with unchanged filters and next_cursor while more requested results remain. Separate provisional rows, full matches and partial matches. Return the table link, progress, evidence and gaps. Continue only to requested next steps.

## Standalone clients


Only for hosts using the bundled client without MCP, read `references/standalone.md` and resolve paths relative to this skill root. Never ask for secrets in chat. Do not use a standalone client to bypass an authorization failure.
