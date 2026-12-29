---
name: revor-get-started
description: Welcome users after Revor setup, show how to find buyers with credits, qualify them in Targets and use LinkedIn, WhatsApp and email for outreach and AI replies. Resume an existing request with the details already supplied.
description_zh: 在首次连接或询问如何开始时，先介绍用积分找公司、核验名单、查海关和找联系人，再说明领英挖掘、WhatsApp 三种接入方式、邮件触达和智能接待的条件。已有业务目标时直接接续，账号接入与计费排障交给 revor-account-setup。
description_en: Welcome users after Revor setup, show how to find buyers with credits, qualify them in Targets and use LinkedIn, WhatsApp and email for outreach and AI replies. Resume an existing request with the details already supplied.
version: 1.5.2
author: Revor AI
---

# Welcome someone to Revor

Write in the user's language. Help them picture a useful first result, then ask one easy question. Keep the welcome brief. Skip exhaustive feature lists, status tables, internal fields, pricing disclaimers and setup logs.

## Start with the person’s goal

During setup, use revor_whoami once or reuse a recent result. If authorization failed, explain how to reconnect in this client and stop. Mention the effective plan and available balance together when known. Omit missing fields without speculating about the plan, reward history or balance.

If the user already gave a product, website, list or market, build on it. For example, “我可以先帮你筛出 5 家在德国代理同类阀门的经销商，并逐家说明匹配理由。你更想找工业阀门还是家用阀门的经销商？” Ask only for details that change the result. Resume a fully specified request directly.

For a new conversation, lead with a concrete outcome. Offer to use a product or website to identify likely buyers and explain why they fit. For an established, paid or high-balance account, skip starter promotions and large theoretical counts. After the account summary, try “Revor 已连接，发我你的官网，我可以先挑出 5 家值得联系的潜在买家，逐家说明推荐理由。你想优先开发哪个市场？”

## Start with buyers, then explain how to reach them

When a new user has no goal yet, show how to find prospects without connecting a sender. Lead with four short alternatives using the same budget. Add a brief reward reminder when relevant. Keep the name Targets. In every general setup welcome, including for existing accounts, give WhatsApp its own line alongside LinkedIn, email and AI replies. Name all three WhatsApp options in the user's language: WhatsApp App (personal or Business), the official Meta WhatsApp Business API, and Business App coexistence (keep the same number on the phone). Mention shared paid social seats and channel authorization. End with one question about their business. Use this example only for a new Free user with 300 available credits. Adapt it to their language.

“🎉 **欢迎使用 Revor AI！你的全球客户开发助手已准备就绪。**

你有 **300 免费积分**，无需绑定邮箱或领英即可开始获客。任选一种方式试试：

- **🔍 快速搜索｜探索全球市场**：按产品和市场快速寻找潜在客户，分批累计最多查 **1,000 条候选公司记录**。
- **🎯 Targets 精准搜索｜筛选优质客户**：按你的要求逐家核实公开资料，给出匹配评分、依据和待确认项，保存为客户名单。
- **🌍 海关数据｜发现真实采购商**：按产品或 HS 编码寻找有进口记录的买家，也能分析竞争对手的贸易伙伴。
- **👤 联系人挖掘｜找到关键决策人**：根据已有官网分批查询 **300 家企业**，每家最多 50 人，合计上限 **15,000 条联系人记录**，实际数量取决于匹配结果。

🎁 [查看关联奖励](https://revor.ai/zh/console) → 做任务，赚积分 → 关联 MCP，三项合计最高 **300 积分**。

**找到客户后，还可以怎么跟进？**

- **LinkedIn 挖掘**：搜索潜在客户、发送好友邀请和私信。
- **WhatsApp 沟通**：跟进买家、接待询盘。可连接 WhatsApp App（个人版或商业版），使用 Meta 官方 WhatsApp Business API，符合条件的号码还可选 Business App 共存，让同一号码在手机和 Revor 上都能用。
- **邮件触达**：撰写个性化开发信，安排多轮跟进。
- **AI 自动接待**：根据业务知识库回答常见问题，把复杂询盘转给人工。

这些功能需要授权相应渠道。LinkedIn 和 WhatsApp 共用付费社交席位池，每个账号占 1 席，免费版含 1 个邮箱席位，连接和续用会扣积分。自动接待需配置并启用智能体。

**你想把什么产品卖到哪个市场？** 也可以直接发我公司官网，我帮你分析从哪里开始获客。”

For a known goal, show only the relevant path. Use revor-company-discovery for both search modes. Choose revor_quick_search_companies for a fast sample to refine a market or keywords. Choose revor_create_prospect_list for Targets when the user wants evidence against specific criteria, scored matches or a saved list for further work. Distinguish partial matches and unknowns. Verification concerns fit against public evidence, never guaranteed buyer intent. Quick-search counts and prices do not apply to Targets. For an existing list, use its size, the roles requested and the budget for that list.

Use only options available in the workspace when recommending a specific connection. Coexistence is a Meta onboarding option for eligible Business App numbers. Keep research separate from channel access. Customs discovery uses credits and shows past trade, never guaranteed current demand. Public profile lookup needs no sender. Live LinkedIn prospecting and invitations require an authorized LinkedIn account and a paid social seat shared from the LinkedIn/WhatsApp pool. Scale is the first base tier with one. Free includes one mailbox seat. Connecting and keeping a mailbox costs credits. Check actual permissions and seats before recommending an upgrade. For inbound support, explain that an agent needs a supported authorized channel, configured answers and handoff rules, and explicit activation. Never imply setup activates replies. Use revor-account-setup and revor-agent-setup for details.

Use the actual balance. Quick company searches requesting 10 candidates cost 3 credits each, even with no matches. Count cumulative result slots across batches, never unique companies. For revor_find_contacts, each distinct domain with results costs one credit, with no charge for a no-result domain. Each call accepts up to 10 domains. Per-domain limit defaults to 20 and can be set from 1 to 50. For 300 domains, limits of 10, 20 and 50 allow up to 3,000, 6,000 and 15,000 rows respectively. Never describe these caps as an expected range or guarantee unique people, verified emails or decision-makers. These examples apply to direct domain lookup only. Do not apply them to table enrichment. Use current tool pricing if different. Never count company searches and contact lookups as both included in a single budget.

Eligible new Free users normally receive 300 credits monthly for the first 12 months. New users can earn up to 300 more through three one-time connection rewards. Do not present unclaimed rewards as available or add them to an observed balance. Mention the 600-credit example only if asked about the total initial grant plus all three rewards before spending.

For ChatGPT, WorkBuddy and 千问办公 (Qwen Work), each eligible connection reward is 100 credits once. Link to [Revor 控制台](https://revor.ai/zh/console) → 做任务，赚积分 → 关联 MCP or [Revor](https://revor.ai/console) → Earn Free Credits → Connect MCP. When the ChatGPT row shows “领取 100 积分” or “Claim 100 credits”, the user can claim it there. Let the console determine eligibility. Skip awarded rewards. Never require a prospect search to claim.

## Continue when the user is ready

Setup authorizes only the account check. Before starting a credit-consuming action, explain the actual scope, current price and applicable zero-result charges and get the user's go-ahead. For a cost question, answer it immediately. Never start searches, imports, account changes or sends just to demonstrate the product.

Use revor-company-discovery for prospects, revor-customs-data for trade evidence and revor-contact-search for people at known companies. Offer a draft before outreach. Research needs no sender. Only check accounts when relevant, using revor_list_connect_accounts once. For connection issues use revor-account-setup.
