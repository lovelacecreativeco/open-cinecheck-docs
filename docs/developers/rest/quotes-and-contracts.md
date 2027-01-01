---
title: "Quotes and contracts"
description: "Added by the Pricing and invoices plugin."
sidebar_position: 31
---

Added by the Pricing and invoices plugin.

## `GET /quotes`

List quotes. 404 `not_installed` while the Pricing and invoices plugin isn’t installed.

- **Needs:** A key with `quotes:read`, or a person whose role allows `pricing.use`.
- **Answers:** 200 with a list of [Quote](/docs/developers/rest/shapes#quote).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `status` | `draft`, `sent`, `accepted`, `declined`, `expired` |  | Only these. |
| `borrower_id` | whole number |  | Only this borrower’s. |
| `booking_id` | whole number |  | Only this booking’s. |

```http
GET /api/v1/quotes?borrower_id=2&limit=2
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "seen_at": null,
      "change_asked": null,
      "note": "",
      "number": null,
      "status": "draft",
      "borrower_id": 2,
      "booking_id": null,
      "invoice_id": null,
      "pickup_at": "2027-01-04T17:00:00.000Z",
      "return_at": "2027-01-06T17:00:00.000Z",
      "valid_until": "2026-12-31",
      "currency": "USD",
      "subtotal_cents": 24000,
      "tax_cents": 0,
      "total_cents": 24000,
      "deposit_cents": 0,
      "created_at": "2026-12-10T17:00:00.000Z",
      "sent_at": null,
      "decided_at": null,
      "lines": [
        {
          "id": 1,
          "label": "LED panel kit",
          "qty": 2,
          "days": 2,
          "rate_cents": 6000,
          "amount_cents": 24000
        }
      ]
    }
  ],
  "next_after": null
}
```

## `GET /quotes/{id}`

One quote, with its lines. 404 `not_installed` while the Pricing and invoices plugin isn’t installed.

- **Needs:** A key with `quotes:read`, or a person whose role allows `pricing.use`.
- **Answers:** 200 with [Quote](/docs/developers/rest/shapes#quote).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The quote. |

```http
GET /api/v1/quotes/1
```

200 OK

```json
{
  "id": 1,
  "seen_at": null,
  "change_asked": null,
  "note": "",
  "number": "Q-2026-0001",
  "status": "sent",
  "borrower_id": 2,
  "booking_id": null,
  "invoice_id": null,
  "pickup_at": "2027-01-04T17:00:00.000Z",
  "return_at": "2027-01-06T17:00:00.000Z",
  "valid_until": "2026-12-31",
  "currency": "USD",
  "subtotal_cents": 24000,
  "tax_cents": 0,
  "total_cents": 24000,
  "deposit_cents": 0,
  "created_at": "2026-12-10T17:00:00.000Z",
  "sent_at": "2026-12-10T17:00:00.000Z",
  "decided_at": null,
  "lines": [
    {
      "id": 1,
      "label": "LED panel kit",
      "qty": 2,
      "days": 2,
      "rate_cents": 6000,
      "amount_cents": 24000
    }
  ]
}
```

## `GET /contracts`

List contracts. 404 `not_installed` while the Pricing and invoices plugin isn’t installed.

- **Needs:** A key with `quotes:read`, or a person whose role allows `pricing.use`.
- **Answers:** 200 with a list of [Contract](/docs/developers/rest/shapes#contract).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `booking_id` | whole number |  | Only this booking’s. |

```http
GET /api/v1/contracts
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "seen_at": null,
      "change_asked": null,
      "declined_at": null,
      "number": "CT-2026-0001",
      "status": "issued",
      "booking_id": 12,
      "quote_id": null,
      "borrower_id": 2,
      "created_at": "2026-12-10T17:00:00.000Z",
      "signed_by_customer": false,
      "signed_by_us": false
    }
  ],
  "next_after": null
}
```

## `GET /contracts/{id}`

One contract. 404 `not_installed` while the Pricing and invoices plugin isn’t installed.

- **Needs:** A key with `quotes:read`, or a person whose role allows `pricing.use`.
- **Answers:** 200 with [Contract](/docs/developers/rest/shapes#contract).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The contract. |

```http
GET /api/v1/contracts/1
```

200 OK

```json
{
  "id": 1,
  "seen_at": null,
  "change_asked": null,
  "declined_at": null,
  "number": "CT-2026-0001",
  "status": "issued",
  "booking_id": 12,
  "quote_id": null,
  "borrower_id": 2,
  "created_at": "2026-12-10T17:00:00.000Z",
  "signed_by_customer": false,
  "signed_by_us": false
}
```

## `GET /quotes/{id}/pdf`

A quote’s PDF. As the page prints it, in `base64`. 404 `not_installed` while the Pricing and invoices plugin isn’t installed.

- **Needs:** A key with `quotes:read`, or a person whose role allows `pricing.use`.
- **Answers:** 200 with [Paper](/docs/developers/rest/shapes#paper).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The quote. |

```http
GET /api/v1/quotes/1/pdf
```

200 OK

```json
{ "filename": "Q-2026-0001.pdf", "base64": "JVBERi0xLjcKJeLjz9MK…" }
```

## `GET /contracts/{id}/pdf`

A contract’s PDF. As the page prints it, in `base64`. 404 `not_installed` while the Pricing and invoices plugin isn’t installed.

- **Needs:** A key with `quotes:read`, or a person whose role allows `pricing.use`.
- **Answers:** 200 with [Paper](/docs/developers/rest/shapes#paper).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The contract. |

```http
GET /api/v1/contracts/1/pdf
```

200 OK

```json
{ "filename": "CT-2026-0001.pdf", "base64": "JVBERi0xLjcKJeLjz9MK…" }
```

## `POST /quotes`

Make a quote. From a booking, with its gear and prices, or an empty one for a borrower. 404 `not_installed` while the Pricing and invoices plugin isn’t installed.

- **Needs:** A key with `quotes:write`, or a person whose role allows `pricing.use`.
- **Answers:** 201 with [Quote](/docs/developers/rest/shapes#quote).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`CreateQuoteBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `booking_id` | whole number |  |  |
| `borrower_id` | whole number |  |  |
| `pickup_at` | time |  |  |
| `return_at` | time |  |  |
| `valid_until` | day |  |  |

```http
POST /api/v1/quotes
{
  "borrower_id": 2,
  "pickup_at": "2027-01-04T17:00:00.000Z",
  "return_at": "2027-01-06T17:00:00.000Z",
  "valid_until": "2026-12-31"
}
```

201 Created, with the [Quote](/docs/developers/rest/shapes#quote) as it is now, like [`GET /quotes/{id}`](#get-quotesid).

## `POST /quotes/{id}/lines`

Add a line to a draft quote. Gear from the catalog, at its price unless you give one, or anything else in words. 404 `not_installed` while the Pricing and invoices plugin isn’t installed.

- **Needs:** A key with `quotes:write`, or a person whose role allows `pricing.use`.
- **Answers:** 200 with [Quote](/docs/developers/rest/shapes#quote).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The quote. |

The body (`AddQuoteLineBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `model_id` | whole number |  |  |
| `kit_model_id` | whole number |  |  |
| `label` | text |  | What it says. Left out: the gear’s name. At most 200 characters. |
| `qty` | whole number | yes | 1 to 999. |
| `days` | whole number | yes | How many days it is charged for. 1 to 3650. |
| `rate_cents` | whole number |  | A day. Left out: the catalog’s. |

```http
POST /api/v1/quotes/1/lines
{ "model_id": 3, "qty": 2, "days": 2 }
```

200 OK, with the [Quote](/docs/developers/rest/shapes#quote) as it is now, like [`GET /quotes/{id}`](#get-quotesid).

**Something in words**

```http
POST /api/v1/quotes/1/lines
{ "label": "Gels, assorted", "qty": 1, "days": 1, "rate_cents": 2500 }
```

200 OK, with the [Quote](/docs/developers/rest/shapes#quote) as it is now, like [`GET /quotes/{id}`](#get-quotesid).

## `POST /quotes/{id}/lines/remove`

Take a line off a draft quote. 404 `not_installed` while the Pricing and invoices plugin isn’t installed.

- **Needs:** A key with `quotes:write`, or a person whose role allows `pricing.use`.
- **Answers:** 200 with [Quote](/docs/developers/rest/shapes#quote).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The quote. |

The body (`RemoveQuoteLineBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `line_id` | whole number | yes | The `id` of the line. |

```http
POST /api/v1/quotes/1/lines/remove
{ "line_id": 2 }
```

200 OK, with the [Quote](/docs/developers/rest/shapes#quote) as it is now, like [`GET /quotes/{id}`](#get-quotesid).

## `POST /quotes/{id}/send`

Send a quote. It gets its number and its link works. Nothing is emailed: that is `/email`. 404 `not_installed` while the Pricing and invoices plugin isn’t installed.

- **Needs:** A key with `quotes:write`, or a person whose role allows `pricing.use`.
- **Answers:** 200 with [Quote](/docs/developers/rest/shapes#quote).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The quote. |

```http
POST /api/v1/quotes/1/send
```

200 OK, with the [Quote](/docs/developers/rest/shapes#quote) as it is now, like [`GET /quotes/{id}`](#get-quotesid).

## `POST /quotes/{id}/email`

Email a sent quote to the customer. 404 `not_installed` while the Pricing and invoices plugin isn’t installed.

- **Needs:** A key with `quotes:write`, or a person whose role allows `pricing.use`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The quote. |

```http
POST /api/v1/quotes/1/email
```

200 OK

```json
{
  "message": "Not emailed: That SMTP server name can’t be found. It is waiting, and is sent by itself once it can be."
}
```

## `PATCH /quotes/{id}`

Change a draft quote’s dates and note. What you leave out stays as it is. 404 `not_installed` while the Pricing and invoices plugin isn’t installed.

- **Needs:** A key with `quotes:write`, or a person whose role allows `pricing.use`.
- **Answers:** 200 with [Quote](/docs/developers/rest/shapes#quote).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The quote. |

The body (`UpdateQuoteBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `valid_until` | day |  |  |
| `pickup_at` | time |  |  |
| `return_at` | time |  |  |
| `note` | text |  | Printed on it. At most 500 characters. |

```http
PATCH /api/v1/quotes/3
{ "valid_until": "2027-03-10", "note": "Parking is on us." }
```

200 OK, with the [Quote](/docs/developers/rest/shapes#quote) as it is now, like [`GET /quotes/{id}`](#get-quotesid).

## `POST /quotes/{id}/accept`

Say a customer accepted a quote. For a yes by phone or at the counter. With dates and catalog gear, it books that gear. 404 `not_installed` while the Pricing and invoices plugin isn’t installed.

- **Needs:** A key with `quotes:write`, or a person whose role allows `pricing.use`.
- **Answers:** 200 with [Quote](/docs/developers/rest/shapes#quote).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The quote. |

```http
POST /api/v1/quotes/3/accept
```

200 OK, with the [Quote](/docs/developers/rest/shapes#quote) as it is now, like [`GET /quotes/{id}`](#get-quotesid).

## `POST /quotes/{id}/decline`

Say a customer declined a quote. 404 `not_installed` while the Pricing and invoices plugin isn’t installed.

- **Needs:** A key with `quotes:write`, or a person whose role allows `pricing.use`.
- **Answers:** 200 with [Quote](/docs/developers/rest/shapes#quote).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The quote. |

```http
POST /api/v1/quotes/4/decline
```

200 OK, with the [Quote](/docs/developers/rest/shapes#quote) as it is now, like [`GET /quotes/{id}`](#get-quotesid).

## `POST /quotes/{id}/change-asked/done`

Say a change asked for on a quote is dealt with. 404 `not_installed` while the Pricing and invoices plugin isn’t installed.

- **Needs:** A key with `quotes:write`, or a person whose role allows `pricing.use`.
- **Answers:** 200 with [Quote](/docs/developers/rest/shapes#quote).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The quote. |

```http
POST /api/v1/quotes/3/change-asked/done
```

200 OK, with the [Quote](/docs/developers/rest/shapes#quote) as it is now, like [`GET /quotes/{id}`](#get-quotesid).

## `POST /quotes/{id}/booking`

Link an accepted quote to a booking. 404 `not_installed` while the Pricing and invoices plugin isn’t installed.

- **Needs:** A key with `quotes:write`, or a person whose role allows `pricing.use`.
- **Answers:** 200 with [Quote](/docs/developers/rest/shapes#quote).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The quote. |

The body (`LinkQuoteToBookingBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `booking_id` | whole number | yes | One of the same borrower’s. |

```http
POST /api/v1/quotes/3/booking
{ "booking_id": 26 }
```

200 OK, with the [Quote](/docs/developers/rest/shapes#quote) as it is now, like [`GET /quotes/{id}`](#get-quotesid).

## `POST /quotes/{id}/invoice`

Make the invoice of an accepted quote. 404 `not_installed` while the Pricing and invoices plugin isn’t installed.

- **Needs:** A key with `quotes:write`, or a person whose role allows `pricing.use`.
- **Answers:** 201 with [Invoice](/docs/developers/rest/shapes#invoice).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The quote. |

**Refused, because the customer hasn’t accepted it**

```http
POST /api/v1/quotes/1/invoice
```

409 Conflict

```json
{ "error": { "code": "refused", "message": "Only an accepted quote is invoiced." } }
```

```http
POST /api/v1/quotes/1/invoice
```

201 Created, with the [Invoice](/docs/developers/rest/shapes#invoice) as it is now, like [`GET /invoices/{id}`](/docs/developers/rest/invoices-and-payments#get-invoicesid).

## `POST /contracts`

Make a contract. From an accepted quote or a booking, as it is now. 404 `not_installed` while the Pricing and invoices plugin isn’t installed.

- **Needs:** A key with `quotes:write`, or a person whose role allows `pricing.use`.
- **Answers:** 201 with [Contract](/docs/developers/rest/shapes#contract).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`MakeContractBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `quote_id` | whole number |  |  |
| `booking_id` | whole number |  |  |
| `terms_id` | whole number |  | Terms printed under it, from the Terms plugin. |

```http
POST /api/v1/contracts
{ "booking_id": 12 }
```

201 Created

```json
{
  "id": 1,
  "seen_at": null,
  "change_asked": null,
  "declined_at": null,
  "number": "CT-2026-0001",
  "status": "issued",
  "booking_id": 12,
  "quote_id": null,
  "borrower_id": 2,
  "created_at": "2026-12-10T17:00:00.000Z",
  "signed_by_customer": false,
  "signed_by_us": false
}
```

## `POST /contracts/{id}/signature`

Write down that a customer signed a contract on paper. 404 `not_installed` while the Pricing and invoices plugin isn’t installed.

- **Needs:** A key with `quotes:write`, or a person whose role allows `pricing.use`.
- **Answers:** 200 with [Contract](/docs/developers/rest/shapes#contract).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The contract. |

The body (`RecordContractSignatureBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text | yes | Who signed. At most 120 characters. |

```http
POST /api/v1/contracts/2/signature
{ "name": "Ada Park" }
```

200 OK

```json
{
  "id": 2,
  "seen_at": null,
  "change_asked": null,
  "declined_at": null,
  "number": "CT-2026-0002",
  "status": "issued",
  "booking_id": 26,
  "quote_id": null,
  "borrower_id": 2,
  "created_at": "2026-12-10T17:00:00.000Z",
  "signed_by_customer": true,
  "signed_by_us": false
}
```

## `POST /contracts/{id}/change-asked/done`

Say a change asked for on a contract is dealt with. 404 `not_installed` while the Pricing and invoices plugin isn’t installed.

- **Needs:** A key with `quotes:write`, or a person whose role allows `pricing.use`.
- **Answers:** 200 with [Contract](/docs/developers/rest/shapes#contract).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The contract. |

```http
POST /api/v1/contracts/2/change-asked/done
```

200 OK

```json
{
  "id": 2,
  "seen_at": null,
  "change_asked": null,
  "declined_at": null,
  "number": "CT-2026-0002",
  "status": "issued",
  "booking_id": 26,
  "quote_id": null,
  "borrower_id": 2,
  "created_at": "2026-12-10T17:00:00.000Z",
  "signed_by_customer": false,
  "signed_by_us": false
}
```

## `POST /contracts/{id}/void`

Void a contract. 404 `not_installed` while the Pricing and invoices plugin isn’t installed.

- **Needs:** A key with `quotes:manage`, or a person whose role allows `pricing.admin`.
- **Answers:** 200 with [Contract](/docs/developers/rest/shapes#contract).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The contract. |

```http
POST /api/v1/contracts/1/void
```

200 OK

```json
{
  "id": 1,
  "seen_at": null,
  "change_asked": null,
  "declined_at": null,
  "number": "CT-2026-0001",
  "status": "void",
  "booking_id": 12,
  "quote_id": null,
  "borrower_id": 2,
  "created_at": "2026-12-10T17:00:00.000Z",
  "signed_by_customer": false,
  "signed_by_us": false
}
```
