---
title: The REST API
description: Keys, scopes, addresses, errors and limits.
custom_edit_url: https://github.com/lovelacecreativeco/open-cinecheck/blob/main/docs/api.md
---

Other programs read the catalog, bookings, borrowers and invoices, make and change bookings, check gear out and in, and
add borrowers, through JSON at `/api/v1/`. AI assistants use the same addresses as tools ([AI assistants (MCP)](/developers/mcp)). It is the **API** plugin: while the plugin is uninstalled every address answers 404, and no key works. Uninstalling turns every key off for good: installing it again brings none back, so make new keys.

## Keys

An administrator installs the API plugin under Settings → Plugins, then presses **Open** on its card there (or on its card on Settings) to reach **API keys** (`/admin/p/api`; not in the menu, to keep it short). A key has a
name and one or more scopes:

| Scope | Lets the key |
| --- | --- |
| `catalog:read` | Read models, items, kits, kit models and availability |
| `catalog:write` | Change an item's status, serial number and location |
| `bookings:read` | Read bookings and their gear |
| `bookings:write` | Make, change and cancel bookings |
| `custody:write` | Check gear out and in by its label code |
| `borrowers:read` | Read borrowers: name, email, phone and group, what the borrowers list shows (never notes) |
| `borrowers:write` | Add borrowers and change their name, email, phone and group |
| `setup:suggest` | Read how the program is set up (never a password or key) and suggest changes, which an administrator applies ([setup guide](/settings/setup-guide)) |
| `invoices:read` | Read invoices: number, status, dates, totals in cents, borrower, booking and lines (needs the Pricing plugin) |

The key (`cck_<12 hex>_<48 hex>`) is shown once. The server keeps only the SHA-256 of its secret, compared in
constant time. **Turn off** stops a key from its next request and can't be undone; the page shows when each key was
last used (to the minute).

Send it on every request:

```
Authorization: Bearer cck_0123456789ab_…
```

## Addresses

The full list, with every parameter and shape, is the OpenAPI 3 document at `/api/v1/openapi.json` (no key needed).
It is written from the same route table the server dispatches on (`src/plugins/api/routes.ts`), and a unit test fails
when a route is missing from it.

| Method and path | Scope | What |
| --- | --- | --- |
| `GET /me` | any key | The key's name and scopes, the program's name, words and time zone, and the time now |
| `GET /models`, `GET /models/{id}` | catalog:read | Models, with options and how many are in service; `q` filters by name |
| `GET /items`, `GET /items/{id}` | catalog:read | Items: status, location, kit, and while one is out its `booking_id` and `due_at`. `q` finds by code, serial or model; `where` is out, overdue or in; `status` and `model_id` filter |
| `PATCH /items/{id}` | catalog:write | Change `status`, `serial` or `location`; only what is sent changes |
| `GET /kits`, `GET /kits/{id}` | catalog:read | Kits, one with its item ids |
| `GET /kit-models` | catalog:read | Kit models and how many kits are in service |
| `GET /availability?model_id=&from=&to=` | catalog:read | How many are free, counted as a booking is checked (`kit_model_id` or `option_id` too) |
| `GET /bookings`, `GET /bookings/{id}` | bookings:read | Bookings with their lines; `status` and `borrower_id` filter |
| `POST /bookings` | bookings:write | Make a booking (below) |
| `PATCH /bookings/{id}` | bookings:write | Change `return_at` |
| `POST /bookings/{id}/lines` | bookings:write | Set how many of a model or kit model are on it (`qty` 0 takes it off) |
| `POST /bookings/{id}/check-out` | custody:write | Check one thing out by its `code` (below) |
| `POST /check-in` | custody:write | Check one thing in by its `code` |
| `POST /bookings/{id}/cancel` | bookings:write | Cancel one, by the core's rules (gear out can't be cancelled) |
| `GET /borrowers`, `GET /borrowers/{id}` | borrowers:read | Borrowers; `q` filters by name or email |
| `POST /borrowers`, `PATCH /borrowers/{id}` | borrowers:write | Add one (409 `exists` when the email is on file), or change one |
| `GET /invoices`, `GET /invoices/{id}` | invoices:read | Invoices with their lines; `status`, `borrower_id` and `booking_id` filter |
| `GET /setup`, `GET /setup/questions` | setup:suggest | How the program is set up, and the set-up guide's questions |
| `POST /setup/suggestions`, `GET /setup/suggestions/{id}` | setup:suggest | Suggest changes, and see what became of them |
| `POST /mcp` | any key | For AI assistants ([AI assistants (MCP)](/developers/mcp)) |

Times are ISO 8601 with a time zone (`2026-12-10T09:00:00Z`).

### Making a booking

