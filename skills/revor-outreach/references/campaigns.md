# Campaigns and delivery

An imported table is a valid starting point. Read the selected rows and existing contacts. A company can have multiple contacts. Check which recipients the selected channels will reach before launching. Never replace a missing recipient with an unrelated contact or broaden the row selection.

Use revor_get_agent to check purpose, active status, saved sending settings and bound accounts. If the sender or strategy needs configuration, resolve that step separately. Verify target accounts and expected costs before committing to a budget.

Read revor_get_smart_outreach for current ownership and version. Confirm the intended audience, messaging and channels. Pass explicit item_ids, agent, expected_owner_agent_id and expected_ownership_version. Reuse start_request_id only for an exact retry. After a conflict refresh the plan and reconcile the user's intent before proceeding.

Queued rows are in preparation. Inspect revor_get_smart_outreach_statuses for progress and revor_get_smart_outreach_item for individual recipients. Read revor_get_smart_outreach_draft before an authorized change to an editable pending message. Track delivered, failed, scheduled and unknown outcomes separately. Stopping an existing plan can affect pending follow-ups and requires approval.
