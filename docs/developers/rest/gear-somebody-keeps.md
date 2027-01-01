---
title: "Gear somebody keeps"
description: "Added by the Long loans plugin: gear kept for months, or with no end date."
sidebar_position: 56
---

Added by the Long loans plugin: gear kept for months, or with no end date.

## `GET /long-loans`

Loans with no end date, and long ones. From the Long loans plugin (404 while it isn’t installed). The one nobody has said anything about for longest comes first.

- **Needs:** A key with `long-loans:read`, or a person whose role allows `long-loans.use`.
- **Answers:** 200 with [LongLoans](/docs/developers/rest/shapes#longloans).
- **Refuses with:** 401, 403, 404, 429.

```http
GET /api/v1/long-loans
```

200 OK

```json
{
  "data": [
    {
      "booking_id": 7,
      "borrower_id": 2,
      "since": "2026-12-10T17:00:00.000Z",
      "return_at": null,
      "last_heard": "2026-12-10T17:00:00.000Z",
      "state": "fine",
      "needs_you": false,
      "asked_at": null
    }
  ]
}
```

## `POST /long-loans/{id}/seen`

Say the gear was seen. Whatever was open about it is settled, and the days count again from now. 404 `not_installed` while the Long loans plugin isn’t installed.

- **Needs:** A key with `long-loans:write`, or a person whose role allows `long-loans.use`.
- **Answers:** 200 with [LongLoan](/docs/developers/rest/shapes#longloan).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The booking. |

```http
POST /api/v1/long-loans/7/seen
```

200 OK

```json
{
  "booking_id": 7,
  "borrower_id": 2,
  "since": "2026-12-10T17:00:00.000Z",
  "return_at": null,
  "last_heard": "2026-12-10T17:00:00.000Z",
  "state": "fine",
  "needs_you": false,
  "asked_at": null
}
```

## `POST /long-loans/{id}/ask`

Ask now whether they still have it. The same email the plugin sends by itself; 409 when it can’t go or a question is open. 404 `not_installed` while the Long loans plugin isn’t installed.

- **Needs:** A key with `long-loans:write`, or a person whose role allows `long-loans.use`.
- **Answers:** 200 with [LongLoan](/docs/developers/rest/shapes#longloan).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The booking. |

**Refused, because its email is off**

```http
POST /api/v1/long-loans/7/ask
```

409 Conflict

```json
{
  "error": { "code": "refused", "message": "That email is off, or email isn’t set up (Settings → Email)." }
}
```

```http
POST /api/v1/long-loans/7/ask
```

200 OK

```json
{
  "booking_id": 7,
  "borrower_id": 2,
  "since": "2026-12-10T17:00:00.000Z",
  "return_at": null,
  "last_heard": "2026-12-10T17:00:00.000Z",
  "state": "asked",
  "needs_you": false,
  "asked_at": "2026-12-10T17:00:00.000Z"
}
```
