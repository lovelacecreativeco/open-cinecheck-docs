---
title: The REST API
description: Keys, scopes, addresses, errors and limits.
custom_edit_url: https://github.com/lovelacecreativeco/open-cinecheck/blob/main/docs/api.md
---

Other programs and phone apps read the catalog, bookings, borrowers and invoices, make and change bookings, check gear out
and in, and add borrowers, through JSON at `/api/v1/`. AI assistants use the same addresses as tools ([AI assistants (MCP)](/developers/mcp)).

There are two ways in. A **program** uses a key an administrator makes. A **person** signs in from an app and can do there
what their role allows here. Installed plugins can add addresses of their own.

It is the **API** plugin: while the plugin is uninstalled every address answers 404, and no key works. Uninstalling turns every key off for good and signs every app out: installing it again brings none back, so make new keys.

## Keys

An administrator installs the API plugin under Settings → Plugins, then presses **Open** on its card there (or on its card on Settings) to reach **API keys** (`/admin/p/api`; not in the menu, to keep it short). A key has a
name and one or more scopes:

| Scope | Lets the key |
| --- | --- |
| `catalog:read` | Read models, items, kits, kit models and availability |
| `catalog:write` | Change an item's status, serial number and location |
| `bookings:read` | Read bookings and their gear |
| `bookings:write` | Make, change and cancel bookings |
| `details:read` | Read what is kept on a model or item beyond the basics: value, purchase, your own fields and plugins’ fields |
| `custody:write` | Check gear out and in, by its label code or by number |
| `custody:backdate` | Record a return at its earlier time (scans kept while offline) |
| `borrowers:read` | Read borrowers: name, email, phone and group, what the borrowers list shows (never notes) |
| `borrowers:write` | Add borrowers and change their name, email, phone and group |
| `setup:suggest` | Read how the program is set up (never a password or key) and suggest changes, which an administrator applies ([setup guide](/settings/setup-guide)) |
| `invoices:read` | Read invoices: number, status, dates, totals in cents, borrower, booking and lines (Pricing adds this one; it is there while Pricing is installed) |

The key (`cck_<12 hex>_<48 hex>`) is shown once. The server keeps only the SHA-256 of its secret, compared in
constant time. **Turn off** stops a key from its next request and can't be undone; the page shows when each key was
last used (to the minute).

Send it on every request:

```
Authorization: Bearer cck_0123456789ab_…
```

## A person signs in from an app

A phone app shouldn't hold a key: a key belongs to a program, and whoever has the phone would have it. A person signs in
as themselves instead.

1. An administrator turns on **People can sign in from an app** under Settings → Plugins → API. It is off to begin with.
2. The person opens **Phones and apps** in the menu and presses **Make a code**. It works once, for 10 minutes, and is shown
   as text and as a QR code. The QR code is this server's API address with the code after `#connect=`.
3. The app sends it:

   ```
   POST /api/v1/connect
   { "code": "7KQMR-2XWPA", "device": "Sam’s phone" }
   ```

   and gets `{ "token": "cca_…", "expires_at": "…", "person": { "id", "name", "role", "device", "permissions" } }`. Keep the
   token where the phone keeps passwords. Send it as a key is sent: `Authorization: Bearer cca_…`.

What the person may do is asked again on every request, so a role changed now counts now. Hide what isn't in
`permissions`; the server refuses it anyway. What they do is in Activity under their name.

It ends when the app hasn't been used for 90 days, when the person signs it out there or under **Phones and apps**, when an
administrator does, and with everything that ends their other sign-ins (a new password, being removed). `POST /sign-out`
ends it from the app. Every one of these is a 401 on the next request: show the sign-in screen.

## Building a phone app on it

- **Start** with `GET /api/v1`, which needs no key: the program's name, words and time zone, and whether people can sign in from an app.
  Use the program's words on screen. A school says "student", a rental house says "customer".
- **The first screen** is `GET /today`: who picks up, what comes back and what is late, each with its gear in words.
- **A scan** is `GET /lookup?code=`: an item (by its label or one of its other codes), a kit, or counted stock. It changes
  nothing. `POST /bookings/{id}/check-out` and `POST /check-in` do.
- **A refusal** has a `message` for a person to read, and sometimes a `url`: the page here where they can finish it (a
  signature, say). Open it in the phone's browser.
- **Offline**, keep the scans with their times and an `Idempotency-Key` for each, and send them when there is a connection.
  `came_back_at` with `why` records a return at the time it happened, up to 48 hours back. Sent twice, it is done once.
- **A copy on the phone**: see "Keeping a copy" below.
- **Pictures** come as an address on this server that needs no key and never changes, so a phone can keep them.

## What stays the same

