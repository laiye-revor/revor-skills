---
name: revor-get-started
description: Help a new Revor user get started after installation, check what is available and choose a first B2B prospecting task. Use for an introduction or setup walkthrough. Continue a specific request directly when the user already has a goal.
description_zh: 安装后引导用户了解当前可用能力，结合产品和目标市场选择第一个获客任务。用户已有具体需求时直接接续，渠道绑定和计费问题交给账号接入技能。
description_en: Help a new Revor user get started after installation, check what is available and choose a first B2B prospecting task. Use for an introduction or setup walkthrough. Continue a specific request directly when the user already has a goal.
version: 1.5.0
author: Revor AI
---

# Get started with Revor AI

Use the user's language. If setup interrupted a task, resume it with the details already provided. For a new conversation, give one short account summary and one useful next step.

## Establish what is available

For installation setup, use revor_whoami once or reuse a recent result. If authorization failed, explain how to reconnect Revor in this client and stop. Otherwise show the effective plan and actual available balance when visible. Eligible new Free users normally receive 300 credits per month for the first 12 months. Never substitute that grant for a missing balance or add it to the displayed balance. Keep internal IDs and permission lists out of the welcome.

Finding prospects and researching companies work without a connected sender. Only check a channel when the user asks about it or needs it for their task. For “what accounts are connected?”, use revor_list_connect_accounts once and summarize the relevant channels. For access problems use revor-account-setup. Never assume an empty sender list means a free plan.

## Choose a first result

If the user has given no goal, ask what they sell and where they want customers. Accept a public website instead of a product description. Offer a concrete example in their language, such as “We sell industrial valves. Find five German distributors and explain why each might fit.” Do not ask for details already present.

Choose the shortest path to the outcome. Use revor-company-discovery for a small sample, revor-customs-data for recorded imports, or revor-contact-search for decision-makers at a known company. For existing leads, work from their list. For a user interested in outreach, offer a draft in chat before any external action.

Setup alone authorizes no paid searches, imports, account changes or sends. When proposing a first search, show its scope and current cost from the tool description, including the zero-result case. Wait for the user to request it. After a requested search, show evidence for the strongest candidates and suggest one next step based on the result.

## Show where to claim the connection reward

Once ChatGPT is connected, briefly point out the reward in the user's language. In Chinese, use [Revor 控制台](https://revor.ai/zh/console) → 做任务，赚积分 → 关联 MCP → ChatGPT. In English, use [Revor](https://revor.ai/console) → Earn Free Credits → Connect MCP → ChatGPT. If the ChatGPT row shows “领取 100 积分” or “Claim 100 credits”, the user can click it to claim the one-time reward.

The console shows whether the reward is available or already claimed. Never promise eligibility, add unclaimed credits to the balance, or ask the user to run a prospect search to unlock the reward. Skip the reminder if already awarded.
