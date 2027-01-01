---
title: "A visitor signs in"
description: "Added by the Customer portal plugin, for your own website: a customer signs in and looks after their rentals."
sidebar_position: 12
---

Added by the Customer portal plugin, for your own website: a customer signs in and looks after their rentals.

## `POST /shop/sign-in`

Email a customer a sign-in link. With a website key ([opencinecheck.com/docs/developers/shop-api](/docs/developers/shop-api)). The link opens `return_to` with `code` in its address, works once and for 15 minutes. The answer is the same whoever asks. 429 after ten an hour from one network. 404 `not_installed` while the Customer portal plugin isn’t installed.

- **Needs:** A [website key](/docs/developers/shop-api).
- **Answers:** 200 with [ShopSignInSent](/docs/developers/rest/shapes#shopsigninsent).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`ShopSignIn`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `email` | text | yes |  |
| `return_to` | text | yes | A page on a site the website key is for. The emailed link opens it with `?code=` in its address. |

```http
POST /api/v1/shop/sign-in
{ "email": "ada@example.org", "return_to": "https://www.example.org/account" }
```

200 OK

```json
{
  "sent": true,
  "message": "If that address belongs to one of our customers, we have emailed a sign-in link to it. The link works once, for 15 minutes. Check your spam folder if it doesn’t arrive in a few minutes."
}
```

## `POST /shop/session`

Sign in with the code from the link. With a website key for the site the link opened. Send the code when the customer presses a button: some mail programs open links by themselves. The session lasts 30 days, on that site only. 404 `not_installed` while the Customer portal plugin isn’t installed.

- **Needs:** A [website key](/docs/developers/shop-api).
- **Answers:** 201 with [ShopSession](/docs/developers/rest/shapes#shopsession).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`ShopCode`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `code` | text | yes |  |

```http
POST /api/v1/shop/session
{ "code": "4f0c91…" }
```

201 Created

```json
{
  "token": "4f0c91…",
  "expires_at": "2027-01-09T17:00:00.000Z",
  "me": {
    "name": "Ada Park",
    "email": "ada@example.org",
    "phone": "555-0142",
    "company": null,
    "hold": null,
    "steps": [{ "label": "Get Drone pilot", "text": "Ask us how.", "for": "Gear that needs training" }]
  }
}
```

## `DELETE /shop/session`

Sign out. 404 `not_installed` while the Customer portal plugin isn’t installed.

- **Needs:** A [website key](/docs/developers/shop-api).
- **Answers:** 200 with [ShopDone](/docs/developers/rest/shapes#shopdone).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `x-session` (a header) | text | yes | The customer’s session token, when they are signed in. |

```http
DELETE /api/v1/shop/session
x-session: 4f0c91…
```

200 OK

```json
{ "done": true, "message": "You are signed out." }
```

## `GET /shop/me`

Who is signed in. Their details, whether something keeps them from booking, and what they still have to do first. 404 `not_installed` while the Customer portal plugin isn’t installed.

- **Needs:** A [website key](/docs/developers/shop-api).
- **Answers:** 200 with [ShopMe](/docs/developers/rest/shapes#shopme).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `x-session` (a header) | text | yes | The customer’s session token, when they are signed in. |

```http
GET /api/v1/shop/me
x-session: 4f0c91…
```

200 OK

```json
{
  "name": "Ada Park",
  "email": "ada@example.org",
  "phone": "555-0142",
  "company": null,
  "hold": null,
  "steps": [{ "label": "Get Drone pilot", "text": "Ask us how.", "for": "Gear that needs training" }]
}
```

## `PATCH /shop/me`

Change their name or phone. 404 `not_installed` while the Customer portal plugin isn’t installed.

- **Needs:** A [website key](/docs/developers/shop-api).
- **Answers:** 200 with [ShopMe](/docs/developers/rest/shapes#shopme).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `x-session` (a header) | text | yes | The customer’s session token, when they are signed in. |

The body (`ShopMeChange`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text |  | At most 120 characters. |
| `phone` | text |  | At most 40 characters. |

```http
PATCH /api/v1/shop/me
x-session: 4f0c91…

{ "phone": "555-0143" }
```

200 OK

```json
{
  "name": "Ada Park",
  "email": "ada@example.org",
  "phone": "555-0143",
  "company": null,
  "hold": null,
  "steps": [{ "label": "Get Drone pilot", "text": "Ask us how.", "for": "Gear that needs training" }]
}
```

## `POST /shop/me/email`

Ask to use another email address. We email a link to the new address. Nothing changes until it is opened, on the shop’s own page. 404 `not_installed` while the Customer portal plugin isn’t installed.

- **Needs:** A [website key](/docs/developers/shop-api).
- **Answers:** 200 with [ShopDone](/docs/developers/rest/shapes#shopdone).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `x-session` (a header) | text | yes | The customer’s session token, when they are signed in. |

The body (`ShopNewEmail`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `email` | text | yes |  |

```http
POST /api/v1/shop/me/email
x-session: 4f0c91…

{ "email": "ada.park@example.org" }
```

200 OK

```json
{
  "done": true,
  "message": "We have emailed a link to ada.park@example.org. Press it within 15 minutes to start using that address. Until then we keep using ada@example.org."
}
```

## `GET /shop/me/rentals`

Their rentals. The newest 100 first. To book one again, start a cart with `again`. 404 `not_installed` while the Customer portal plugin isn’t installed.

- **Needs:** A [website key](/docs/developers/shop-api).
- **Answers:** 200 with [ShopRentals](/docs/developers/rest/shapes#shoprentals).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `x-session` (a header) | text | yes | The customer’s session token, when they are signed in. |

```http
GET /api/v1/shop/me/rentals
x-session: 4f0c91…
```

200 OK

```json
{
  "data": [
    {
      "id": 17,
      "state": "upcoming",
      "status": "Booked",
      "pickup_at": "2027-01-30T13:00:00.000Z",
      "return_at": "2027-01-31T17:00:00.000Z",
      "gear": [{ "name": "LED panel kit", "qty": 1 }],
      "booked_by": null,
      "more_time": { "asked_until": null, "answer": null }
    },
    {
      "id": 16,
      "state": "upcoming",
      "status": "Booked",
      "pickup_at": "2027-01-17T05:00:00.000Z",
      "return_at": "2027-01-18T05:00:00.000Z",
      "gear": [{ "name": "Sprinter", "qty": 1 }],
      "booked_by": null,
      "more_time": { "asked_until": null, "answer": null }
    }
  ]
}
```

`data` had 15; two are shown.

## `POST /shop/me/rentals/{id}/more-time`

Ask to keep a rental longer. Only an ask: nothing changes until staff say yes. Refused while the Customer portal’s “Let them ask for more time” is off. 404 `not_installed` while the Customer portal plugin isn’t installed.

- **Needs:** A [website key](/docs/developers/shop-api).
- **Answers:** 200 with [ShopDone](/docs/developers/rest/shapes#shopdone).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `x-session` (a header) | text | yes | The customer’s session token, when they are signed in. |
| `id` | whole number | yes | The rental: its `id` from their list. |

The body (`ShopAskTime`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `until` | time | yes |  |
| `why` | text |  | At most 300 characters. |

```http
POST /api/v1/shop/me/rentals/17/more-time
x-session: 4f0c91…

{ "until": "2027-02-01T17:00:00.000Z", "why": "The shoot runs a day over." }
```

200 OK

```json
{ "done": true, "message": "Asked. Bring it back by Sun, Jan 31, 2027, 9 AM unless we say yes." }
```

## `DELETE /shop/me/rentals/{id}/more-time`

Take back asking for more time. 404 `not_installed` while the Customer portal plugin isn’t installed.

- **Needs:** A [website key](/docs/developers/shop-api).
- **Answers:** 200 with [ShopDone](/docs/developers/rest/shapes#shopdone).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `x-session` (a header) | text | yes | The customer’s session token, when they are signed in. |
| `id` | whole number | yes | The rental: its `id` from their list. |

```http
DELETE /api/v1/shop/me/rentals/17/more-time
x-session: 4f0c91…
```

200 OK

```json
{ "done": true, "message": "Taken back. Nothing changes." }
```

## `GET /shop/me/documents`

Their invoices and quotes. With the Pricing plugin; empty without it. Paying happens on `pay_url`, our own page. 404 `not_installed` while the Customer portal plugin isn’t installed.

- **Needs:** A [website key](/docs/developers/shop-api).
- **Answers:** 200 with [ShopDocuments](/docs/developers/rest/shapes#shopdocuments).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `x-session` (a header) | text | yes | The customer’s session token, when they are signed in. |

```http
GET /api/v1/shop/me/documents
x-session: 4f0c91…
```

200 OK

```json
{
  "invoices": [
    {
      "id": 8,
      "number": "INV-2026-0005",
      "status": "open",
      "currency": "USD",
      "rental_id": 19,
      "issued_at": "2026-12-10T17:00:00.000Z",
      "due_on": "2026-12-24",
      "lines": [
        {
          "label": "C-stand: 2 days at $10.00 a day (booked Tue, Dec 22, 10 AM to Wed, Dec 23, 4 PM)",
          "qty": 1,
          "amount_cents": 2000
        }
      ],
      "subtotal_cents": 2000,
      "tax_cents": 0,
      "total_cents": 2000,
      "deposit_cents": 500,
      "paid_cents": 0,
      "owed_cents": 2000,
      "pay_url": "https://gear.example.org/pub/pricing/invoice/4f0c91…",
      "pdf_url": "https://gear.example.org/pub/pricing/files/invoice/4f0c91…"
    },
    {
      "id": 6,
      "number": "INV-2026-0003",
      "status": "void",
      "currency": "USD",
      "rental_id": 14,
      "issued_at": "2026-12-10T17:00:00.000Z",
      "due_on": "2026-12-24",
      "lines": [
        {
          "label": "LED panel kit: 1 day at $60.00 a day (booked Sat, Jan 9, 2027, 7 PM to Sun, Jan 10, 2027, 5 AM)",
          "qty": 1,
          "amount_cents": 6000
        }
      ],
      "subtotal_cents": 6000,
      "tax_cents": 0,
      "total_cents": 6000,
      "deposit_cents": 0,
      "paid_cents": 0,
      "owed_cents": 6000,
      "pay_url": null,
      "pdf_url": "https://gear.example.org/pub/pricing/files/invoice/4f0c91…"
    },
    {
      "id": 4,
      "number": "INV-2026-0002",
      "status": "open",
      "currency": "USD",
      "rental_id": 12,
      "issued_at": "2026-12-10T17:00:00.000Z",
      "due_on": "2026-12-24",
      "lines": [
        {
          "label": "LED panel kit: 1 day at $60.00 a day (booked Wed, Dec 23, 9 AM to Thu, Dec 24, 3 AM)",
          "qty": 1,
          "amount_cents": 6000
        }
      ],
      "subtotal_cents": 6000,
      "tax_cents": 0,
      "total_cents": 6000,
      "deposit_cents": 0,
      "paid_cents": 2000,
      "owed_cents": 4000,
      "pay_url": "https://gear.example.org/pub/pricing/invoice/4f0c91…",
      "pdf_url": "https://gear.example.org/pub/pricing/files/invoice/4f0c91…"
    }
  ],
  "quotes": [
    {
      "id": 2,
      "number": "Q-2026-0002",
      "state": "sent",
      "currency": "USD",
      "total_cents": 24000,
      "deposit_cents": 0,
      "valid_until": "2026-12-31",
      "page_url": "https://gear.example.org/pub/pricing/quote/4f0c91…",
      "pdf_url": "https://gear.example.org/pub/pricing/files/quote/4f0c91…"
    },
    {
      "id": 1,
      "number": "Q-2026-0001",
      "state": "accepted",
      "currency": "USD",
      "total_cents": 24000,
      "deposit_cents": 0,
      "valid_until": "2026-12-31",
      "page_url": "https://gear.example.org/pub/pricing/quote/4f0c91…",
      "pdf_url": "https://gear.example.org/pub/pricing/files/quote/4f0c91…"
    }
  ]
}
```

## `POST /shop/me/quotes/{id}/accept`

Accept a quote. 404 `not_installed` while the Customer portal plugin isn’t installed.

- **Needs:** A [website key](/docs/developers/shop-api).
- **Answers:** 200 with [ShopDone](/docs/developers/rest/shapes#shopdone).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `x-session` (a header) | text | yes | The customer’s session token, when they are signed in. |
| `id` | whole number | yes | The quote: its `id` from their documents. |

```http
POST /api/v1/shop/me/quotes/2/accept
x-session: 4f0c91…
```

200 OK

```json
{ "done": true, "message": "Accepted. Thank you: we’ll be in touch about what comes next." }
```

## `GET /shop/me/certificates`

Their certificates of insurance. With the Insurance plugin; empty without it. 404 `not_installed` while the Customer portal plugin isn’t installed.

- **Needs:** A [website key](/docs/developers/shop-api).
- **Answers:** 200 with [ShopCertificates](/docs/developers/rest/shapes#shopcertificates).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `x-session` (a header) | text | yes | The customer’s session token, when they are signed in. |

```http
GET /api/v1/shop/me/certificates
x-session: 4f0c91…
```

200 OK

```json
{
  "data": [
    {
      "id": 2,
      "insurer": "Coastal Mutual",
      "policy": "CM-20417",
      "coverage_cents": 100000000,
      "expires_on": "2027-10-06",
      "expired": false
    }
  ]
}
```

## `POST /shop/me/certificates`

Send a certificate of insurance. 404 `not_installed` while the Customer portal plugin isn’t installed.

- **Needs:** A [website key](/docs/developers/shop-api).
- **Answers:** 200 with [ShopDone](/docs/developers/rest/shapes#shopdone).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `x-session` (a header) | text | yes | The customer’s session token, when they are signed in. |

The body (`NewShopCertificate`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `insurer` | text | yes |  |
| `policy` | text | yes |  |
| `coverage` | text | yes | What it covers, like 1,000,000. |
| `expires` | day | yes |  |
| `file_name` | text |  |  |
| `file_base64` | text | yes | A PDF, JPEG or PNG of up to 3 MB, as base64. |

```http
POST /api/v1/shop/me/certificates
x-session: 4f0c91…

{
  "insurer": "Coastal Mutual",
  "policy": "CM-20417",
  "coverage": "1,000,000",
  "expires": "2027-10-06",
  "file_name": "certificate.pdf",
  "file_base64": "JVBERi0xLjcKJeLjz9MK…"
}
```

200 OK

```json
{ "done": true, "message": "Thank you. Your certificate is uploaded and is now on your account." }
```
