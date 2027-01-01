---
title: "Suppliers, subrentals and orders"
description: "Added by the Suppliers and subrentals plugin: gear rented from others, and what you buy."
sidebar_position: 35
---

Added by the Suppliers and subrentals plugin: gear rented from others, and what you buy.

## `GET /suppliers`

List suppliers. 404 `not_installed` while the Suppliers and subrentals plugin isn’t installed.

- **Needs:** A key with `supply:read`, or a person whose role allows `supply.use`.
- **Answers:** 200 with a list of [Supplier](/docs/developers/rest/shapes#supplier).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |

```http
GET /api/v1/suppliers
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "name": "Eastside Lighting",
      "contact": "Milo",
      "email": "desk@eastside.example",
      "phone": "",
      "pay_days": 14,
      "terms": "",
      "company_id": null,
      "active": true,
      "updated_at": "2026-12-10T17:00:00.000Z"
    }
  ],
  "next_after": null
}
```

## `GET /suppliers/{id}`

One supplier. 404 `not_installed` while the Suppliers and subrentals plugin isn’t installed.

- **Needs:** A key with `supply:read`, or a person whose role allows `supply.use`.
- **Answers:** 200 with [Supplier](/docs/developers/rest/shapes#supplier).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The supplier. |

```http
GET /api/v1/suppliers/1
```

200 OK

```json
{
  "id": 1,
  "name": "Eastside Lighting",
  "contact": "Milo",
  "email": "desk@eastside.example",
  "phone": "",
  "pay_days": 14,
  "terms": "",
  "company_id": null,
  "active": true,
  "updated_at": "2026-12-10T17:00:00.000Z"
}
```

## `GET /subrentals`

List gear rented from others. 404 `not_installed` while the Suppliers and subrentals plugin isn’t installed.

- **Needs:** A key with `supply:read`, or a person whose role allows `supply.use`.
- **Answers:** 200 with a list of [Subrental](/docs/developers/rest/shapes#subrental).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `status` | `planned`, `received`, `returned`, `cancelled` |  | Only these. |
| `booking_id` | whole number |  | Only for this booking. |

```http
GET /api/v1/subrentals?status=planned
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "supplier_id": 1,
      "model_id": 3,
      "option_id": null,
      "qty": 2,
      "start_at": "2026-12-27T09:00:00.000Z",
      "end_at": "2026-12-29T11:00:00.000Z",
      "cost_cents": 12000,
      "booking_id": null,
      "status": "planned",
      "ref": "",
      "received_at": null,
      "returned_at": null
    }
  ],
  "next_after": null
}
```

## `GET /subrentals/{id}`

One subrental. 404 `not_installed` while the Suppliers and subrentals plugin isn’t installed.

- **Needs:** A key with `supply:read`, or a person whose role allows `supply.use`.
- **Answers:** 200 with [Subrental](/docs/developers/rest/shapes#subrental).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The subrental. |

```http
GET /api/v1/subrentals/1
```

200 OK

```json
{
  "id": 1,
  "supplier_id": 1,
  "model_id": 3,
  "option_id": null,
  "qty": 2,
  "start_at": "2026-12-27T09:00:00.000Z",
  "end_at": "2026-12-29T11:00:00.000Z",
  "cost_cents": 12000,
  "booking_id": null,
  "status": "planned",
  "ref": "",
  "received_at": null,
  "returned_at": null
}
```

## `GET /purchase-orders`

List purchase orders. 404 `not_installed` while the Suppliers and subrentals plugin isn’t installed.

- **Needs:** A key with `supply:read`, or a person whose role allows `supply.use`.
- **Answers:** 200 with a list of [PurchaseOrder](/docs/developers/rest/shapes#purchaseorder).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `status` | `draft`, `sent`, `received`, `paid`, `cancelled` |  | Only these. |
| `supplier_id` | whole number |  | Only to this supplier. |

```http
GET /api/v1/purchase-orders
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "number": "PO-2026-0001",
      "supplier_id": 1,
      "status": "draft",
      "note": "Leave at the back door.",
      "subrental_id": null,
      "created_at": "2026-12-10T17:00:00.000Z",
      "sent_at": null,
      "received_at": null,
      "paid_at": null,
      "approved_at": null,
      "lines": [
        {
          "id": 2,
          "description": "LED panel kit",
          "model_id": 3,
          "qty": 1,
          "came": 0,
          "unit_cents": 89900,
          "booking_id": null,
          "ours": false
        }
      ]
    }
  ],
  "next_after": null
}
```

## `GET /purchase-orders/{id}`

One purchase order, with its lines. 404 `not_installed` while the Suppliers and subrentals plugin isn’t installed.

- **Needs:** A key with `supply:read`, or a person whose role allows `supply.use`.
- **Answers:** 200 with [PurchaseOrder](/docs/developers/rest/shapes#purchaseorder).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The order. |

```http
GET /api/v1/purchase-orders/1
```

200 OK

```json
{
  "id": 1,
  "number": "PO-2026-0001",
  "supplier_id": 1,
  "status": "draft",
  "note": "Leave at the back door.",
  "subrental_id": null,
  "created_at": "2026-12-10T17:00:00.000Z",
  "sent_at": null,
  "received_at": null,
  "paid_at": null,
  "approved_at": null,
  "lines": [
    {
      "id": 2,
      "description": "LED panel kit",
      "model_id": 3,
      "qty": 1,
      "came": 0,
      "unit_cents": 89900,
      "booking_id": null,
      "ours": false
    }
  ]
}
```

## `GET /purchase-orders/{id}/pdf`

A purchase order’s PDF. As the page prints it, in `base64`. 404 `not_installed` while the Suppliers and subrentals plugin isn’t installed.

- **Needs:** A key with `supply:read`, or a person whose role allows `supply.use`.
- **Answers:** 200 with [Paper](/docs/developers/rest/shapes#paper).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The purchase order. |

```http
GET /api/v1/purchase-orders/1/pdf
```

200 OK

```json
{ "filename": "PO-2026-0001.pdf", "base64": "JVBERi0xLjcKJeLjz9MK…" }
```

## `POST /purchase-orders/{id}/approve`

Approve a purchase order. Its lines are locked until it is opened again. 404 `not_installed` while the Suppliers and subrentals plugin isn’t installed.

- **Needs:** A key with `supply:manage`, or a person whose role allows `supply.admin`.
- **Answers:** 200 with [PurchaseOrder](/docs/developers/rest/shapes#purchaseorder).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The order. |

```http
POST /api/v1/purchase-orders/3/approve
```

200 OK, with the [PurchaseOrder](/docs/developers/rest/shapes#purchaseorder) as it is now, like [`GET /purchase-orders/{id}`](#get-purchase-ordersid).

## `POST /purchase-orders/{id}/reopen`

Open an approved purchase order again. So that its lines can change. 404 `not_installed` while the Suppliers and subrentals plugin isn’t installed.

- **Needs:** A key with `supply:manage`, or a person whose role allows `supply.admin`.
- **Answers:** 200 with [PurchaseOrder](/docs/developers/rest/shapes#purchaseorder).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The order. |

```http
POST /api/v1/purchase-orders/3/reopen
```

200 OK, with the [PurchaseOrder](/docs/developers/rest/shapes#purchaseorder) as it is now, like [`GET /purchase-orders/{id}`](#get-purchase-ordersid).

## `POST /purchase-orders/{id}/receive-part`

Take part of a purchase order in. One line of it at a time. The order stays sent until everything came. 404 `not_installed` while the Suppliers and subrentals plugin isn’t installed.

- **Needs:** A key with `supply:write`, or a person whose role allows `supply.use`.
- **Answers:** 200 with [PurchaseOrder](/docs/developers/rest/shapes#purchaseorder).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The order. |

The body (`ReceivePartOfPurchaseOrderBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `line_id` | whole number | yes | The line that came. |
| `qty` | whole number | yes | How many came. 1 to 10000. |

```http
POST /api/v1/purchase-orders/3/receive-part
{ "line_id": 3, "qty": 8 }
```

200 OK, with the [PurchaseOrder](/docs/developers/rest/shapes#purchaseorder) as it is now, like [`GET /purchase-orders/{id}`](#get-purchase-ordersid).

## `POST /purchase-orders/{id}/close`

Say the rest of a purchase order isn’t coming. 404 `not_installed` while the Suppliers and subrentals plugin isn’t installed.

- **Needs:** A key with `supply:write`, or a person whose role allows `supply.use`.
- **Answers:** 200 with [PurchaseOrder](/docs/developers/rest/shapes#purchaseorder).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The order. |

```http
POST /api/v1/purchase-orders/3/close
```

200 OK, with the [PurchaseOrder](/docs/developers/rest/shapes#purchaseorder) as it is now, like [`GET /purchase-orders/{id}`](#get-purchase-ordersid).

## `POST /suppliers`

Add a supplier. 404 `not_installed` while the Suppliers and subrentals plugin isn’t installed.

- **Needs:** A key with `supply:write`, or a person whose role allows `supply.use`.
- **Answers:** 201 with [Supplier](/docs/developers/rest/shapes#supplier).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`AddSupplierBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text | yes | At most 200 characters. |
| `contact` | text |  | Who to ask for. At most 120 characters. |
| `email` | text |  | At most 200 characters. |
| `phone` | text |  | At most 60 characters. |
| `pay_days` | whole number |  | Days they give to pay. 0 to 365. |
| `terms` | text |  | At most 2000 characters. |
| `company_id` | whole number |  | The CRM company they are. |

```http
POST /api/v1/suppliers
{ "name": "Eastside Lighting", "email": "desk@eastside.example", "pay_days": 14 }
```

201 Created

```json
{
  "id": 1,
  "name": "Eastside Lighting",
  "contact": "",
  "email": "desk@eastside.example",
  "phone": "",
  "pay_days": 14,
  "terms": "",
  "company_id": null,
  "active": true,
  "updated_at": "2026-12-10T17:00:00.000Z"
}
```

## `PATCH /suppliers/{id}`

Change a supplier. What you leave out stays as it is. 404 `not_installed` while the Suppliers and subrentals plugin isn’t installed.

- **Needs:** A key with `supply:write`, or a person whose role allows `supply.use`.
- **Answers:** 200 with [Supplier](/docs/developers/rest/shapes#supplier).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The supplier. |

The body (`UpdateSupplierBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text |  | At most 200 characters. |
| `contact` | text |  | Who to ask for. At most 120 characters. |
| `email` | text |  | At most 200 characters. |
| `phone` | text |  | At most 60 characters. |
| `pay_days` | whole number |  | Days they give to pay. 0 to 365. |
| `terms` | text |  | At most 2000 characters. |
| `company_id` | whole number |  | The CRM company they are. |

```http
PATCH /api/v1/suppliers/1
{ "contact": "Milo" }
```

200 OK

```json
{
  "id": 1,
  "name": "Eastside Lighting",
  "contact": "Milo",
  "email": "desk@eastside.example",
  "phone": "",
  "pay_days": 14,
  "terms": "",
  "company_id": null,
  "active": true,
  "updated_at": "2026-12-10T17:00:00.000Z"
}
```

## `POST /subrentals`

Rent gear from a supplier. Planned: it counts as yours for its dates once it is received. 404 `not_installed` while the Suppliers and subrentals plugin isn’t installed.

- **Needs:** A key with `supply:write`, or a person whose role allows `supply.use`.
- **Answers:** 201 with [Subrental](/docs/developers/rest/shapes#subrental).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`CreateSubrentalBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `supplier_id` | whole number | yes |  |
| `model_id` | whole number | yes |  |
| `option_id` | whole number |  | One option of the model. |
| `qty` | whole number | yes | 1 to 200. |
| `start_at` | time | yes |  |
| `end_at` | time | yes |  |
| `cost_cents` | whole number | yes | What they charge for all of it. |
| `ref` | text |  | Their number for it. At most 80 characters. |
| `booking_id` | whole number |  | The booking it is for. |
| `put_on_booking` | yes or no |  | Put it on that booking too. |

```http
POST /api/v1/subrentals
{
  "supplier_id": 1,
  "model_id": 3,
  "qty": 2,
  "start_at": "2026-12-27T09:00:00.000Z",
  "end_at": "2026-12-29T11:00:00.000Z",
  "cost_cents": 12000
}
```

201 Created

```json
{
  "id": 1,
  "supplier_id": 1,
  "model_id": 3,
  "option_id": null,
  "qty": 2,
  "start_at": "2026-12-27T09:00:00.000Z",
  "end_at": "2026-12-29T11:00:00.000Z",
  "cost_cents": 12000,
  "booking_id": null,
  "status": "planned",
  "ref": "",
  "received_at": null,
  "returned_at": null
}
```

**One that isn’t needed after all**

```http
POST /api/v1/subrentals
{
  "supplier_id": 1,
  "model_id": 3,
  "qty": 1,
  "start_at": "2026-12-31T13:00:00.000Z",
  "end_at": "2026-12-31T23:00:00.000Z",
  "cost_cents": 6000
}
```

201 Created

```json
{
  "id": 2,
  "supplier_id": 1,
  "model_id": 3,
  "option_id": null,
  "qty": 1,
  "start_at": "2026-12-31T13:00:00.000Z",
  "end_at": "2026-12-31T23:00:00.000Z",
  "cost_cents": 6000,
  "booking_id": null,
  "status": "planned",
  "ref": "",
  "received_at": null,
  "returned_at": null
}
```

## `POST /subrentals/{id}/receive`

Take a subrental in. Its gear is in the catalog until it goes back. 404 `not_installed` while the Suppliers and subrentals plugin isn’t installed.

- **Needs:** A key with `supply:write`, or a person whose role allows `supply.use`.
- **Answers:** 200 with [Subrental](/docs/developers/rest/shapes#subrental).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The subrental. |

The body (`ReceiveSubrentalBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `serials` | text |  | One serial number a line. At most 20000 characters. |

```http
POST /api/v1/subrentals/1/receive
{ "serials": "ES-1\nES-2" }
```

200 OK

```json
{
  "id": 1,
  "supplier_id": 1,
  "model_id": 3,
  "option_id": null,
  "qty": 2,
  "start_at": "2026-12-27T09:00:00.000Z",
  "end_at": "2026-12-29T11:00:00.000Z",
  "cost_cents": 12000,
  "booking_id": null,
  "status": "received",
  "ref": "",
  "received_at": "2026-12-10T17:00:00.000Z",
  "returned_at": null
}
```

## `POST /subrentals/{id}/return`

Send a subrental back. 404 `not_installed` while the Suppliers and subrentals plugin isn’t installed.

- **Needs:** A key with `supply:write`, or a person whose role allows `supply.use`.
- **Answers:** 200 with [Subrental](/docs/developers/rest/shapes#subrental).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The subrental. |

```http
POST /api/v1/subrentals/1/return
```

200 OK

```json
{
  "id": 1,
  "supplier_id": 1,
  "model_id": 3,
  "option_id": null,
  "qty": 2,
  "start_at": "2026-12-27T09:00:00.000Z",
  "end_at": "2026-12-29T11:00:00.000Z",
  "cost_cents": 12000,
  "booking_id": null,
  "status": "returned",
  "ref": "",
  "received_at": "2026-12-10T17:00:00.000Z",
  "returned_at": "2026-12-10T17:00:00.000Z"
}
```

## `POST /subrentals/{id}/cancel`

Cancel a subrental. 404 `not_installed` while the Suppliers and subrentals plugin isn’t installed.

- **Needs:** A key with `supply:write`, or a person whose role allows `supply.use`.
- **Answers:** 200 with [Subrental](/docs/developers/rest/shapes#subrental).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The subrental. |

```http
POST /api/v1/subrentals/2/cancel
```

200 OK

```json
{
  "id": 2,
  "supplier_id": 1,
  "model_id": 3,
  "option_id": null,
  "qty": 1,
  "start_at": "2026-12-31T13:00:00.000Z",
  "end_at": "2026-12-31T23:00:00.000Z",
  "cost_cents": 6000,
  "booking_id": null,
  "status": "cancelled",
  "ref": "",
  "received_at": null,
  "returned_at": "2026-12-10T17:00:00.000Z"
}
```

## `POST /purchase-orders`

Start a purchase order. 404 `not_installed` while the Suppliers and subrentals plugin isn’t installed.

- **Needs:** A key with `supply:write`, or a person whose role allows `supply.use`.
- **Answers:** 201 with [PurchaseOrder](/docs/developers/rest/shapes#purchaseorder).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`CreatePurchaseOrderBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `supplier_id` | whole number | yes |  |
| `note` | text |  | At most 500 characters. |

```http
POST /api/v1/purchase-orders
{ "supplier_id": 1, "note": "Leave at the back door." }
```

201 Created

```json
{
  "id": 1,
  "number": "PO-2026-0001",
  "supplier_id": 1,
  "status": "draft",
  "note": "Leave at the back door.",
  "subrental_id": null,
  "created_at": "2026-12-10T17:00:00.000Z",
  "sent_at": null,
  "received_at": null,
  "paid_at": null,
  "approved_at": null,
  "lines": []
}
```

**One to cancel**

```http
POST /api/v1/purchase-orders
{ "supplier_id": 1 }
```

201 Created

```json
{
  "id": 2,
  "number": "PO-2026-0002",
  "supplier_id": 1,
  "status": "draft",
  "note": "",
  "subrental_id": null,
  "created_at": "2026-12-10T17:00:00.000Z",
  "sent_at": null,
  "received_at": null,
  "paid_at": null,
  "approved_at": null,
  "lines": []
}
```

## `POST /purchase-orders/{id}/lines`

Add a line to a purchase order. A model from the catalog, or what it is in words. 404 `not_installed` while the Suppliers and subrentals plugin isn’t installed.

- **Needs:** A key with `supply:write`, or a person whose role allows `supply.use`.
- **Answers:** 200 with [PurchaseOrder](/docs/developers/rest/shapes#purchaseorder).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The order. |

The body (`AddPurchaseOrderLineBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `model_id` | whole number |  |  |
| `option_id` | whole number |  | One option of the model. |
| `description` | text |  | At most 200 characters. |
| `qty` | whole number | yes | 1 to 10000. |
| `unit_cents` | whole number | yes | What one costs. |
| `booking_id` | whole number |  | The booking it is bought for: its cost counts there. |
| `ours` | yes or no |  | It stays yours after that, so it isn’t the booking’s cost. Left out: gear from the catalog stays yours, anything else doesn’t. |

```http
POST /api/v1/purchase-orders/1/lines
{ "description": "Gaffer tape, black", "qty": 12, "unit_cents": 1450 }
```

200 OK, with the [PurchaseOrder](/docs/developers/rest/shapes#purchaseorder) as it is now, like [`GET /purchase-orders/{id}`](#get-purchase-ordersid).

**Gear from the catalog**

```http
POST /api/v1/purchase-orders/1/lines
{ "model_id": 3, "qty": 1, "unit_cents": 89900 }
```

200 OK, with the [PurchaseOrder](/docs/developers/rest/shapes#purchaseorder) as it is now, like [`GET /purchase-orders/{id}`](#get-purchase-ordersid).

## `POST /purchase-orders/{id}/lines/booking`

Say which booking a line of a purchase order is for. Its cost then counts on that booking, unless it stays yours. At any time, also once it is sent. Without `booking_id` it is for none. 404 `not_installed` while the Suppliers and subrentals plugin isn’t installed.

- **Needs:** A key with `supply:write`, or a person whose role allows `supply.use`.
- **Answers:** 200 with [PurchaseOrder](/docs/developers/rest/shapes#purchaseorder).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The order. |

The body (`SetPurchaseOrderLineBookingBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `line_id` | whole number | yes |  |
| `booking_id` | whole number |  | The booking it is bought for: its cost counts there. |
| `ours` | yes or no |  | It stays yours after that, so it isn’t the booking’s cost. Left out: gear from the catalog stays yours, anything else doesn’t. |

```http
POST /api/v1/purchase-orders/4/lines/booking
{ "line_id": 4, "booking_id": 25 }
```

200 OK, with the [PurchaseOrder](/docs/developers/rest/shapes#purchaseorder) as it is now, like [`GET /purchase-orders/{id}`](#get-purchase-ordersid).

## `POST /purchase-orders/{id}/lines/remove`

Take a line off a purchase order. 404 `not_installed` while the Suppliers and subrentals plugin isn’t installed.

- **Needs:** A key with `supply:write`, or a person whose role allows `supply.use`.
- **Answers:** 200 with [PurchaseOrder](/docs/developers/rest/shapes#purchaseorder).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The order. |

The body (`RemovePurchaseOrderLineBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `line_id` | whole number | yes |  |

```http
POST /api/v1/purchase-orders/1/lines/remove
{ "line_id": 1 }
```

200 OK, with the [PurchaseOrder](/docs/developers/rest/shapes#purchaseorder) as it is now, like [`GET /purchase-orders/{id}`](#get-purchase-ordersid).

## `POST /purchase-orders/{id}/send`

Mark a purchase order sent. No email goes: send its PDF yourself. 404 `not_installed` while the Suppliers and subrentals plugin isn’t installed.

- **Needs:** A key with `supply:write`, or a person whose role allows `supply.use`.
- **Answers:** 200 with [PurchaseOrder](/docs/developers/rest/shapes#purchaseorder).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The order. |

```http
POST /api/v1/purchase-orders/1/send
```

200 OK, with the [PurchaseOrder](/docs/developers/rest/shapes#purchaseorder) as it is now, like [`GET /purchase-orders/{id}`](#get-purchase-ordersid).

## `POST /purchase-orders/{id}/receive`

Take a purchase order in. Gear from the catalog on it is added to your stock. 404 `not_installed` while the Suppliers and subrentals plugin isn’t installed.

- **Needs:** A key with `supply:write`, or a person whose role allows `supply.use`.
- **Answers:** 200 with [PurchaseOrder](/docs/developers/rest/shapes#purchaseorder).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The order. |

```http
POST /api/v1/purchase-orders/1/receive
```

200 OK, with the [PurchaseOrder](/docs/developers/rest/shapes#purchaseorder) as it is now, like [`GET /purchase-orders/{id}`](#get-purchase-ordersid).

## `POST /purchase-orders/{id}/paid`

Mark a purchase order paid. It writes that down, no money moves. 404 `not_installed` while the Suppliers and subrentals plugin isn’t installed.

- **Needs:** A key with `supply:manage`, or a person whose role allows `supply.admin`.
- **Answers:** 200 with [PurchaseOrder](/docs/developers/rest/shapes#purchaseorder).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The order. |

```http
POST /api/v1/purchase-orders/1/paid
```

200 OK, with the [PurchaseOrder](/docs/developers/rest/shapes#purchaseorder) as it is now, like [`GET /purchase-orders/{id}`](#get-purchase-ordersid).

## `POST /purchase-orders/{id}/cancel`

Cancel a purchase order. 404 `not_installed` while the Suppliers and subrentals plugin isn’t installed.

- **Needs:** A key with `supply:manage`, or a person whose role allows `supply.admin`.
- **Answers:** 200 with [PurchaseOrder](/docs/developers/rest/shapes#purchaseorder).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The order. |

```http
POST /api/v1/purchase-orders/2/cancel
```

200 OK

```json
{
  "id": 2,
  "number": "PO-2026-0002",
  "supplier_id": 1,
  "status": "cancelled",
  "note": "",
  "subrental_id": null,
  "created_at": "2026-12-10T17:00:00.000Z",
  "sent_at": null,
  "received_at": null,
  "paid_at": null,
  "approved_at": null,
  "lines": []
}
```
