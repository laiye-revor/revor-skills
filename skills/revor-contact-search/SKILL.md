---
name: revor-contact-search
description: Find decision-makers, work emails, business phones or LinkedIn profiles at known companies. Enrich selected prospect rows and assess who can be reached on the intended channel. Use for contact selection and verification before any outreach.
description_zh: 在已知企业或指定名单行寻找决策人和业务联系方式，核实身份、职位与渠道可达性，为后续触达选择合适联系人。
description_en: Find decision-makers, work emails, business phones or LinkedIn profiles at known companies. Enrich selected prospect rows and assess who can be reached on the intended channel. Use for contact selection and verification before any outreach.
version: 1.4.0
author: Revor AI
---

# Choose a person and a usable contact method

Start with the intended conversation. For a component supplier, a sourcing manager may be more relevant than the most senior executive. Identify the company, function and intended channel. Separate evidence that a person owns a decision from evidence that they can be reached.

## Start with the available data

For a saved table, inspect revor_list_prospects and revor_get_prospect_contacts. Use the row's id as item_id and verify the contact field_key. A table identifier or research run identifier cannot identify a row. A failed field lookup leaves contact availability unknown. Reuse good data before buying more.

For missing contacts, run revor_research_key_contacts with relevant roles, or revor_research_website_contacts for public company channels. Preserve selected rows. If none are eligible, check table status and row IDs without expanding scope. Track revor_get_table_research with results enabled. Contacts can appear before email research finishes.

For known companies outside a table, verify domains and call revor_find_contacts with domain or domains (up to ten). Positions apply across the batch and the limit applies per domain. For a pending batch follow revor_get_job and report failures separately from empty results. For an exploratory role across employers, use revor_quick_search_people or a saved person search.

## Verify before handing off

For a named person use revor_quick_search_people when a candidate profile is needed. If positions is empty, check a dated business source before stating a current role. Label shared sales inboxes separately from personal addresses.

For network-specific work choose an authorized LinkedIn account once with revor_list_connect_accounts, then use revor_search_linkedin_people and revor_get_linkedin_relationship with the returned identifier. If access needs attention, share the setup guidance and wait. A public profile alone cannot prove message eligibility.

Report the best matches with current employer, function, evidence and available channel. Separate verified work addresses, unverified details and missing fields. Never guess a contact or send a message during research. If asked to update a row, read the current collection first. revor_update_prospect_contacts replaces the entire field, so preserve untouched entries and verify the saved result.

## Standalone clients


Only for hosts using the bundled client without MCP, read `references/standalone.md` and resolve paths relative to this skill root. Never ask for secrets in chat. Do not use a standalone client to bypass an authorization failure.
