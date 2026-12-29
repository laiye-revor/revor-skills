# Choose the right history

For the live IMAP inbox use revor_search_email and revor_read_email. For live LinkedIn or WhatsApp messages use revor_list_account_chats and revor_read_account_chat with the same account. Verify read capability independently of sendability. Follow pagination. History may be incomplete.

For synced outreach email use revor_list_inbound_email. For customer conversations use revor_list_outreach_conversations without dates and revor_read_outreach_conversation for details. Use pending_handoff for human review. Supplying both dates requests an aggregate for up to 31 inclusive Shanghai calendar days.

For follow-up priorities, revor_list_opportunities and revor_get_opportunity show saved assessments of customer replies in conversations involving Revor. Dates refer to the latest customer message in Shanghai. Check analysis_status and analyzed_at. A pending assessment or an empty opportunities view cannot establish that the inbox is empty.

For failed campaign attempts use revor_preview_outreach_retry. Check outcome, reason and next_action. For verify_delivery_first, missing history or a fetch error cannot establish failure. Stop and verify delivery. Only after user approval pass eligible run_target_ids to revor_retry_failed_outreach. Report requeued work as pending preparation and verify the eventual outcome.
