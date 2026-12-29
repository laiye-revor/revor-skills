---
name: revor-linkedin
description: Search LinkedIn through a connected account, check relationships and invitations, invite people, message connections or engage with posts. Use for live network activity. Check shared social seats for access or trial questions.
description_zh: 通过已关联的领英账号搜索人脉、查询关系与邀请、添加好友、发送私信、检索和互动帖子。接入及试用问题先核对共享社交席位。
description_en: Search LinkedIn through a connected account, check relationships and invitations, invite people, message connections or engage with posts. Use for live network activity. Check shared social seats for access or trial questions.
version: 1.4.0
author: Revor AI
---

# Work from the right LinkedIn account

For a public profile lookup without account activity, use contact search. Live network results depend on the chosen account. Check revor_whoami for entitlement questions and revor_list_connect_accounts once for the required capability. LinkedIn and WhatsApp share paid social seats. If no sender is available, explain the returned guidance and Connect step. Retry only after a change.

For network research, select an authorized connected account with the relevant read capability. Use revor_search_linkedin_people for live Classic searches. Second-degree means relative to this account. Keep query inputs unchanged with next_cursor and check returned_count because the provider can return a full page. Use revor_get_linkedin_relationship with the public identifier or provider ID. Check truncated or throttled sections before interpreting missing details.

A profile establishes identity only. Inspect relationship data and, for possible prior invitations, revor_list_linkedin_invitations. Avoid duplicates. If the person is already connected, explain that an invitation is unnecessary. Obtain separate approval for a message. For an invitation verify the account, target and optional note before calling revor_invite_linkedin_connection. One accepted request by the service does not mean the recipient has accepted the invitation.

For topic discovery use revor_search_linkedin_posts. For a specific author use revor_list_linkedin_posts. Pass post_id or share_url to revor_get_linkedin_post. Use revor_like_linkedin_post for a user-approved topic match and revor_react_linkedin_post for a chosen post. Comments and publication are visible actions. Confirm the account, audience or target and final content. Check result.status and never resubmit pending_confirmation or outcome_unknown.

For an approved direct message use revor_send_outreach with the personal profile URL. Follow revor_get_job when returned. A request for weekly networking does not establish a recurring automation or authorize future invitations.
