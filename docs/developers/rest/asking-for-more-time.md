---
title: "Asking for more time"
description: "Added by the Customer portal plugin: customers ask, you answer."
sidebar_position: 53
---

Added by the Customer portal plugin: customers ask, you answer.

## `GET /more-time`

Who asks for more time. Customers who asked to keep a rental longer, from the Customer portal (404 while it isn’t installed). Those waiting for an answer, the soonest due first; at most 100.

- **Needs:** A key with `more-time:read`, or a person whose role allows `portal.use`.
- **Answers:** 200 with [MoreTimeList](/docs/developers/rest/shapes#moretimelist).
- **Refuses with:** 401, 403, 404, 429.

```http
GET /api/v1/more-time
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "booking_id": 5,
      "borrower_id": 2,
      "return_at": "2026-12-28T09:00:00.000Z",
      "wanted_at": "2026-12-29T09:00:00.000Z",
      "note": "The shoot runs over",
      "status": "open",
      "until": null,
      "answer": "",
      "created_at": "2026-12-10T17:00:00.000Z",
      "decided_at": null
    }
  ]
}
```

## `POST /more-time/{id}/give`

Give somebody more time. Changes the return time by the same rules as the booking’s page (409 and why, when one says no). 404 `not_installed` while the Customer portal plugin isn’t installed.

- **Needs:** A key with `more-time:write`, or a person whose role allows `bookings`.
- **Answers:** 200 with [MoreTime](/docs/developers/rest/shapes#moretime).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The ask: the `id` from the list. |

The body (`MoreTimeYes`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `until` | time |  | Another time than the one asked for. |

```http
POST /api/v1/more-time/1/give
```

200 OK

```json
{
  "id": 1,
  "booking_id": 5,
  "borrower_id": 2,
  "return_at": "2026-12-29T09:00:00.000Z",
  "wanted_at": "2026-12-29T09:00:00.000Z",
  "note": "The shoot runs over",
  "status": "given",
  "until": "2026-12-29T09:00:00.000Z",
  "answer": "",
  "created_at": "2026-12-10T17:00:00.000Z",
  "decided_at": "2026-12-10T17:00:00.000Z"
}
```

**Answered already**

```http
POST /api/v1/more-time/1/give
```

409 Conflict

```json
{ "error": { "code": "refused", "message": "It was answered already, or taken back." } }
```

## `POST /more-time/{id}/refuse`

Say no to more time. 404 `not_installed` while the Customer portal plugin isn’t installed.

- **Needs:** A key with `more-time:write`, or a person whose role allows `bookings`.
- **Answers:** 200 with [MoreTime](/docs/developers/rest/shapes#moretime).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The ask: the `id` from the list. |

The body (`MoreTimeNo`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `answer` | text |  | Why. The customer reads it. At most 300 characters. |

```http
POST /api/v1/more-time/2/refuse
{ "answer": "Somebody else needs it that day." }
```

200 OK

```json
{
  "id": 2,
  "booking_id": 5,
  "borrower_id": 2,
  "return_at": "2026-12-29T09:00:00.000Z",
  "wanted_at": "2026-12-30T09:00:00.000Z",
  "note": "The shoot runs over",
  "status": "refused",
  "until": null,
  "answer": "Somebody else needs it that day.",
  "created_at": "2026-12-10T17:00:00.000Z",
  "decided_at": "2026-12-10T17:00:00.000Z"
}
```
