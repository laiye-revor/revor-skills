---
name: revor-agent-setup
description: Design, save, test or activate a Revor sales or customer support agent. Use for personalized campaigns, automatic replies, knowledge, human handoff and follow-up sequences. Drafts can be prepared before connecting a sender. Single messages and invitations need no agent.
description_zh: 设计、保存、测试或启用销售和客服智能体，配置自动回复、知识库、人工接管和跟进轮次。保存草稿无需接入发件账号，单次消息或邀请无需创建智能体。
description_en: Design, save, test or activate a Revor sales or customer support agent. Use for personalized campaigns, automatic replies, knowledge, human handoff and follow-up sequences. Drafts can be prepared before connecting a sender. Single messages and invitations need no agent.
version: 1.3.0
author: Revor AI
---

# Turn a business goal into an agent

First establish who starts the conversation. “Introduce our valves to distributors” means proactive outreach (icebreaker). “Answer buyers who ask about delivery” means inbound customer support (autoreply). A website alone cannot tell you which one. If both are needed, describe the two roles separately. The saved purpose cannot be switched by editing prompts.

## Decide what to save

For advice or copy alone, show the proposed instructions in chat. For an existing agent, use revor_list_agents and revor_get_agent to check its purpose, identity, live status and channel_bindings. Reuse an appropriate agent when intended. Point out a purpose mismatch before making changes. Consult revor_whoami for write and binding permissions when necessary.

A draft can be saved before channel setup. With the sender company's public website, call revor_create_agent_from_website with company_website and the chosen mode. Never substitute a prospect's website. Follow the returned job with revor_get_job and inspect result.item. With no website, create a manual support draft using revor_create_agent with name, default_mode autoreply and autoreply_system_prompt. For a new outbound agent needing a website, ask for the sender's domain and offer draft copy while waiting.

## Review the behavior

For the requested role, read the corresponding guide before configuring behavior.

- [Proactive outreach](references/outbound.md) covers audience, message strategy, timing, paid previews and follow-up rounds.
- [Inbound customer support](references/inbound.md) covers response boundaries, knowledge sources, notifications, handoff and simulated conversations.

Use revor_update_agent for targeted edits. Copy the latest item.updated_at to patch.expected_updated_at. Re-read after each change. On conflict, check whether the intended state is already saved. Reconcile only the requested fields against the fresh version and stop on another conflict. Return the actual saved text when requested, the agent link and any assumptions still awaiting confirmation.

## Keep activation separate

Stop at the requested stage. To activate, confirm the intended sender with the user. Reuse the channel lookup or check revor_list_connect_accounts once. If blocked, share the relevant setup link and wait. Use revor_bind_agent_channel only for an existing authorized sender, passing the fresh item.updated_at as binding.expected_updated_at. Replacing a live sender can affect current conversations.

An autoreply agent needs LinkedIn or WhatsApp. An icebreaker needs a supported sending channel. With explicit approval, refresh the version and set patch.status to active. Verify the resulting state. Activation can enable inbound replies. Starting an outbound campaign still requires approval of the audience, channel and messaging.
