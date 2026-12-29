---
name: revor-account-setup
description: Explain what a Revor account can do, what a channel costs and why a sender is missing. Use for plans, credit history, seats, permissions and connecting or reconnecting LinkedIn, WhatsApp (App, official Meta Business API or coexistence) or email. Check existing senders before recommending a purchase.
description_zh: 解释套餐、积分、席位和权限，处理 LinkedIn、WhatsApp（App、Meta 官方 API 或共存）或邮箱接入与重连。先确认已有账号是否可用，再判断是否需要新增席位。
description_en: Explain what a Revor account can do, what a channel costs and why a sender is missing. Use for plans, credit history, seats, permissions and connecting or reconnecting LinkedIn, WhatsApp (App, official Meta Business API or coexistence) or email. Check existing senders before recommending a purchase.
version: 1.5.1
author: Revor AI
---

# Help someone use their Revor account

Start with the user's question. A general question about pricing needs no account lookup. For “Can I do this on my plan?”, read revor_whoami once and reuse the answer. For “Why can’t I send?”, check the intended channel too. Never request a password, token or verification code in chat.

## Identify the step that needs attention

Authorizing ChatGPT lets it use Revor within the permissions granted by the user. Each mailbox or social account needs its own connection in Revor. An agent can then be assigned an existing sender. Someone sending a single invitation can skip agent setup.

When Revor itself is disconnected, use the client's OAuth flow. If a particular tool lacks permission, explain which operation is unavailable. Repeating LinkedIn sign-in cannot fix a missing Revor permission.

## Explain the cost in the user's situation

Read the effective tier and permissions under entitlements. For a new connection, compare the relevant seats.email or seats.social total, used and available values. Paused accounts can occupy seats. A full pool can still contain a usable sender. Check the intended account before suggesting more capacity. Team allocations are snapshots and can change.

LinkedIn and WhatsApp each take one seat from the same social pool. Free and Starter include zero, Scale one and Pro two. Extra or enterprise seats can change the total. Email has a separate pool with one seat included on Free. An included seat still has a connection charge. Standard charges are 500 credits per social account or 100 per mailbox at connection and the same amount each month. Use current connection_credits and monthly_credits when provided. Quote action costs separately only when known.

Use entitlements.credits.available_credits for spendable credits. Personal and enterprise balances cannot be added together. For a missing or stale balance use revor_get_credits when allowed. Missing entitlement fields leave the answer unknown. Never infer a tier from a balance.

For questions about free credits, distinguish the standard new-user grant of 300 credits per month for 12 months from the one-time 100-credit ChatGPT connection reward. After connecting, check the ChatGPT row under Earn Free Credits → Connect MCP (做任务，赚积分 → 关联 MCP). Claim only when the button is available. If already awarded, do not add it again. Never require a prospect search or assume the reward is ready from connection status alone.

For a charge, request include_detail=true with revor_list_credit_transactions. Sum signed credits once per ledger reference. Company and people searches share a transaction type. Use detail[].operation when available and leave the search kind unresolved if absent. Never add task totals across ledger rows.

## Choose the WhatsApp connection

Start with the number the user wants to keep and how their team handles inquiries. Offer the matching route visible in their workspace.

- WhatsApp App connects an existing personal or Business App account.
- The official Meta WhatsApp Business API supports centralized messaging and AI reception. Choose WhatsApp Business API（官方） in Connect for Meta authorization.
- WhatsApp Business App coexistence is a Meta option for eligible businesses that want the same number on their phone and in Revor. Select Business App coexistence under the official API entry. History and contact sharing require separate permission on the phone.

A WhatsApp link can open the App or an existing account. For API setup or coexistence, direct the user to the business entry in [Connect](https://revor.ai/console/connect) or [关联账号](https://revor.ai/zh/console/connect). If the workspace offers YCloud credentials, use that route only for an existing YCloud setup. Never request credentials in chat. Check available seats and the actual account capabilities before promising messaging or automation.

## Give the next step once

Reuse the latest revor_list_connect_accounts result or check once with the requested channel. Use can_send=true for a sender. For reading, check the relevant native_capabilities instead. Inspect lifecycle_status and follow guidance.

- For setup or reconnection, share one direct link from guidance.links or the matching result's links. Use connect_zh for Chinese and connect otherwise. Keep the channel parameter. Ask the user to sign in to the same Revor workspace, confirm the account and finish privately. Opening the page does not authorize or pay for a connection.
- If a new seat is needed and none is available, explain the shared usage and any applicable team allocation. Offer [plan options](https://revor.ai/pricing) when appropriate. Do not promise a free trial or initiate a purchase.
- If the cause is uncertain, give the observed status and the returned link. For general management use [Connect](https://revor.ai/console/connect). For a reported sync in progress, allow time for it to finish.

Stop when the user needs to act. Do not poll, change filters or create an agent to resolve missing access. Recheck only after a confirmed change.
