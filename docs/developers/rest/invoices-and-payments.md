---
title: "Invoices and payments"
description: "Added by the Pricing and invoices plugin. A payment here is one somebody took already: none is taken."
sidebar_position: 30
---

Added by the Pricing and invoices plugin. A payment here is one somebody took already: none is taken.

## `GET /payment-methods`

List the ways to pay at the counter. From the Pricing plugin (404 while it isn’t installed).

- **Needs:** A key with `invoices:read`, or a person whose role allows `pricing.use`.
- **Answers:** 200 with [PaymentMethods](/docs/developers/rest/shapes#paymentmethods).
- **Refuses with:** 401, 403, 404, 429.

```http
GET /api/v1/payment-methods
```

200 OK

```json
{
  "methods": [{ "how": "cash", "label": "Cash" }, { "how": "card", "label": "Card at the counter" }]
}
```

`methods` had 5; two are shown.

## `GET /invoices`

List invoices. From the Pricing plugin (404 while it isn’t installed). Totals are the invoice’s own, in whole cents.

- **Needs:** A key with `invoices:read`, or a person whose role allows `pricing.use`.
- **Answers:** 200 with a list of [Invoice](/docs/developers/rest/shapes#invoice).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `updated_since` | time |  | Only records changed at or after this time, ISO 8601 with a time zone (2026-12-10T09:00:00Z), for incremental sync: note the time before the first page, read every page, and pass that time next run. Deleted records aren’t listed here: `/deleted` lists them. |
| `status` | `draft`, `open`, `paid`, `void` |  | draft, open, paid or void. |
| `borrower_id` | whole number |  | Only this borrower’s. |
| `booking_id` | whole number |  | Only this booking’s. |

```http
GET /api/v1/invoices?limit=1
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "number": "INV-2026-0001",
      "status": "open",
      "currency": "USD",
      "borrower_id": 1,
      "booking_id": 1,
      "created_at": "2026-12-10T17:00:00.000Z",
      "issued_at": "2026-12-10T17:00:00.000Z",
      "due_on": "2026-12-24",
      "paid_at": null,
      "updated_at": "2026-12-10T17:00:00.000Z",
      "subtotal_cents": 84000,
      "tax_cents": 0,
      "total_cents": 84000,
      "paid_cents": 0,
      "credited_cents": 0,
      "owed_cents": 84000,
      "lines": [
        {
          "id": 1,
          "kind": "rental",
          "label": "Cinema camera body: 3 days at $250.00 a day (booked Thu, Dec 10, 9 AM to Sat, Dec 12, 5 PM)",
          "qty": 1,
          "unit_cents": 75000,
          "amount_cents": 75000,
          "suggested": false,
          "name": "Cinema camera body",
          "detail": "",
          "codes": [],
          "days": 3,
          "rate_cents": 25000,
          "group": "Cameras"
        },
        {
          "id": 2,
          "kind": "rental",
          "label": "2 × V-mount battery: 3 days at $15.00 a day each (booked Thu, Dec 10, 9 AM to Sat, Dec 12, 5 PM)",
          "qty": 2,
          "unit_cents": 4500,
          "amount_cents": 9000,
          "suggested": false,
          "name": "V-mount battery",
          "detail": "",
          "codes": [],
          "days": 3,
          "rate_cents": 1500,
          "group": "Power"
        }
      ]
    }
  ],
  "next_after": null
}
```

## `GET /invoices/{id}`

One invoice, with its lines. From the Pricing plugin (404 while it isn’t installed).

- **Needs:** A key with `invoices:read`, or a person whose role allows `pricing.use`.
- **Answers:** 200 with [Invoice](/docs/developers/rest/shapes#invoice).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The record. |

```http
GET /api/v1/invoices/1
```

200 OK

```json
{
  "id": 1,
  "number": "INV-2026-0001",
  "status": "open",
  "currency": "USD",
  "borrower_id": 1,
  "booking_id": 1,
  "created_at": "2026-12-10T17:00:00.000Z",
  "issued_at": "2026-12-10T17:00:00.000Z",
  "due_on": "2026-12-24",
  "paid_at": null,
  "updated_at": "2026-12-10T17:00:00.000Z",
  "subtotal_cents": 84000,
  "tax_cents": 0,
  "total_cents": 84000,
  "paid_cents": 0,
  "credited_cents": 0,
  "owed_cents": 84000,
  "lines": [
    {
      "id": 1,
      "kind": "rental",
      "label": "Cinema camera body: 3 days at $250.00 a day (booked Thu, Dec 10, 9 AM to Sat, Dec 12, 5 PM)",
      "qty": 1,
      "unit_cents": 75000,
      "amount_cents": 75000,
      "suggested": false,
      "name": "Cinema camera body",
      "detail": "",
      "codes": [],
      "days": 3,
      "rate_cents": 25000,
      "group": "Cameras"
    },
    {
      "id": 2,
      "kind": "rental",
      "label": "2 × V-mount battery: 3 days at $15.00 a day each (booked Thu, Dec 10, 9 AM to Sat, Dec 12, 5 PM)",
      "qty": 2,
      "unit_cents": 4500,
      "amount_cents": 9000,
      "suggested": false,
      "name": "V-mount battery",
      "detail": "",
      "codes": [],
      "days": 3,
      "rate_cents": 1500,
      "group": "Power"
    }
  ]
}
```

**With the charge on it**

```http
GET /api/v1/invoices/4
```

200 OK

```json
{
  "id": 4,
  "number": null,
  "status": "draft",
  "currency": "USD",
  "borrower_id": 2,
  "booking_id": 12,
  "created_at": "2026-12-10T17:00:00.000Z",
  "issued_at": null,
  "due_on": null,
  "paid_at": null,
  "updated_at": "2026-12-10T17:00:00.000Z",
  "subtotal_cents": 9000,
  "tax_cents": 0,
  "total_cents": 9000,
  "paid_cents": 0,
  "credited_cents": 0,
  "owed_cents": 0,
  "lines": [
    {
      "id": 6,
      "kind": "rental",
      "label": "LED panel kit: 1 day at $60.00 a day (booked Wed, Dec 23, 9 AM to Thu, Dec 24, 3 AM)",
      "qty": 1,
      "unit_cents": 6000,
      "amount_cents": 6000,
      "suggested": false,
      "name": "LED panel kit",
      "detail": "",
      "codes": [],
      "days": 1,
      "rate_cents": 6000,
      "group": "Lighting"
    },
    {
      "id": 7,
      "kind": "other",
      "label": "Late opening",
      "qty": 1,
      "unit_cents": 3000,
      "amount_cents": 3000,
      "suggested": false,
      "name": "Late opening",
      "detail": "",
      "codes": [],
      "days": 0,
      "rate_cents": 3000,
      "group": ""
    }
  ]
}
```

## `GET /receipts`

List counter receipts. One whose payment was taken off is void and isn’t in it. 404 `not_installed` while the Pricing and invoices plugin isn’t installed.

- **Needs:** A key with `invoices:read`, or a person whose role allows `pricing.use`.
- **Answers:** 200 with a list of [Receipt](/docs/developers/rest/shapes#receipt).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `invoice_id` | whole number |  | Only this invoice’s. |

```http
GET /api/v1/receipts?invoice_id=12
```

200 OK

```json
{
  "data": [
    {
      "id": 2,
      "number": "RC-2026-0002",
      "at": "2026-12-10T17:00:00.000Z",
      "invoice_id": 12,
      "payment_id": 3,
      "amount_cents": 2000,
      "currency": "USD",
      "how": "cash"
    }
  ],
  "next_after": null
}
```

## `GET /receipts/{id}/pdf`

A counter receipt’s PDF. As the page prints it, in `base64`. 404 `not_installed` while the Pricing and invoices plugin isn’t installed.

- **Needs:** A key with `invoices:read`, or a person whose role allows `pricing.use`.
- **Answers:** 200 with [Paper](/docs/developers/rest/shapes#paper).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The receipt. |

```http
GET /api/v1/receipts/2/pdf
```

200 OK

```json
{ "filename": "RC-2026-0002.pdf", "base64": "JVBERi0xLjcKJeLjz9MK…" }
```

## `GET /invoices/{id}/pdf`

An invoice’s PDF. As the page prints it, in `base64`. 404 `not_installed` while the Pricing and invoices plugin isn’t installed.

- **Needs:** A key with `invoices:read`, or a person whose role allows `pricing.use`.
- **Answers:** 200 with [Paper](/docs/developers/rest/shapes#paper).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The invoice. |

```http
GET /api/v1/invoices/4/pdf
```

200 OK

```json
{ "filename": "INV-2026-0002.pdf", "base64": "JVBERi0xLjcKJeLjz9MK…" }
```

## `GET /invoices/{id}/proforma-pdf`

A proforma’s PDF. As the page prints it, in `base64`. 404 `not_installed` while the Pricing and invoices plugin isn’t installed.

- **Needs:** A key with `invoices:read`, or a person whose role allows `pricing.use`.
- **Answers:** 200 with [Paper](/docs/developers/rest/shapes#paper).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The proforma. |

```http
GET /api/v1/invoices/5/proforma-pdf
```

200 OK

```json
{ "filename": "PF-2026-0001.pdf", "base64": "JVBERi0xLjcKJeLjz9MK…" }
```

## `POST /invoices`

Make a booking’s invoice. A draft, priced as on the page. One booking has one: when it is there already, that one is answered. 404 `not_installed` while the Pricing and invoices plugin isn’t installed.

- **Needs:** A key with `invoices:write`, or a person whose role allows `pricing.use`.
- **Answers:** 201 with [Invoice](/docs/developers/rest/shapes#invoice).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`CreateInvoiceBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `booking_id` | whole number | yes |  |

```http
POST /api/v1/invoices
{ "booking_id": 12 }
```

201 Created, with the [Invoice](/docs/developers/rest/shapes#invoice) as it is now, like [`GET /invoices/{id}`](#get-invoicesid).

**For another booking**

```http
POST /api/v1/invoices
{ "booking_id": 13 }
```

201 Created, with the [Invoice](/docs/developers/rest/shapes#invoice) as it is now, like [`GET /invoices/{id}`](#get-invoicesid).

**One made by mistake**

```http
POST /api/v1/invoices
{ "booking_id": 14 }
```

201 Created, with the [Invoice](/docs/developers/rest/shapes#invoice) as it is now, like [`GET /invoices/{id}`](#get-invoicesid).

## `POST /invoices/{id}/charges`

Add a charge to a draft invoice. A discount needs `pricing.admin`. 404 `not_installed` while the Pricing and invoices plugin isn’t installed.

- **Needs:** A key with `invoices:write`, or a person whose role allows `pricing.use`.
- **Answers:** 200 with [Invoice](/docs/developers/rest/shapes#invoice).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The invoice. |

The body (`AddInvoiceChargeBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `kind` | `damage`, `loss`, `other`, `service`, `discount` | yes |  |
| `label` | text |  | What it says on the invoice. At most 200 characters. |
| `amount_cents` | whole number |  | Left out for lost gear: its replacement value. |
| `item_id` | whole number |  | The item it is for, one from this booking. |

```http
POST /api/v1/invoices/4/charges
{ "kind": "other", "label": "Late opening", "amount_cents": 3000 }
```

200 OK, with the [Invoice](/docs/developers/rest/shapes#invoice) as it is now, like [`GET /invoices/{id}`](#get-invoicesid).

## `POST /invoices/{id}/charges/remove`

Take a charge off a draft invoice. 404 `not_installed` while the Pricing and invoices plugin isn’t installed.

- **Needs:** A key with `invoices:write`, or a person whose role allows `pricing.use`.
- **Answers:** 200 with [Invoice](/docs/developers/rest/shapes#invoice).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The invoice. |

The body (`RemoveInvoiceChargeBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `line_id` | whole number | yes | The `id` of the line. |

```http
POST /api/v1/invoices/4/charges/remove
{ "line_id": 7 }
```

200 OK, with the [Invoice](/docs/developers/rest/shapes#invoice) as it is now, like [`GET /invoices/{id}`](#get-invoicesid).

## `POST /invoices/{id}/recalculate`

Work out a draft invoice again. From the booking as it is now. 404 `not_installed` while the Pricing and invoices plugin isn’t installed.

- **Needs:** A key with `invoices:write`, or a person whose role allows `pricing.use`.
- **Answers:** 200 with [Invoice](/docs/developers/rest/shapes#invoice).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The invoice. |

```http
POST /api/v1/invoices/4/recalculate
```

200 OK, with the [Invoice](/docs/developers/rest/shapes#invoice) as it is now, like [`GET /invoices/{id}`](#get-invoicesid).

## `POST /invoices/{id}/issue`

Issue an invoice. It gets its number and can’t change after. Nothing is emailed: that is `/email`. 404 `not_installed` while the Pricing and invoices plugin isn’t installed.

- **Needs:** A key with `invoices:write`, or a person whose role allows `pricing.use`.
- **Answers:** 200 with [Invoice](/docs/developers/rest/shapes#invoice).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The invoice. |

```http
POST /api/v1/invoices/4/issue
```

200 OK, with the [Invoice](/docs/developers/rest/shapes#invoice) as it is now, like [`GET /invoices/{id}`](#get-invoicesid).

**And issued**

```http
POST /api/v1/invoices/6/issue
```

200 OK, with the [Invoice](/docs/developers/rest/shapes#invoice) as it is now, like [`GET /invoices/{id}`](#get-invoicesid).

## `POST /invoices/{id}/email`

Email an open invoice to the customer. 404 `not_installed` while the Pricing and invoices plugin isn’t installed.

- **Needs:** A key with `invoices:write`, or a person whose role allows `pricing.use`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The invoice. |

```http
POST /api/v1/invoices/4/email
```

200 OK

```json
{
  "message": "Not emailed: That SMTP server name can’t be found. It is waiting, and is sent by itself once it can be."
}
```

## `POST /invoices/{id}/payments`

Write down a payment. Money that was taken already. Never more than is owed. 404 `not_installed` while the Pricing and invoices plugin isn’t installed.

- **Needs:** A key with `payments:write`, or a person whose role allows `pricing.use`.
- **Answers:** 200 with [Invoice](/docs/developers/rest/shapes#invoice).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The invoice. |

The body (`RecordPaymentBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `amount_cents` | whole number | yes |  |
| `how` | text | yes | A way to pay from Pricing’s settings: cash, card, check, bank. At most 40 characters. |
| `reference` | text |  | A check’s number, say. The same one isn’t taken twice. At most 80 characters. |

```http
POST /api/v1/invoices/4/payments
{ "amount_cents": 2000, "how": "check", "reference": "1042" }
```

200 OK, with the [Invoice](/docs/developers/rest/shapes#invoice) as it is now, like [`GET /invoices/{id}`](#get-invoicesid).

## `POST /invoices/{id}/credit`

Write a credit note. It says money went back. It sends none. 404 `not_installed` while the Pricing and invoices plugin isn’t installed.

- **Needs:** A key with `invoices:manage`, or a person whose role allows `pricing.admin`.
- **Answers:** 200 with [Invoice](/docs/developers/rest/shapes#invoice).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The invoice. |

The body (`CreditInvoiceBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `amount_cents` | whole number | yes |  |
| `how` | text | yes | A way to pay from Pricing’s settings: cash, card, check, bank. At most 10 characters. |
| `reason` | text | yes | Printed on it. At most 300 characters. |

```http
POST /api/v1/invoices/4/credit
{ "amount_cents": 500, "how": "cash", "reason": "One light flickered." }
```

200 OK, with the [Invoice](/docs/developers/rest/shapes#invoice) as it is now, like [`GET /invoices/{id}`](#get-invoicesid).

## `POST /invoices/{id}/void`

Void an open invoice. Only one with no payments. 404 `not_installed` while the Pricing and invoices plugin isn’t installed.

- **Needs:** A key with `invoices:manage`, or a person whose role allows `pricing.admin`.
- **Answers:** 200 with [Invoice](/docs/developers/rest/shapes#invoice).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The invoice. |

```http
POST /api/v1/invoices/6/void
```

200 OK, with the [Invoice](/docs/developers/rest/shapes#invoice) as it is now, like [`GET /invoices/{id}`](#get-invoicesid).

## `POST /invoices/{id}/proforma`

Make a proforma of a draft invoice. To be paid ahead. The draft is locked until it is paid or withdrawn. 404 `not_installed` while the Pricing and invoices plugin isn’t installed.

- **Needs:** A key with `invoices:write`, or a person whose role allows `pricing.use`.
- **Answers:** 200 with [Invoice](/docs/developers/rest/shapes#invoice).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The invoice. |

```http
POST /api/v1/invoices/5/proforma
```

200 OK, with the [Invoice](/docs/developers/rest/shapes#invoice) as it is now, like [`GET /invoices/{id}`](#get-invoicesid).

## `POST /invoices/{id}/payments/remove`

Take a payment written down by mistake off an invoice. Its receipt prints as void. No money is sent back. 404 `not_installed` while the Pricing and invoices plugin isn’t installed.

- **Needs:** A key with `invoices:manage`, or a person whose role allows `pricing.admin`.
- **Answers:** 200 with [Invoice](/docs/developers/rest/shapes#invoice).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The invoice. |

The body (`RemovePaymentBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `payment_id` | whole number | yes | The payment’s number: `payment_id` on its receipt (`GET /receipts?invoice_id=`). |

```http
POST /api/v1/invoices/12/payments/remove
{ "payment_id": 3 }
```

200 OK, with the [Invoice](/docs/developers/rest/shapes#invoice) as it is now, like [`GET /invoices/{id}`](#get-invoicesid).
