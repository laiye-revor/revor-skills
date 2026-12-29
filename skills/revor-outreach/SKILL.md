---
name: revor-outreach
description: Draft or send approved individual messages, review and launch managed campaigns on selected rows, stop plans and verify delivery or retry failed sends. Use inbox and opportunities for customer replies.
description_zh: 起草或发送单条消息，审核、启动和停止名单智能触达，核对投递状态与失败重试。客户回复和商机由收件箱技能处理。
description_en: Draft or send approved individual messages, review and launch managed campaigns on selected rows, stop plans and verify delivery or retry failed sends. Use inbox and opportunities for customer replies.
version: 1.4.0
author: Revor AI
---

# Choose how to reach a prospect

Draft in chat for copy review. A single approved message uses a connected account directly. A managed campaign uses a prospect table for audience, an agent for strategy and a schedule for timing, even for one row. Follow the user's chosen route.

## Send one message

Confirm sender, recipient, channel and content. Reuse an existing account check or call revor_list_connect_accounts once with can_send=true. If unavailable, explain guidance and the Connect step. Use revor_send_outreach with a verified address, phone or personal profile as appropriate. For LinkedIn invitations and social actions use the LinkedIn workflow.

Follow revor_get_job with next_action and retry_after_ms. Check the actual outcome. For queued or scheduled jobs use revor_cancel_job on request. Never resend when delivery is uncertain.

## Manage a campaign

Read [Campaigns and delivery](references/campaigns.md) for preflight, approval, launch and stopping. A campaign stop affects the table, including pending follow-ups. For customer replies and saved assessments use inbox and opportunities.

For failed campaign attempts use revor_preview_outreach_retry. Check outcome, reason and next_action. For verify_delivery_first, missing history or a fetch error cannot establish failure. Stop and verify delivery. Only after user approval pass eligible run_target_ids to revor_retry_failed_outreach. Report requeued work as pending preparation and verify the eventual outcome.

## Standalone clients


Only for hosts using the bundled client without MCP, read `references/standalone.md` and resolve paths relative to this skill root. Never ask for secrets in chat. Do not use a standalone client to bypass an authorization failure.
