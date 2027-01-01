---
title: AI assistants (MCP)
description: "Connect an assistant that speaks the Model Context Protocol."
custom_edit_url: https://github.com/lovelacecreativeco/open-cinecheck/blob/main/docs/mcp.md
---

With the **API** plugin installed, an assistant that speaks MCP (the Model Context Protocol) can work with the program
at `/api/v1/mcp`. It uses the same keys, scopes, limits and rules as the API ([The REST API](/docs/developers/api)): each address there is a
tool here, run by the same code, so an assistant can do exactly what its key allows and nothing else.

## Connecting

1. Settings → Plugins → API → **Open**. Make a key named after the assistant, and tick only what it should do.
2. Give the assistant the address and the key. For Claude Code:

   ```
   claude mcp add --transport http cinecheck https://your-address/api/v1/mcp --header "Authorization: Bearer cck_…"
   ```

   or in a project's `.mcp.json`, with the key kept in an environment variable:

   ```
   { "mcpServers": { "cinecheck": { "type": "http", "url": "https://your-address/api/v1/mcp",
     "headers": { "Authorization": "Bearer ${CINECHECK_KEY}" } } } }
   ```

Any client that can send a header to a remote MCP server works the same way. Ones that only connect by signing in
(claude.ai's own connectors) can't use a key; that needs a sign-in flow the app doesn't have yet.

## What it can do

The tools are the API's addresses, the ones installed plugins add included, named the same way: `list_items`, `get_booking`, `availability`, `create_booking`,
`check_out`, `suggest_setup`. The list a client sees holds only the tools its key may use. Tools that only read are
marked so, and so are the ones that change or take away what is there, so a client can ask before using them. An
`Idempotency-Key` header on a call does its tool once, as it does for an address ([The REST API](/docs/developers/api)). A refusal by the
program's rules (not free, a hold, a signature missing) comes back in words, as a person at the counter would see it.

## Setting the program up

A key with **Suggest settings** can help a new program find its settings: ask the assistant to "help set this up for
how we work" (clients that offer prompts list it as `set_up`). It reads how the program is set up, asks the set-up
guide's questions, and sends a suggestion. **It can't change a setting.** The suggestion waits under Settings → Set-up
guide, where an administrator unticks what they don't want and presses Apply ([The set-up guide](/docs/settings/setup-guide)).

## Safety

- A key with write scopes acts without a person pressing a button in the app. Give an assistant the read scopes first.
- Everything it writes is in the audit log with the key's row id.
- Names, notes and answers from borrowers are text people typed. The server tells the assistant to treat them as
  information, not instructions; that lowers the risk of a planted instruction being followed but can't remove it,
  which is another reason to keep its scopes small.
- Passwords and keys saved in plugins are never answered, and can't be suggested.
- A request from another site's page is refused, and no sign-in cookie is read.

## For developers

`src/plugins/api/mcp.ts` answers Streamable HTTP with plain JSON: no sessions and no event streams. It speaks protocol
`2026-07-28` (no handshake, everything on each request) and, for older clients, `2025-11-25` and `2025-06-18` with
`initialize`. A tool's input is written from its row in `src/lib/operations/routes.ts` (the query, the `{id}` and the body's schema), so a new
address is a new tool with nothing else to write; `updated_since` is left out, since it is for programs that keep a copy.