An app on a phone can't be changed the day the server is. So within `/api/v1`:

- An address, a field, a scope and an error code, once released, keeps its name and its meaning. None is taken away.
- New addresses, new fields in answers and new optional parameters can come at any time. **Ignore what you don't know.**
- A new word can join a list of them (a status, a kind). Have an answer for one you haven't seen.
- The words in `message` can change. Decide on `code`, never on `message`.

A test compares the API with a list of everything released (`tests/api-contract.txt`) and fails when something is gone. A
change that can't keep to this would be `/api/v2`, beside this one.

## Addresses

The full list, with every parameter and shape, is the OpenAPI 3 document at `/api/v1/openapi.json` (no key needed).
It is written from the same route table the server dispatches on (`src/plugins/api/routes.ts`), with what installed
plugins add, and a unit test fails when a route is missing from it.

| Method and path | Scope | What |
| --- | --- | --- |
| `GET /` | none | What this address is: the program's name, words and time zone, and whether people can sign in from an app |
| `POST /connect` | none | Sign a person in from an app (above) |
| `POST /sign-out` | any | Sign this app out |
| `GET /me` | any | The key's name and scopes, or the person and what their role allows; the program's name, words and time zone; the time now |
| `GET /lookup?code=` | catalog:read | What a scanned code is: an item, a kit or counted stock |
| `GET /models`, `GET /models/{id}` | catalog:read | Models, with their picture, options and how many are in service; `q` filters by name, `category_id` by category |
| `GET /models/{id}/details`, `GET /items/{id}/details` | details:read | Value, purchase, your own fields and plugins' fields |
| `GET /models/{id}/pictures`, `GET /kit-models/{id}/pictures` | catalog:read | Its pictures, the main one first, with what each shows and where it came from |
| `POST …/pictures`, `PATCH …/pictures`, `DELETE …/pictures?picture=` | catalog:write | Add one (below), choose the `main` one, take one off. Each answers with the pictures there now |
| `GET /categories`, `GET /locations` | catalog:read | The lists gear is filed under |
| `GET /items`, `GET /items/{id}` | catalog:read | Items: status, location, kit, and while one is out its `booking_id` and `due_at`. `q` finds by code, serial or model; `where` is out, overdue or in; `status` and `model_id` filter |
| `PATCH /items/{id}` | catalog:write | Change `status`, `serial` or `location`; only what is sent changes |
| `GET /kits`, `GET /kits/{id}` | catalog:read | Kits (`q` finds by code or name), one with its items |
| `GET /kit-models` | catalog:read | Kit models and how many kits are in service |
| `GET /availability?model_id=&from=&to=` | catalog:read | How many are free, counted as a booking is checked (`kit_model_id` or `option_id` too) |
| `GET /today` | bookings:read | A day at the counter: pick-ups, returns and what is late; `date` for another day |
| `GET /bookings`, `GET /bookings/{id}` | bookings:read | Bookings with their lines; `status`, `borrower_id` and dates filter |
| `GET /bookings/{id}/gear` | bookings:read | What went out, what is back, and what waits on something |
| `POST /bookings` | bookings:write | Make a booking (below) |
| `PATCH /bookings/{id}` | bookings:write | Change `return_at` |
| `POST /bookings/{id}/lines` | bookings:write | Set how many of a model or kit model are on it (`qty` 0 takes it off) |
| `POST /bookings/{id}/check-out` | custody:write | Check one thing out by its `code` (below) |
| `POST /check-in` | custody:write | Check one thing in by its `code` |
| `POST /bookings/{id}/count-out`, `POST /bookings/{id}/count-in` | custody:write | The same for counted stock, by number (below) |
| `POST /bookings/{id}/cancel` | bookings:write | Cancel one, by the core's rules (gear out can't be cancelled) |
| `GET /borrowers`, `GET /borrowers/{id}` | borrowers:read | Borrowers; `q` filters by name or email |
| `POST /borrowers`, `PATCH /borrowers/{id}` | borrowers:write | Add one (409 `exists` when the email is on file), or change one |
| `GET /shop/products` | catalog:read | What the shop shows (Storefront adds this one): packages and gear with words, pictures and day prices; `kind` filters, and with `from` and `to` (days) how many are free. Days the shop is closed are refused with the next open day |
| `GET /invoices`, `GET /invoices/{id}` | invoices:read | Invoices with their lines; `status`, `borrower_id` and `booking_id` filter |
| `GET /deleted` | any | What was deleted, for a program that keeps a copy |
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
agreement signed, say) the answer is a 409 `held`, and a person finishes it on the page in `url`.

Counted stock has no labels to scan one by one. Say which of the booking's `lines` and how many:

