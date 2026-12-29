---
name: revor-account-setup
description: Check Revor plan, credits, permissions and available seats. Explain costs, connect or troubleshoot LinkedIn, WhatsApp and email accounts, and resolve missing senders or authorization problems.
description_zh: 查看 Revor 套餐、积分、权限及剩余席位，解释费用，处理邮箱、LinkedIn、WhatsApp 接入和授权问题。
description_en: Check Revor plan, credits, permissions and available seats. Explain costs, connect or troubleshoot LinkedIn, WhatsApp and email accounts, and resolve missing senders or authorization problems.
version: 1.2.0
author: Revor AI
---

# Account access and sender setup

Separate three steps. Authorizing a client gives it access to Revor. Connecting an email, LinkedIn or WhatsApp account adds a sender. Assigning that sender to an agent selects the identity it uses. A direct invitation needs no agent.

## Explain the user's actual access

Use revor_whoami once and reuse the result. Inspect entitlements.tier, prospect_lists and permissions. When present, credits.available_credits is the spendable amount. Never add personal and enterprise balances. Use revor_get_credits if a requested balance is missing or needs refreshing, and revor_list_credit_transactions for specific charge questions. An older or restricted response may omit fields. Report unknown values honestly.

For a new connection check seats.email or seats.social under entitlements. Compare total, used and available. A fully occupied pool can have working senders. A paused account can occupy a seat. If the pool is full, first check whether an existing account meets the need. Enterprise allocations can change, so confirm current availability in Connect.

LinkedIn and WhatsApp each occupy one seat from a shared social pool. Free and Starter include zero, Scale one and Pro two. Extra and team seats can change this. Email has separate seats, including one on Free. Standard charges at connection and again each month are 500 credits per social account or 100 per mailbox. Prefer current server terms and the returned connection_credits and monthly_credits. These rates do not establish the cost of individual messages. Respect budgets and requests for information only.

## Resolve a missing sender

For sender availability call revor_list_connect_accounts once for the requested channel, using can_send=true for sending. Reuse an existing result. Check lifecycle_status and native_capabilities before recommending the next action. Follow guidance when present and use returned links in the user's language.

- No connection or no matching sender on an older server. Explain what was observed and link to [Connect](https://revor.ai/console/connect). A filtered empty list alone cannot establish the cause.
- Expired authorization. Reconnect the intended account privately through Connect. Never ask for passwords or codes.
- Confirmed seat shortage. Explain current use and [plan options](https://revor.ai/pricing), including available team allocations. Never purchase or promise a free trial.
- Unknown or mixed status. Direct the user to review existing accounts. Avoid speculative diagnoses.

Give one actionable next step. Stop while waiting for the user. Do not poll, change filters or create an agent. Recheck after a confirmed change. For an OAuth client that lost Revor access itself, reconnect the client before checking channel access.

Use current Revor MCP schemas and the authorized account. Reuse an idempotency key only for an exact retry. Never ask for secrets in chat.
