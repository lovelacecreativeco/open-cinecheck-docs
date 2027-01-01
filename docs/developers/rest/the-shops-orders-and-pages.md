---
title: "The shop’s orders and pages"
description: "Added by the Storefront plugin, for staff: the orders and requests that came in, and what the shop shows."
sidebar_position: 13
---

Added by the Storefront plugin, for staff: the orders and requests that came in, and what the shop shows.

## `GET /shop-orders`

List the shop’s orders. 404 `not_installed` while the Storefront plugin isn’t installed.

- **Needs:** A key with `shop:read`, or a person whose role allows `storefront.use`.
- **Answers:** 200 with a list of [OnlineOrder](/docs/developers/rest/shapes#onlineorder).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `status` | `requested`, `confirmed`, `declined`, `let_go`, `paid_late`, `late_done` |  | Only those that stand so. |

```http
GET /api/v1/shop-orders?limit=2
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "booking_id": 18,
      "status": "confirmed",
      "from": "website",
      "insurance": "waiver",
      "invoice_id": 7,
      "pay_by": "2026-12-10T17:30:00.000Z",
      "created_at": "2026-12-10T17:00:00.000Z",
      "decided_at": null
    },
    {
      "id": 2,
      "booking_id": 19,
      "status": "confirmed",
      "from": "website",
      "insurance": "waiver",
      "invoice_id": 8,
      "pay_by": "2026-12-10T17:30:00.000Z",
      "created_at": "2026-12-10T17:00:00.000Z",
      "decided_at": null
    }
  ],
  "next_after": null
}
```

## `GET /shop-orders/{id}`

One order of the shop. 404 `not_installed` while the Storefront plugin isn’t installed.

- **Needs:** A key with `shop:read`, or a person whose role allows `storefront.use`.
- **Answers:** 200 with [OnlineOrder](/docs/developers/rest/shapes#onlineorder).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The order. |

```http
GET /api/v1/shop-orders/1
```

200 OK

```json
{
  "id": 1,
  "booking_id": 18,
  "status": "confirmed",
  "from": "website",
  "insurance": "waiver",
  "invoice_id": 7,
  "pay_by": "2026-12-10T17:30:00.000Z",
  "created_at": "2026-12-10T17:00:00.000Z",
  "decided_at": null
}
```

## `GET /shop-requests`

List requests that wait for your yes. Orders the shop couldn’t check by itself. Nothing is booked for them yet. 404 `not_installed` while the Storefront plugin isn’t installed.

- **Needs:** A key with `shop:read`, or a person whose role allows `storefront.use`.
- **Answers:** 200 with a list of [OnlineRequest](/docs/developers/rest/shapes#onlinerequest).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |

```http
GET /api/v1/shop-requests
```

200 OK

```json
{
  "data": [
    {
      "id": 4,
      "name": "Ada Park",
      "company": "",
      "email": "ada@example.org",
      "phone": "555-0118",
      "from": "2027-01-23",
      "to": "2027-01-24",
      "insurance": "waiver",
      "created_at": "2026-12-10T17:00:00.000Z",
      "expires_at": "2026-12-24T17:00:00.000Z",
      "items": [{ "key": "m4", "qty": 1 }]
    },
    {
      "id": 5,
      "name": "Tess Vale",
      "company": "",
      "email": "tess@example.com",
      "phone": "555-0118",
      "from": "2027-01-25",
      "to": "2027-01-26",
      "insurance": "waiver",
      "created_at": "2026-12-10T17:00:00.000Z",
      "expires_at": "2026-12-24T17:00:00.000Z",
      "items": [{ "key": "m4", "qty": 1 }]
    }
  ],
  "next_after": null
}
```

## `GET /shop-requests/{id}`

One request. 404 `not_installed` while the Storefront plugin isn’t installed.

- **Needs:** A key with `shop:read`, or a person whose role allows `storefront.use`.
- **Answers:** 200 with [OnlineRequest](/docs/developers/rest/shapes#onlinerequest).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The request. |

```http
GET /api/v1/shop-requests/4
```

200 OK

```json
{
  "id": 4,
  "name": "Ada Park",
  "company": "",
  "email": "ada@example.org",
  "phone": "555-0118",
  "from": "2027-01-23",
  "to": "2027-01-24",
  "insurance": "waiver",
  "created_at": "2026-12-10T17:00:00.000Z",
  "expires_at": "2026-12-24T17:00:00.000Z",
  "items": [{ "key": "m4", "qty": 1 }]
}
```

## `GET /shop-searches`

What visitors searched for and didn’t find. The last 90 days. Never who searched. 404 `not_installed` while the Storefront plugin isn’t installed.

- **Needs:** A key with `shop:read`, or a person whose role allows `storefront.use`.
- **Answers:** 200 with a list of [MissedSearch](/docs/developers/rest/shapes#missedsearch).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |

```http
GET /api/v1/shop-searches
```

200 OK

```json
{
  "data": [{ "id": 1, "words": "smoke machine", "day": "2026-12-09", "looked": 4 }],
  "next_after": null
}
```

## `GET /shop-people`

List the people on the shop’s About page. 404 `not_installed` while the Storefront plugin isn’t installed.

- **Needs:** A key with `shop:read`, or a person whose role allows `storefront.use`.
- **Answers:** 200 with a list of [ShopPerson](/docs/developers/rest/shapes#shopperson).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |

```http
GET /api/v1/shop-people
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "name": "Sam Rivera",
      "role": "Rental manager",
      "about": "Ten years on set.",
      "kind": "founder"
    }
  ],
  "next_after": null
}
```

## `GET /shop-places`

List the places on the shop’s Locations page. 404 `not_installed` while the Storefront plugin isn’t installed.

- **Needs:** A key with `shop:read`, or a person whose role allows `storefront.use`.
- **Answers:** 200 with a list of [ShopPlace](/docs/developers/rest/shapes#shopplace).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |

```http
GET /api/v1/shop-places
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "name": "Harbor",
      "street": "12 Pier Road",
      "city": "Long Beach",
      "region": "CA",
      "postal": "90802",
      "country": "US",
      "phone": "",
      "hours": "",
      "lat": 33.7701,
      "lng": -118.1937
    }
  ],
  "next_after": null
}
```

## `POST /shop-orders/{id}/confirm`

Confirm a shop order that waits. Its invoice goes out and the customer gets the link to pay. 404 `not_installed` while the Storefront plugin isn’t installed.

- **Needs:** A key with `shop:write`, or a person whose role allows `storefront.use`.
- **Answers:** 200 with [OnlineOrder](/docs/developers/rest/shapes#onlineorder).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The order (`id`, not the booking’s number). |

```http
POST /api/v1/shop-orders/3/confirm
```

200 OK

```json
{
  "id": 3,
  "booking_id": 21,
  "status": "confirmed",
  "from": "website",
  "insurance": "waiver",
  "invoice_id": 9,
  "pay_by": null,
  "created_at": "2026-12-10T17:00:00.000Z",
  "decided_at": "2026-12-10T17:00:00.000Z"
}
```

## `POST /shop-orders/{id}/decline`

Decline a shop order that waits. Its booking is cancelled and the customer is told. 404 `not_installed` while the Storefront plugin isn’t installed.

- **Needs:** A key with `shop:write`, or a person whose role allows `storefront.use`.
- **Answers:** 200 with [OnlineOrder](/docs/developers/rest/shapes#onlineorder).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The order (`id`, not the booking’s number). |

```http
POST /api/v1/shop-orders/4/decline
```

200 OK

```json
{
  "id": 4,
  "booking_id": 22,
  "status": "declined",
  "from": "website",
  "insurance": "waiver",
  "invoice_id": 10,
  "pay_by": null,
  "created_at": "2026-12-10T17:00:00.000Z",
  "decided_at": "2026-12-10T17:00:00.000Z"
}
```

## `POST /shop-orders/{id}/keep`

Keep a shop order’s gear, paid or not. It is no longer let go when the deposit isn’t paid in time. 404 `not_installed` while the Storefront plugin isn’t installed.

- **Needs:** A key with `shop:write`, or a person whose role allows `storefront.use`.
- **Answers:** 200 with [OnlineOrder](/docs/developers/rest/shapes#onlineorder).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The order (`id`, not the booking’s number). |

```http
POST /api/v1/shop-orders/1/keep
```

200 OK

```json
{
  "id": 1,
  "booking_id": 18,
  "status": "confirmed",
  "from": "website",
  "insurance": "waiver",
  "invoice_id": 7,
  "pay_by": null,
  "created_at": "2026-12-10T17:00:00.000Z",
  "decided_at": null
}
```

## `POST /shop-orders/{id}/sorted`

Say a late payment is sorted out. 404 `not_installed` while the Storefront plugin isn’t installed.

- **Needs:** A key with `shop:write`, or a person whose role allows `storefront.use`.
- **Answers:** 200 with [OnlineOrder](/docs/developers/rest/shapes#onlineorder).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The order (`id`, not the booking’s number). |

```http
POST /api/v1/shop-orders/1/sorted
```

200 OK

```json
{
  "id": 1,
  "booking_id": 18,
  "status": "late_done",
  "from": "website",
  "insurance": "waiver",
  "invoice_id": 7,
  "pay_by": null,
  "created_at": "2026-12-10T17:00:00.000Z",
  "decided_at": null
}
```

## `POST /shop-requests/{id}/book`

Book a shop request. The dates and what is free are checked again. 404 `not_installed` while the Storefront plugin isn’t installed.

- **Needs:** A key with `shop:write`, or a person whose role allows `storefront.use`.
- **Answers:** 200 with [OnlineOrder](/docs/developers/rest/shapes#onlineorder).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The request. |

```http
POST /api/v1/shop-requests/4/book
```

200 OK

```json
{
  "id": 5,
  "booking_id": 23,
  "status": "confirmed",
  "from": "website",
  "insurance": "waiver",
  "invoice_id": 11,
  "pay_by": null,
  "created_at": "2026-12-10T17:00:00.000Z",
  "decided_at": null
}
```

## `POST /shop-requests/{id}/refuse`

Turn a shop request down. Nothing was booked. They aren’t told, so get in touch with them. 404 `not_installed` while the Storefront plugin isn’t installed.

- **Needs:** A key with `shop:write`, or a person whose role allows `storefront.use`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The request. |

```http
POST /api/v1/shop-requests/5/refuse
```

200 OK

```json
{ "message": "Turned down. Nothing was booked." }
```

## `POST /shop-listing`

Put gear on the shop, or change its words. It shows the picture the gear has. A picture only for the shop is added on its page. 404 `not_installed` while the Storefront plugin isn’t installed.

- **Needs:** A key with `shop:manage`, or a person whose role allows `storefront.admin`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`PutOnShopBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `key` | text | yes | `m` and a model’s id, or `k` and a kit’s, like `m12`: the `key` in `GET /shop/products`. At most 20 characters. |
| `description` | text |  | For customers. Left out: as it is now. At most 4000 characters. |

```http
POST /api/v1/shop-listing
{ "key": "m9", "description": "Seven inches, bright enough for daylight." }
```

200 OK

```json
{ "message": "It’s on the shop." }
```

## `POST /shop-listing/remove`

Take gear off the shop. Its words and its picture for the shop go too. 404 `not_installed` while the Storefront plugin isn’t installed.

- **Needs:** A key with `shop:manage`, or a person whose role allows `storefront.admin`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`TakeOffShopBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `key` | text | yes | `m` and a model’s id, or `k` and a kit’s, like `m12`: the `key` in `GET /shop/products`. At most 20 characters. |

```http
POST /api/v1/shop-listing/remove
{ "key": "m9" }
```

200 OK

```json
{ "message": "Taken off the shop." }
```

## `POST /shop-people`

Add somebody to the shop’s About page. 404 `not_installed` while the Storefront plugin isn’t installed.

- **Needs:** A key with `shop:manage`, or a person whose role allows `storefront.admin`.
- **Answers:** 201 with [ShopPerson](/docs/developers/rest/shapes#shopperson).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`AddShopPersonBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text | yes | At most 120 characters. |
| `role` | text |  | At most 120 characters. |
| `about` | text |  | At most 2000 characters. |
| `kind` | `founder`, `staff` |  |  |

```http
POST /api/v1/shop-people
{ "name": "Sam Rivera", "role": "Rental manager", "about": "Ten years on set.", "kind": "founder" }
```

201 Created

```json
{
  "id": 1,
  "name": "Sam Rivera",
  "role": "Rental manager",
  "about": "Ten years on set.",
  "kind": "founder"
}
```

## `POST /shop-people/{id}/remove`

Take somebody off the About page. 404 `not_installed` while the Storefront plugin isn’t installed.

- **Needs:** A key with `shop:manage`, or a person whose role allows `storefront.admin`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The person. |

```http
POST /api/v1/shop-people/1/remove
```

200 OK

```json
{ "message": "Removed." }
```

## `POST /shop-places`

Add a place to the shop’s Locations page. 404 `not_installed` while the Storefront plugin isn’t installed.

- **Needs:** A key with `shop:manage`, or a person whose role allows `storefront.admin`.
- **Answers:** 201 with [ShopPlace](/docs/developers/rest/shapes#shopplace).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`AddShopPlaceBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text |  | At most 120 characters. |
| `street` | text | yes | At most 120 characters. |
| `city` | text | yes | At most 120 characters. |
| `region` | text |  | At most 120 characters. |
| `postal` | text |  | At most 120 characters. |
| `country` | text |  | Two letters, like US. At most 2 characters. |
| `phone` | text |  | At most 120 characters. |
| `hours` | text |  | At most 1000 characters. |
| `lat` | anything |  | With `lng`, for the map. -90 to 90. |
| `lng` | anything |  | With `lat`. -180 to 180. |

```http
POST /api/v1/shop-places
{
  "name": "Harbor",
  "street": "12 Pier Road",
  "city": "Long Beach",
  "region": "CA",
  "postal": "90802",
  "country": "US",
  "lat": 33.7701,
  "lng": -118.1937
}
```

201 Created

```json
{
  "id": 1,
  "name": "Harbor",
  "street": "12 Pier Road",
  "city": "Long Beach",
  "region": "CA",
  "postal": "90802",
  "country": "US",
  "phone": "",
  "hours": "",
  "lat": 33.7701,
  "lng": -118.1937
}
```

## `POST /shop-places/{id}/remove`

Take a place off the Locations page. 404 `not_installed` while the Storefront plugin isn’t installed.

- **Needs:** A key with `shop:manage`, or a person whose role allows `storefront.admin`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The place. |

```http
POST /api/v1/shop-places/1/remove
```

200 OK

```json
{ "message": "Removed." }
```