```
POST /api/v1/bookings
{ "borrower_id": 4, "pickup_at": "2026-12-10T09:00:00Z", "return_at": "2026-12-11T17:00:00Z",
  "lines": [{ "model_id": 2, "qty": 1 }, { "kit_model_id": 1, "qty": 1 }], "note": "Optional" }
```

It goes through the core's `createBooking`, the same as the booking page: what is free for those times and every
installed plugin's rules (opening hours, borrowing limits, holds). A refusal is a 409 with the reason in words and
books nothing. The answer is the booking (201).

### Checking out and in

```
POST /api/v1/bookings/12/check-out
{ "code": "CAM-0012" }
```

The same as scanning the label on the booking's page, with the same rules. The answer has a `message` in words. Gear that
isn't on the booking, is out elsewhere or isn't in service is a 409 `refused`. When something has to happen first (an
agreement signed, say) the answer is a 409 `held`, and a person finishes it in the app.

### Doing a thing once

Send an `Idempotency-Key` header (any name of yours, up to 200 characters with no spaces) with a write. If the answer is
lost and you send the same request with the same key within a day, you get the first answer and nothing is done twice.
A refusal isn't kept, so the same request can be sent again once it can be done. The same key with a different request is a
409 `key_reused`. A 409 `under_way` means the first is still running or stopped part way: look before trying with a new key.

### Invoices

Invoices are the Pricing plugin's. The API asks Pricing for them through its services (`apiInvoices`, `apiInvoice`),
so they are worked out the way its pages and PDFs are; while Pricing isn't installed both addresses answer 404 with
the code `not_installed` and a sentence saying so. Each invoice has `number` (null on a draft), `status` (draft, open,
paid or void), `created_at`, `issued_at`, `due_on`, `paid_at`, `updated_at`, `currency`, `borrower_id`, `booking_id`,
and whole cents: `subtotal_cents`, `tax_cents`, `total_cents`, `paid_cents`, `credited_cents` (refunded by credit
notes) and `owed_cents` (0 on a draft or a void invoice). Its `lines` have `kind`, `label`, `qty`, `unit_cents`,
`amount_cents` and `suggested` (a charge suggested on a draft and not kept yet, left out of the totals). Never the
pay link's token, a payment's reference or a note.

## Lists

Lists answer `{ "data": [...], "next_after": 42 }`, oldest first by id. `limit` is 1 to 200 (50 by default); pass
`next_after` as `after` for the next page. `next_after` is null on the last page.

### Incremental sync

Every list takes `updated_since`, an ISO 8601 time with a time zone: only records changed at or after it (compared
with the record's `updated_at`, which every answer carries). Note the time before you read the first page, read every
page, and pass that time next run; a record changed while you were paging comes again next time. Deleted records
aren't listed.

What counts as a change: the record's own row, and what the API answers with it: a booking's lines and its gear going
out or coming back; an item going out or back; a model's options, and its items' status, model or kit; a kit's items;
a kit model's kits; a category renamed (its models); an invoice's lines, payments and credit notes. `updated_at` is
kept by database triggers (core migration `017_updated_at`, SQLite and Postgres; Pricing's `010_updated_at`), so every
write path keeps it, the core, sheets, imports and plugins alike; rows made before it start with their `created_at`
(an invoice with its latest of paid, issued and created).

## Errors

Every refusal is JSON in one shape:

```
{ "error": { "code": "scope", "message": "This key can’t make and cancel bookings: it needs the “bookings:write” scope…", "field": "…" } }
```

| Status | Meaning |
| --- | --- |
| 400 | A parameter or the body is wrong; `field` names it |
| 401 | No key, a mistyped one or one turned off |
| 403 | The key lacks the scope |
| 404 | No such record or address (and every address while the plugin is uninstalled) |
| 405 | The address exists for another method |
| 409 | Refused by the program's rules |
| 413 | A body over 1 MB |
| 429 | Over the limit: wait `Retry-After` seconds |

## Limits and safety

- 120 requests a minute per key (`X-RateLimit-Limit`, `X-RateLimit-Remaining`), and 30 a minute per network for
  requests with no valid key. The counts are kept in memory, so a restart resets them.
- No CORS headers are sent, so a web page on another site can't read an answer. Keep keys in a server's settings,
  never in a page.
- A sign-in cookie is never read here: only the key decides.
- Every write is in the audit log (`api_booking_created`, `api_checked_out`, `api_item_changed` and so on) with the key's
  row id, never the key; making and turning off keys are logged as `api_key_made` and `api_key_revoked`.

## Not yet

Adding and deleting models and items, writes to invoices, checking counted pieces back in by number, signing in to connect
an assistant (OAuth), a list of deleted records, and webhooks-style change feeds (use the Webhooks plugin).
