# Review the scope

Read the selected rows and their contact fields. A company can yield multiple recipients. Check public inboxes separately from named people. Use revor_get_smart_outreach with review (agent_id, item_ids and channels) when supported to verify scope, sender bindings, time zone and limits. Check saved agent purpose, revor_get_agent_sequence and account capabilities. Resolve a mismatch before launching.

This check cannot freeze final copy or recipients. For a strict approval requirement, keep drafts in chat and stop before launch. A paid agent preview illustrates behavior. Never start a real campaign to preview it. Discuss direct sending separately if exact content control matters.

## Launch and verify

Confirm recipients, channels, messaging, costs and timing. Use the latest ownership and version with revor_start_smart_outreach and explicit item_ids. Reuse start_request_id only for the same retry. Refresh after conflicts. A daily window does not guarantee a specific date or minute.

Read schedules even when started_item_ids is empty. Queued rows refer to preparation. Use revor_get_smart_outreach_statuses for progress and revor_get_smart_outreach_item for actual recipients. Read revor_get_smart_outreach_draft before editing an editable pending message.

## Stop and reconcile

For an authorized table stop use revor_stop_smart_outreach. Check stopped plans, canceled runs and sequence in-flight counts. Re-read revor_get_smart_outreach with include_archived=true. Compare current schedules by channel, dispatching targets, row send times and sent counts. A historical stop can coexist with a newer plan. A manual stop can leave no visible archive.

A retained binding, pending row or ready draft alone cannot establish future dispatch. Report what was sent, what remains scheduled and what is unresolved. Never promise recall. Pausing an agent can affect other tables and requires separate authorization.
