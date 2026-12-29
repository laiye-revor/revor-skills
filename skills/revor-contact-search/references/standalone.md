Standalone clients only. Resolve paths from the skill root. Use the main SKILL.md for MCP operations.

# Revor Contact Search

Find relevant people at one company from its official domain. This Skill searches contacts only; it does not send messages or run a full company background report.

## Client setup

Resolve `scripts/revor-contacts.mjs` relative to the skill root. Do not recreate the API request with curl or inline code.
The bundled client requires Node.js 18 or newer.

On the bundled-client route, run configuration preflight once:

```text
node <skill-dir>/scripts/revor-contacts.mjs config
```

Continue only when `ready` is `true`. The client shares `~/.config/RevorSkill/.env` with other Revor Skills and defaults to `https://revor.ai`.

If the key is missing or rejected:

1. Ask the user to create a key at [Revor API Keys](https://revor.ai/zh/my-api-keys).
2. Have them enter it in the client's private Secret input or the exact local `config_file` returned by preflight. Never ask them to paste the key into chat.
3. Rerun `config`, retry the pending search, and continue after the user confirms local configuration.

If the user explicitly supplies `REVOR_BASE_URL`, preserve the key and update only that value. Never guess or silently switch hosts.

## Search

The API requires the company's official employee domain, not a company name, LinkedIn URL, marketplace page, or email address.

- Extract the domain from a user-supplied official website or email, removing the scheme, path, and `www.`.
- If only a company name is supplied and no reliable official domain is known, ask for the company website instead of guessing.
- Convert requested functions into a `|`-separated position list. Keep the user's terms; add close title variants only when they clearly express the same role.
- Omit `--positions` for a broad company-wide search.
- Use `--limit 20` by default; maximum 50.
- Use the user's response language for `--locale`: `zh` or `en`.

Examples:

```text
node <client> search --domain example.com --positions "CEO|Founder|Procurement|Purchasing|Supply Chain" --limit 20 --locale zh
node <client> search --domain example.com --limit 20 --locale en
```

Run one search per company. Do not submit repeated queries with minor title variations unless the user asks for a second, materially different function group.

## Handle results

- `result.status: done`: use `contacts` as the primary people list.
- `result.status: no_result`: say that no usable personal contacts were found for this domain and scope. Do not infer company size, opacity, or risk.
- Treat `nodes`, `edges`, department, and seniority as inferred organization hints, not verified reporting lines.
- Treat email `status` exactly as returned. Do not describe an email as verified unless the result does.
- Never invent names, titles, emails, LinkedIn URLs, reporting relationships, or decision authority.

For failures, follow the client's `error_kind` and `recommended_action`:

- authentication/configuration: fix the exact configuration, rerun `config`, then retry;
- permission denied: explain that the key lacks the required contact-search capability; update its permissions or use a correctly scoped key, then retry;
- membership tier insufficient: explain that the current plan does not include this capability; continue after the user upgrades;
- active-job concurrency limit: wait for the existing research task to finish, then retry the same command; do not switch keys or protocols;
- timeout, connection, rate limit, 5xx, or temporary job failure: retry the same command once, honoring `retry_after` when returned. Revor API and MCP access share account-level limits, so switching between them does not bypass a limit;
- insufficient credits: ask the user to add credits, then retry;
- invalid command/request: correct a deterministic argument error; ask only if the intended value is ambiguous;
- unknown non-retryable failure: report the exact error and ask for direction.

Do not replace a failed Revor request with unrelated contact scraping.

## Reply

Answer directly in the user's language. For multiple contacts, use:

| Name | Position | Email | Email status | LinkedIn |
| --- | --- | --- | --- | --- |

Then add no more than three short bullets:

- which contacts best match the requested function;
- important coverage limitations;
- inferred organization context only when useful and clearly labeled.

For one contact, a compact bullet is enough. Omit empty columns and do not create files, HTML, organization charts, outreach copy, or long company profiles unless the user separately requests them.
