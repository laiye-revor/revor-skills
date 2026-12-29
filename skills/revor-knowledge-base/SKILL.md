---
name: revor-knowledge-base
description: Maintain agent knowledge from websites, files, text and structured FAQs. Check published answers, retrieval and incorrect pricing or missing information. Table imports publish immediately.
description_zh: 维护网站、文件、文本和问答知识库，排查错价、漏答与检索问题，核对已发布答案。表格问答导入立即发布。
description_en: Maintain agent knowledge from websites, files, text and structured FAQs. Check published answers, retrieval and incorrect pricing or missing information. Table imports publish immediately.
version: 1.4.0
author: Revor AI
---

# Maintain the answers an agent can use

For “the bot quoted the wrong price”, inspect the original reply and timestamp, then read the agent’s knowledge_settings.kb_ids and retrieval settings. Compare revor_list_knowledge_qa with revor_search_knowledge_base on the same question. Separate source errors, missing bindings and current retrieval failures. Without historical evidence do not claim what the model saw then. A read-only diagnosis ends before simulation, regeneration or edits.

## Prepare and publish

Check revor_list_knowledge_bases for the intended source. For review-only FAQs prepare pairs in chat. Reading draft entries does not imply a draft creation tool. An unbound library and a draft agent do not keep answers unpublished.

After approval use revor_create_knowledge_base when needed. Use a table for structured pairs. revor_create_knowledge_qa and revor_import_knowledge_qa publish immediately. Import up to 1000 pairs per call and never repeat an accepted import. For text, website or uploaded material, revor_generate_knowledge_qa publishes and may replace existing answers. Confirm that scope and follow revor_get_knowledge_job.

Verify published retrieval before binding. Changing knowledge_settings.kb_ids can affect a live agent. Read the latest agent, preserve intended bindings and get approval for the change.