```
POST /api/v1/bookings/12/count-in
{ "line_id": 31, "back": 8, "damaged": 1, "note": "One stand bent" }
```

### A whole case at once

With the Tags plugin, an RFID reader's app sends every tag it read in one go: `POST /tag-reads`. The answer says what can go out or
come in, what is missing and what is unknown, and nothing changes until a person confirms it ([tags.md](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/docs/tags.md)). A tag is put on an item or a
kit with `POST /items/{id}/codes` or `/kits/{id}/codes`.

### Adding a picture

```
POST /api/v1/models/2/pictures
{ "picture": "<the file in base64>", "shows": "Side view, lens on", "from": "https://www.maker.example/camera" }
```

A JPEG, PNG or WebP up to 3 MB, at most 8 on each. `shows` is read out to people who can't see it; `from` may be left out. The
model's `updated_at` changes, so a program keeping a copy hears of it. Searching the web for one is only on the page
([pictures.md](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/docs/pictures.md)).

### Doing a thing once

Send an `Idempotency-Key` header (any name of yours, up to 200 characters with no spaces) with a write. If the answer is
lost and you send the same request with the same key within a day, you get the first answer and nothing is done twice.
A refusal isn't kept, so the same request can be sent again once it can be done. The same key with a different request is a
409 `key_reused`. A 409 `under_way` means the first is still running or stopped part way: look before trying with a new key.

### Invoices

Invoices are the Pricing plugin's own addresses, added the way any plugin can ([The plugin contract](/developers/plugin-contract), "Adding to the API"). They
are worked out the way its pages and PDFs are; while Pricing isn't installed both addresses answer 404 with
the code `not_installed` and a sentence saying so. Each invoice has `number` (null on a draft), `status` (draft, open,
paid or void), `created_at`, `issued_at`, `due_on`, `paid_at`, `updated_at`, `currency`, `borrower_id`, `booking_id`,
and whole cents: `subtotal_cents`, `tax_cents`, `total_cents`, `paid_cents`, `credited_cents` (refunded by credit
notes) and `owed_cents` (0 on a draft or a void invoice). Its `lines` have `kind`, `label`, `qty`, `unit_cents`,
`amount_cents` and `suggested` (a charge suggested on a draft and not kept yet, left out of the totals). Never the
pay link's token, a payment's reference or a note.

## Lists

Lists answer `{ "data": [...], "next_after": 42 }`, oldest first by id. `limit` is 1 to 200 (50 by default); pass
`next_after` as `after` for the next page. `next_after` is null on the last page.

### Keeping a copy

Every list takes `updated_since`, an ISO 8601 time with a time zone: only records changed at or after it (compared
with the record's `updated_at`, which every answer carries). Note the time before you read the first page, read every
page, and pass that time next run; a record changed while you were paging comes again next time.

`GET /deleted?updated_since=` lists what was deleted: the `kind` and the `record_id`. **Take those away first, then read what
changed**: on SQLite an id can be used again by a newer record. Deletions are kept from version 0.27 on, so read everything
afresh once if your copy is older.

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
| 401 | No key or token, a mistyped one, or one turned off or signed out |
| 403 | The key lacks the scope, or the person's role doesn't allow it |
| 404 | No such record or address (and every address while the plugin is uninstalled) |
| 405 | The address exists for another method |
| 409 | Refused by the program's rules |
| 413 | A body over 1 MB (4.5 MB when adding a picture) |
| 429 | Over the limit: wait `Retry-After` seconds |

## Limits and safety

- 120 requests a minute per key or signed-in app (`X-RateLimit-Limit`, `X-RateLimit-Remaining`), and 30 a minute per network for
  requests with no valid key. The counts are kept in memory, so a restart resets them.
- No CORS headers are sent, so a web page on another site can't read an answer. Keep keys in a server's settings,
  never in a page.
- A sign-in cookie is never read here, and an app's token never opens a page: each is good for its own place only.
- Every write is in the audit log (`api_booking_created`, `api_checked_out`, `api_item_changed` and so on) with the key's
  row id, never the key, or the person whose app it was. Making and turning off keys are logged as `api_key_made` and
  `api_key_revoked`; signing an app in and out as `app_connected` and `app_signed_out`.

## Not yet

- **Borrowers signing in from an app.** Only staff can. A customer's own page is the portal, on the web.
- **Notices sent to a phone.** An app asks `/today`, or a program listens with the Webhooks plugin.
- Signing in to connect an assistant (OAuth), and pages on other sites calling the API from a browser (CORS).
- Ordering from the shop: an app can show it (`GET /shop/products`) and send the customer to a product's `url` to order.
- Adding and deleting models and items, and writes to invoices.
