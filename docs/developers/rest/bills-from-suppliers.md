---
title: "Bills from suppliers"
description: "Added by the Suppliers and subrentals plugin: what you owe, by when, and what was paid. It writes payments down, it never makes one."
sidebar_position: 32
---

Added by the Suppliers and subrentals plugin: what you owe, by when, and what was paid. It writes payments down, it never makes one.

## `GET /supplier-bills`

List bills from suppliers. 404 `not_installed` while the Suppliers and subrentals plugin isn’t installed.

- **Needs:** A key with `supply:read`, or a person whose role allows `supply.use`.
- **Answers:** 200 with a list of [SupplierBill](/docs/developers/rest/shapes#supplierbill).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `status` | `draft`, `open`, `paid`, `void` |  | Only these. |
| `supplier_id` | whole number |  | Only from this supplier. |
| `due_by` | day |  | Only those due on this day or before. |
| `number` | text |  | Only with this number on it. |

```http
GET /api/v1/supplier-bills?status=open
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "number": "WE-2207",
      "supplier_id": 2,
      "supplier": "Westside Expendables",
      "status": "open",
      "what": "Clamps, 8 of 12",
      "billed_on": "2026-12-10",
      "due_on": "2027-01-09",
      "net_cents": 11600,
      "tax_cents": 1044,
      "paid_cents": 6000,
      "order_id": 3,
      "subrental_id": null,
      "approved_at": "2026-12-10T17:00:00.000Z",
      "paid_at": null,
      "void_why": "",
      "created_at": "2026-12-10T17:00:00.000Z"
    }
  ],
  "next_after": null
}
```

## `GET /supplier-bills/{id}`

One bill from a supplier. 404 `not_installed` while the Suppliers and subrentals plugin isn’t installed.

- **Needs:** A key with `supply:read`, or a person whose role allows `supply.use`.
- **Answers:** 200 with [SupplierBill](/docs/developers/rest/shapes#supplierbill).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The bill. |

```http
GET /api/v1/supplier-bills/1
```

200 OK

```json
{
  "id": 1,
  "number": "WE-2207",
  "supplier_id": 2,
  "supplier": "Westside Expendables",
  "status": "open",
  "what": "Clamps, 8 of 12",
  "billed_on": "2026-12-10",
  "due_on": "2027-01-09",
  "net_cents": 11600,
  "tax_cents": 1044,
  "paid_cents": 6000,
  "order_id": 3,
  "subrental_id": null,
  "approved_at": "2026-12-10T17:00:00.000Z",
  "paid_at": null,
  "void_why": "",
  "created_at": "2026-12-10T17:00:00.000Z"
}
```

## `GET /supplier-bills/{id}/paper`

The paper kept with a supplier’s bill: a PDF, JPEG or PNG. As the page prints it, in `base64`. 404 `not_installed` while the Suppliers and subrentals plugin isn’t installed.

- **Needs:** A key with `supply:read`, or a person whose role allows `supply.use`.
- **Answers:** 200 with [Paper](/docs/developers/rest/shapes#paper).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The paper with that bill. |

```http
GET /api/v1/supplier-bills/1/paper
```

200 OK

```json
{ "filename": "WE-2207.pdf", "base64": "JVBERi0xLjcKJeLjz9MK…" }
```

## `POST /supplier-bills`

Write a supplier’s bill down. A draft until it is approved. The same number from the same supplier twice is refused. 404 `not_installed` while the Suppliers and subrentals plugin isn’t installed.

- **Needs:** A key with `supply:write`, or a person whose role allows `supply.use`.
- **Answers:** 201 with [SupplierBill](/docs/developers/rest/shapes#supplierbill).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`AddSupplierBillBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `supplier_id` | whole number | yes |  |
| `billed_on` | day | yes | The date on it. |
| `net_cents` | whole number | yes | Before tax. |
| `number` | text |  | As the supplier printed it. At most 60 characters. |
| `due_on` | day |  | When it has to be paid; left out, by the supplier’s terms. |
| `tax_cents` | whole number |  | The tax on it. |
| `what` | text |  | What for. At most 300 characters. |
| `order_id` | whole number |  | The purchase order it is for. |
| `subrental_id` | whole number |  | The subrental it is for. |

```http
POST /api/v1/supplier-bills
{
  "supplier_id": 2,
  "number": "WE-2207",
  "what": "Clamps, 8 of 12",
  "billed_on": "2026-12-10",
  "net_cents": 11600,
  "order_id": 3
}
```

201 Created

```json
{
  "id": 1,
  "number": "WE-2207",
  "supplier_id": 2,
  "supplier": "Westside Expendables",
  "status": "draft",
  "what": "Clamps, 8 of 12",
  "billed_on": "2026-12-10",
  "due_on": "2027-01-09",
  "net_cents": 11600,
  "tax_cents": 0,
  "paid_cents": 0,
  "order_id": 3,
  "subrental_id": null,
  "approved_at": null,
  "paid_at": null,
  "void_why": "",
  "created_at": "2026-12-10T17:00:00.000Z"
}
```

**One typed twice**

```http
POST /api/v1/supplier-bills
{ "supplier_id": 2, "number": "WE-2207-B", "billed_on": "2026-12-10", "net_cents": 100 }
```

201 Created

```json
{
  "id": 2,
  "number": "WE-2207-B",
  "supplier_id": 2,
  "supplier": "Westside Expendables",
  "status": "draft",
  "what": "",
  "billed_on": "2026-12-10",
  "due_on": "2027-01-09",
  "net_cents": 100,
  "tax_cents": 0,
  "paid_cents": 0,
  "order_id": null,
  "subrental_id": null,
  "approved_at": null,
  "paid_at": null,
  "void_why": "",
  "created_at": "2026-12-10T17:00:00.000Z"
}
```

## `PATCH /supplier-bills/{id}`

Change a supplier’s bill. While it is a draft. What you leave out stays as it is. 404 `not_installed` while the Suppliers and subrentals plugin isn’t installed.

- **Needs:** A key with `supply:write`, or a person whose role allows `supply.use`.
- **Answers:** 200 with [SupplierBill](/docs/developers/rest/shapes#supplierbill).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The bill. |

The body (`UpdateSupplierBillBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `supplier_id` | whole number |  |  |
| `billed_on` | day |  | The date on it. |
| `net_cents` | whole number |  | Before tax. |
| `number` | text |  | As the supplier printed it. At most 60 characters. |
| `due_on` | day |  | When it has to be paid; left out, by the supplier’s terms. |
| `tax_cents` | whole number |  | The tax on it. |
| `what` | text |  | What for. At most 300 characters. |
| `order_id` | whole number |  | The purchase order it is for. |
| `subrental_id` | whole number |  | The subrental it is for. |

```http
PATCH /api/v1/supplier-bills/1
{ "tax_cents": 1044 }
```

200 OK

```json
{
  "id": 1,
  "number": "WE-2207",
  "supplier_id": 2,
  "supplier": "Westside Expendables",
  "status": "draft",
  "what": "Clamps, 8 of 12",
  "billed_on": "2026-12-10",
  "due_on": "2027-01-09",
  "net_cents": 11600,
  "tax_cents": 1044,
  "paid_cents": 0,
  "order_id": 3,
  "subrental_id": null,
  "approved_at": null,
  "paid_at": null,
  "void_why": "",
  "created_at": "2026-12-10T17:00:00.000Z"
}
```

## `POST /supplier-bills/{id}/approve`

Approve a supplier’s bill. From then on it is to pay, and can’t change. 404 `not_installed` while the Suppliers and subrentals plugin isn’t installed.

- **Needs:** A key with `supply:manage`, or a person whose role allows `supply.admin`.
- **Answers:** 200 with [SupplierBill](/docs/developers/rest/shapes#supplierbill).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The bill. |

```http
POST /api/v1/supplier-bills/1/approve
```

200 OK

```json
{
  "id": 1,
  "number": "WE-2207",
  "supplier_id": 2,
  "supplier": "Westside Expendables",
  "status": "open",
  "what": "Clamps, 8 of 12",
  "billed_on": "2026-12-10",
  "due_on": "2027-01-09",
  "net_cents": 11600,
  "tax_cents": 1044,
  "paid_cents": 0,
  "order_id": 3,
  "subrental_id": null,
  "approved_at": "2026-12-10T17:00:00.000Z",
  "paid_at": null,
  "void_why": "",
  "created_at": "2026-12-10T17:00:00.000Z"
}
```

## `POST /supplier-bills/{id}/payments`

Write down that a supplier’s bill was paid. All that is left, or a part. No money moves. Once it is paid in full, its purchase order is marked paid too. 404 `not_installed` while the Suppliers and subrentals plugin isn’t installed.

- **Needs:** A key with `supply:manage`, or a person whose role allows `supply.admin`.
- **Answers:** 200 with [SupplierBill](/docs/developers/rest/shapes#supplierbill).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The bill. |

The body (`PaySupplierBillBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `amount_cents` | whole number |  | Left out: all that is left. |
| `paid_on` | day |  | Left out: today. |
| `how` | text |  | Bank transfer, card… At most 100 characters. |

```http
POST /api/v1/supplier-bills/1/payments
{ "amount_cents": 6000, "how": "Bank transfer" }
```

200 OK

```json
{
  "id": 1,
  "number": "WE-2207",
  "supplier_id": 2,
  "supplier": "Westside Expendables",
  "status": "open",
  "what": "Clamps, 8 of 12",
  "billed_on": "2026-12-10",
  "due_on": "2027-01-09",
  "net_cents": 11600,
  "tax_cents": 1044,
  "paid_cents": 6000,
  "order_id": 3,
  "subrental_id": null,
  "approved_at": "2026-12-10T17:00:00.000Z",
  "paid_at": null,
  "void_why": "",
  "created_at": "2026-12-10T17:00:00.000Z"
}
```

## `POST /supplier-bills/{id}/void`

Void a supplier’s bill. 404 `not_installed` while the Suppliers and subrentals plugin isn’t installed.

- **Needs:** A key with `supply:manage`, or a person whose role allows `supply.admin`.
- **Answers:** 200 with [SupplierBill](/docs/developers/rest/shapes#supplierbill).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The bill. |

The body (`VoidSupplierBillBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `why` | text | yes | At most 200 characters. |

```http
POST /api/v1/supplier-bills/2/void
{ "why": "They sent a new one." }
```

200 OK

```json
{
  "id": 2,
  "number": "WE-2190",
  "supplier_id": 2,
  "supplier": "Westside Expendables",
  "status": "void",
  "what": "",
  "billed_on": "2026-12-10",
  "due_on": "2027-01-09",
  "net_cents": 900,
  "tax_cents": 0,
  "paid_cents": 0,
  "order_id": null,
  "subrental_id": null,
  "approved_at": "2026-12-10T17:00:00.000Z",
  "paid_at": null,
  "void_why": "They sent a new one.",
  "created_at": "2026-12-10T17:00:00.000Z"
}
```

## `DELETE /supplier-bills/{id}`

Delete a supplier’s bill that is still a draft. 404 `not_installed` while the Suppliers and subrentals plugin isn’t installed.

- **Needs:** A key with `supply:write`, or a person whose role allows `supply.use`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The bill. |

```http
DELETE /api/v1/supplier-bills/2
```

200 OK

```json
{ "message": "Done." }
```
