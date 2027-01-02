---
title: "The shop"
description: "Added by the Storefront plugin: what is on it, and for your own website a cart and an order."
sidebar_position: 14
---

Added by the Storefront plugin: what is on it, and for your own website a cart and an order.

## `GET /shop/products`

What is on the shop, with prices. From the Storefront plugin (404 while it isn’t installed). Packages first, then gear, in the shop’s order. With `from` and `to`, how many of each are free, for the shop’s pick-up and return times; days the shop can’t rent (closed, past, too long) are refused in words. A website key can read it too ([opencinecheck.com/docs/developers/shop-api](/docs/developers/shop-api)).

- **Needs:** A key with `catalog:read`, or a person signed in from an app.
- **Answers:** 200 with a list of [ShopProduct](/docs/developers/rest/shapes#shopproduct).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 100 (25 when left out). |
| `after` | whole number |  | How many to pass over: the last answer’s `next_after` reads the next page. |
| `kind` | `gear`, `kit`, `package` |  | gear, kit or package. |
| `key` | text |  | Only this one, like m12 (what a page about one thing needs). |
| `q` | text |  | Only those with these letters in their name, category or words. |
| `category` | text |  | Only this kind of gear, as `category` says it, or packages with some in them. Say it again for another: any of them will do. |
| `detail` | text |  | Only those that say this in a field customers can filter by: its key and the value, like f_mount:PL. Say it again for another; of one field any will do. |
| `min_cents` | whole number |  | Only those that cost at least this a day. |
| `max_cents` | whole number |  | Only those that cost at most this a day. |
| `only_free` | `true`, `false` |  | With `from` and `to`: only what is free then. |
| `sort` | `low`, `high` |  | By the price of a day, from low or from high. Left out: the shop’s order. |
| `from` | day |  | The pick-up day, like 2027-03-14. |
| `to` | day |  | The return day. |

```http
GET /api/v1/shop/products?limit=1&from=2026-12-14&to=2026-12-16
```

200 OK

```json
{
  "data": [
    {
      "key": "m4",
      "kind": "gear",
      "model_id": 4,
      "kit_model_id": null,
      "package_id": null,
      "name": "C-stand",
      "category": "Grip",
      "words": "A 40 inch C-stand with an arm and a grip head.",
      "includes": [],
      "day_cents": 1000,
      "currency": "USD",
      "free": 6,
      "is_free": true,
      "details": [],
      "pictures": [
        {
          "url": "https://gear.example.org/pictures/1-25687b675be17e09.jpg",
          "alt": "C-stand (sample picture, drawn)",
          "width": 960,
          "height": 720
        }
      ],
      "url": "https://gear.example.org/gear/m4-c-stand"
    }
  ],
  "next_after": 1
}
```

**With a website key**

```http
GET /api/v1/shop/products?kind=gear&limit=2&from=2026-12-16&to=2026-12-18
```

200 OK

```json
{
  "data": [
    {
      "key": "m4",
      "kind": "gear",
      "model_id": 4,
      "kit_model_id": null,
      "package_id": null,
      "name": "C-stand",
      "category": "Grip",
      "words": "A 40 inch C-stand with an arm and a grip head.",
      "includes": [],
      "day_cents": 1000,
      "currency": "USD",
      "free": 6,
      "is_free": true,
      "details": [],
      "pictures": [
        {
          "url": "https://gear.example.org/pictures/1-25687b675be17e09.jpg",
          "alt": "C-stand (sample picture, drawn)",
          "width": 960,
          "height": 720
        }
      ],
      "url": "https://gear.example.org/gear/m4-c-stand"
    },
    {
      "key": "m1",
      "kind": "gear",
      "model_id": 1,
      "kit_model_id": null,
      "package_id": null,
      "name": "Cinema camera body",
      "category": "Cameras",
      "words": "A cinema camera body with a top handle, a monitor and two media cards. Lenses and batteries are rented on their own.",
      "includes": [],
      "day_cents": 25000,
      "currency": "USD",
      "free": 3,
      "is_free": true,
      "details": [],
      "pictures": [
        {
          "url": "https://gear.example.org/pictures/2-9fe7a36a77ca7562.jpg",
          "alt": "Cinema camera body (sample picture, drawn)",
          "width": 960,
          "height": 720
        }
      ],
      "url": "https://gear.example.org/gear/m1-cinema-camera-body"
    }
  ],
  "next_after": 2
}
```

## `GET /shop/info`

The shop itself: its name, times, places and rules. With a website key ([opencinecheck.com/docs/developers/shop-api](/docs/developers/shop-api)). What a page needs before anything is chosen, and what the checkout will ask. 404 `not_installed` while the Storefront plugin isn’t installed.

- **Needs:** A [website key](/docs/developers/shop-api).
- **Answers:** 200 with [ShopInfo](/docs/developers/rest/shapes#shopinfo).
- **Refuses with:** 401, 403, 404, 429.

```http
GET /api/v1/shop/info
```

200 OK

```json
{
  "open": true,
  "name": "Example Rentals",
  "tagline": "",
  "about": "",
  "contact": "",
  "time_zone": "America/Los_Angeles",
  "today": "2026-12-10",
  "pickup_time": "10:00",
  "return_time": "16:00",
  "max_days": 30,
  "hours": [
    { "weekday": 1, "opens": "00:00", "closes": "23:59" },
    { "weekday": 2, "opens": "00:00", "closes": "23:59" }
  ],
  "places": [],
  "insurance": { "waiver_label": "Damage waiver", "waiver_percent": 0, "own_certificate": true },
  "deposit_percent": 25,
  "pay_online": true,
  "approval": false,
  "hold_minutes": 30,
  "sign_in": true,
  "pages": {
    "shop": "https://gear.example.org/gear",
    "cart": "https://gear.example.org/cart",
    "account": "https://gear.example.org/account"
  }
}
```

`hours` had 7; two are shown.

## `POST /shop/cart`

Start a cart. With a website key. Send dates and gear with it, or an empty object and fill it later. A cart keeps nothing from anybody else: gear is held only once an order is placed. 404 `not_installed` while the Storefront plugin isn’t installed.

- **Needs:** A [website key](/docs/developers/shop-api).
- **Answers:** 201 with [ShopCart](/docs/developers/rest/shapes#shopcart).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `x-session` (a header) | text |  | The customer’s session token, when they are signed in. |

The body (`NewShopCart`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `from` | day |  | Like 2027-03-14. |
| `to` | day |  | Like 2027-03-14. |
| `items` | list of object |  | What to change: how many of each there should be. 0 takes it out; what isn’t named stays. At most 30. |
| `items[].key` | text |  | A product’s `key`. |
| `items[].qty` | whole number |  | 0 to 999. |
| `again` | whole number |  | With `X-Session`: one of their own rentals, to start from its gear. |

```http
POST /api/v1/shop/cart
{ "from": "2026-12-16", "to": "2026-12-18", "items": [{ "key": "m4", "qty": 1 }] }
```

201 Created

```json
{
  "token": "4f0c91…",
  "from": "2026-12-16",
  "to": "2026-12-18",
  "items": [
    {
      "key": "m4",
      "name": "C-stand",
      "qty": 1,
      "includes": [],
      "free": 6,
      "enough": true,
      "day_cents": 1000,
      "amount_cents": 3000,
      "url": "https://gear.example.org/gear/m4-c-stand"
    }
  ],
  "gone": 0,
  "price": {
    "currency": "USD",
    "days": "3 days",
    "rental_cents": 3000,
    "waiver_cents": 0,
    "tax_cents": 0,
    "total_cents": 3000,
    "deposit_cents": 750,
    "later_cents": 2250
  },
  "price_with_waiver": {
    "currency": "USD",
    "days": "3 days",
    "rental_cents": 3000,
    "waiver_cents": 0,
    "tax_cents": 0,
    "total_cents": 3000,
    "deposit_cents": 750,
    "later_cents": 2250
  },
  "ready": true,
  "problem": null
}
```

## `GET /shop/cart`

What is in a cart, with prices. With a website key. Free counts and prices are worked out now, for its dates. 404 `not_installed` while the Storefront plugin isn’t installed.

- **Needs:** A [website key](/docs/developers/shop-api).
- **Answers:** 200 with [ShopCart](/docs/developers/rest/shapes#shopcart).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `x-cart` (a header) | text | yes | The cart’s token. |

```http
GET /api/v1/shop/cart
x-cart: 4f0c91…
```

200 OK

```json
{
  "from": "2026-12-16",
  "to": "2026-12-18",
  "items": [
    {
      "key": "m1",
      "name": "Cinema camera body",
      "qty": 1,
      "includes": [],
      "free": 3,
      "enough": true,
      "day_cents": 25000,
      "amount_cents": 75000,
      "url": "https://gear.example.org/gear/m1-cinema-camera-body"
    },
    {
      "key": "m4",
      "name": "C-stand",
      "qty": 1,
      "includes": [],
      "free": 6,
      "enough": true,
      "day_cents": 1000,
      "amount_cents": 3000,
      "url": "https://gear.example.org/gear/m4-c-stand"
    }
  ],
  "gone": 0,
  "price": {
    "currency": "USD",
    "days": "3 days",
    "rental_cents": 78000,
    "waiver_cents": 0,
    "tax_cents": 0,
    "total_cents": 78000,
    "deposit_cents": 19500,
    "later_cents": 58500
  },
  "price_with_waiver": {
    "currency": "USD",
    "days": "3 days",
    "rental_cents": 78000,
    "waiver_cents": 0,
    "tax_cents": 0,
    "total_cents": 78000,
    "deposit_cents": 19500,
    "later_cents": 58500
  },
  "ready": true,
  "problem": null
}
```

## `PATCH /shop/cart`

Change a cart’s dates or gear. With a website key. All of it is done or none: a refusal (not enough free, a day the shop is closed) changes nothing and says why. 404 `not_installed` while the Storefront plugin isn’t installed.

- **Needs:** A [website key](/docs/developers/shop-api).
- **Answers:** 200 with [ShopCart](/docs/developers/rest/shapes#shopcart).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `x-cart` (a header) | text | yes | The cart’s token. |

The body (`ShopCartChange`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `from` | day |  | Like 2027-03-14. |
| `to` | day |  | Like 2027-03-14. |
| `items` | list of object |  | What to change: how many of each there should be. 0 takes it out; what isn’t named stays. At most 30. |
| `items[].key` | text |  | A product’s `key`. |
| `items[].qty` | whole number |  | 0 to 999. |

```http
PATCH /api/v1/shop/cart
x-cart: 4f0c91…

{ "items": [{ "key": "m1", "qty": 1 }] }
```

200 OK

```json
{
  "from": "2026-12-16",
  "to": "2026-12-18",
  "items": [
    {
      "key": "m1",
      "name": "Cinema camera body",
      "qty": 1,
      "includes": [],
      "free": 3,
      "enough": true,
      "day_cents": 25000,
      "amount_cents": 75000,
      "url": "https://gear.example.org/gear/m1-cinema-camera-body"
    },
    {
      "key": "m4",
      "name": "C-stand",
      "qty": 1,
      "includes": [],
      "free": 6,
      "enough": true,
      "day_cents": 1000,
      "amount_cents": 3000,
      "url": "https://gear.example.org/gear/m4-c-stand"
    }
  ],
  "gone": 0,
  "price": {
    "currency": "USD",
    "days": "3 days",
    "rental_cents": 78000,
    "waiver_cents": 0,
    "tax_cents": 0,
    "total_cents": 78000,
    "deposit_cents": 19500,
    "later_cents": 58500
  },
  "price_with_waiver": {
    "currency": "USD",
    "days": "3 days",
    "rental_cents": 78000,
    "waiver_cents": 0,
    "tax_cents": 0,
    "total_cents": 78000,
    "deposit_cents": 19500,
    "later_cents": 58500
  },
  "ready": true,
  "problem": null
}
```

## `POST /shop/checkout`

Place the order. With a website key. The gear, its prices and what is free are checked again. Somebody new with a deposit to pay online is booked at once, and the gear is kept while they pay on `pay_url`. Without a deposit to pay, and for an address already on file, we email a link first and nothing is booked until it is opened; with no email set up, staff decide. Signed in (`X-Session`), it is booked at once and `name`, `email` and `phone` may be left out. 429 when there were too many orders, or too many unpaid ones, from one person or network. Sending it again after it went through answers the same order. 404 `not_installed` while the Storefront plugin isn’t installed.

- **Needs:** A [website key](/docs/developers/shop-api).
- **Answers:** 201 with [ShopPlaced](/docs/developers/rest/shapes#shopplaced).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `x-cart` (a header) | text | yes | The cart’s token. |
| `x-session` (a header) | text |  | The customer’s session token, when they are signed in. |

The body (`ShopCheckout`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text |  | At most 120 characters. |
| `email` | text |  | At most 120 characters. |
| `phone` | text |  | At most 40 characters. |
| `company` | text |  | At most 80 characters. |
| `insurance` | `waiver`, `own` | yes | The damage waiver, or their own certificate. |
| `certificate` | object |  | With `insurance` own: the customer’s certificate of insurance. |
| `certificate.insurer` | text |  |  |
| `certificate.policy` | text |  |  |
| `certificate.coverage` | text |  | What it covers, like 1,000,000. |
| `certificate.expires` | day |  | Like 2027-03-14. |
| `certificate.file_name` | text |  |  |
| `certificate.file_base64` | text |  | A PDF, JPEG or PNG of up to 3 MB, as base64. |
| `return_to` | text |  | A page on your site for the emailed link, when the order has to be confirmed first: it opens with `?confirm=` and a code for `POST /shop/confirm`. Left out: the link opens the shop’s own page. |

```http
POST /api/v1/shop/checkout
x-cart: 4f0c91…

{
  "name": "Rosa Lind",
  "email": "rosa@northlight.example",
  "phone": "555-0177",
  "company": "Northlight",
  "insurance": "waiver",
  "return_to": "https://www.example.org/order"
}
```

201 Created

```json
{
  "state": "placed",
  "message": "The order is placed.",
  "order_token": "4f0c91…",
  "order": {
    "number": 18,
    "state": "confirmed",
    "pickup_at": "2026-12-16T18:00:00.000Z",
    "return_at": "2026-12-19T00:00:00.000Z",
    "items": [
      { "name": "Cinema camera body", "qty": 1, "includes": [] },
      { "name": "C-stand", "qty": 1, "includes": [] }
    ],
    "insurance": "Damage waiver",
    "invoice": {
      "number": "INV-2026-0004",
      "status": "open",
      "currency": "USD",
      "rental_cents": 78000,
      "tax_cents": 0,
      "total_cents": 78000,
      "deposit_cents": 19500,
      "paid_cents": 0,
      "owed_cents": 78000
    },
    "pay_url": "https://gear.example.org/pub/pricing/invoice/4f0c91…",
    "pay_by": "2026-12-10T17:30:00.000Z",
    "contact": ""
  }
}
```

**For an address already on file**

```http
POST /api/v1/shop/checkout
x-cart: 4f0c91…

{
  "name": "Ada Park",
  "email": "ada@example.org",
  "phone": "555-0142",
  "insurance": "waiver",
  "return_to": "https://www.example.org/order"
}
```

201 Created

```json
{
  "state": "check_email",
  "message": "We emailed you a link. Open it to book: nothing is booked until then.",
  "order_token": null,
  "order": null
}
```

## `POST /shop/confirm`

Confirm an order from the emailed link. With a website key. The link in the email opened your `return_to` page with `confirm` in its address. Send it when the customer presses a button: some mail programs open links by themselves. It works once, for a day. 404 `not_installed` while the Storefront plugin isn’t installed.

- **Needs:** A [website key](/docs/developers/shop-api).
- **Answers:** 201 with [ShopPlaced](/docs/developers/rest/shapes#shopplaced).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`ShopConfirm`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `code` | text | yes | From the address the emailed link opened (`confirm`). |

```http
POST /api/v1/shop/confirm
{ "code": "4f0c91…" }
```

201 Created

```json
{
  "state": "placed",
  "message": "The order is placed.",
  "order_token": "4f0c91…",
  "order": {
    "number": 19,
    "state": "confirmed",
    "pickup_at": "2026-12-22T18:00:00.000Z",
    "return_at": "2026-12-24T00:00:00.000Z",
    "items": [{ "name": "C-stand", "qty": 1, "includes": [] }],
    "insurance": "Damage waiver",
    "invoice": {
      "number": "INV-2026-0005",
      "status": "open",
      "currency": "USD",
      "rental_cents": 2000,
      "tax_cents": 0,
      "total_cents": 2000,
      "deposit_cents": 500,
      "paid_cents": 0,
      "owed_cents": 2000
    },
    "pay_url": "https://gear.example.org/pub/pricing/invoice/4f0c91…",
    "pay_by": "2026-12-10T17:30:00.000Z",
    "contact": ""
  }
}
```

## `GET /shop/order`

How an order stands. With a website key. Ask again after somebody comes back from paying: an order is paid when the payment provider told us so, never because a page says it. 404 `not_installed` while the Storefront plugin isn’t installed.

- **Needs:** A [website key](/docs/developers/shop-api).
- **Answers:** 200 with [ShopOrder](/docs/developers/rest/shapes#shoporder).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `x-order` (a header) | text | yes | The order’s token. |

```http
GET /api/v1/shop/order
x-order: 4f0c91…
```

200 OK

```json
{
  "number": 18,
  "state": "confirmed",
  "pickup_at": "2026-12-16T18:00:00.000Z",
  "return_at": "2026-12-19T00:00:00.000Z",
  "items": [
    { "name": "Cinema camera body", "qty": 1, "includes": [] },
    { "name": "C-stand", "qty": 1, "includes": [] }
  ],
  "insurance": "Damage waiver",
  "invoice": {
    "number": "INV-2026-0004",
    "status": "open",
    "currency": "USD",
    "rental_cents": 78000,
    "tax_cents": 0,
    "total_cents": 78000,
    "deposit_cents": 19500,
    "paid_cents": 0,
    "owed_cents": 78000
  },
  "pay_url": "https://gear.example.org/pub/pricing/invoice/4f0c91…",
  "pay_by": "2026-12-10T17:30:00.000Z",
  "contact": ""
}
```
