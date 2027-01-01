---
title: "The waitlist"
description: "Added by the Waitlist plugin: who waits for gear that isn’t free."
sidebar_position: 51
---

Added by the Waitlist plugin: who waits for gear that isn’t free.

## `GET /waitlist`

Who waits for gear. From the Waitlist plugin (404 while it isn’t installed). In the order they joined.

- **Needs:** A key with `waitlist:read`, or a person whose role allows `waitlist.use`.
- **Answers:** 200 with a list of [WaitlistEntry](/docs/developers/rest/shapes#waitlistentry).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `status` | `open`, `free_now`, `booking`, `booked`, `expired`, `removed` |  | Only these. Left out: every entry, closed ones too. |
| `borrower_id` | whole number |  | Only this person’s. |

```http
GET /api/v1/waitlist?status=open
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "borrower_id": 1,
      "model_id": 1,
      "option_id": null,
      "kit_model_id": null,
      "gear": "Cinema camera body",
      "qty": 1,
      "from": "2027-01-08T21:00:00.000Z",
      "to": "2027-01-09T21:00:00.000Z",
      "status": "open",
      "joined_themselves": false,
      "created_at": "2026-12-10T17:00:00.000Z",
      "freed_at": null,
      "turn_ends": null,
      "booking_id": null
    }
  ],
  "next_after": null
}
```

## `POST /waitlist`

Put somebody on the waitlist. Once enough is free for the times, the entry says so and they are emailed (by the plugin’s own email, when it is on). Nothing is booked by itself. 404 `not_installed` while the Waitlist plugin isn’t installed.

- **Needs:** A key with `waitlist:write`, or a person whose role allows `waitlist.use`.
- **Answers:** 201 with [WaitlistEntry](/docs/developers/rest/shapes#waitlistentry).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`WaitlistNew`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `borrower_id` | whole number | yes |  |
| `model_id` | whole number |  | A model (or give kit_model_id). |
| `option_id` | whole number |  | One option of the model; left out for any. |
| `kit_model_id` | whole number |  | A kit model (or give model_id). |
| `qty` | whole number |  | 1 to 99. |
| `from` | time | yes |  |
| `to` | time | yes |  |

```http
POST /api/v1/waitlist
{
  "borrower_id": 1,
  "model_id": 1,
  "qty": 1,
  "from": "2027-01-08T21:00:00.000Z",
  "to": "2027-01-09T21:00:00.000Z"
}
```

201 Created

```json
{
  "id": 1,
  "borrower_id": 1,
  "model_id": 1,
  "option_id": null,
  "kit_model_id": null,
  "gear": "Cinema camera body",
  "qty": 1,
  "from": "2027-01-08T21:00:00.000Z",
  "to": "2027-01-09T21:00:00.000Z",
  "status": "open",
  "joined_themselves": false,
  "created_at": "2026-12-10T17:00:00.000Z",
  "freed_at": null,
  "turn_ends": null,
  "booking_id": null
}
```

**Somebody else**

```http
POST /api/v1/waitlist
{
  "borrower_id": 1,
  "model_id": 1,
  "qty": 2,
  "from": "2027-01-08T21:00:00.000Z",
  "to": "2027-01-09T21:00:00.000Z"
}
```

201 Created

```json
{
  "id": 2,
  "borrower_id": 1,
  "model_id": 1,
  "option_id": null,
  "kit_model_id": null,
  "gear": "Cinema camera body",
  "qty": 2,
  "from": "2027-01-08T21:00:00.000Z",
  "to": "2027-01-09T21:00:00.000Z",
  "status": "open",
  "joined_themselves": false,
  "created_at": "2026-12-10T17:00:00.000Z",
  "freed_at": null,
  "turn_ends": null,
  "booking_id": null
}
```

## `POST /waitlist/{id}/book`

Book what somebody waits for. By the same rules as any booking (409 and why, when one says no). The answer has the booking’s id. 404 `not_installed` while the Waitlist plugin isn’t installed.

- **Needs:** A key with `waitlist:write`, or a person whose role allows `waitlist.use`.
- **Answers:** 200 with [WaitlistEntry](/docs/developers/rest/shapes#waitlistentry).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The entry: the `id` from the list. |

```http
POST /api/v1/waitlist/1/book
```

200 OK

```json
{
  "id": 1,
  "borrower_id": 1,
  "model_id": 1,
  "option_id": null,
  "kit_model_id": null,
  "gear": "Cinema camera body",
  "qty": 1,
  "from": "2027-01-08T21:00:00.000Z",
  "to": "2027-01-09T21:00:00.000Z",
  "status": "booked",
  "joined_themselves": false,
  "created_at": "2026-12-10T17:00:00.000Z",
  "freed_at": null,
  "turn_ends": null,
  "booking_id": 6
}
```

**Booked already**

```http
POST /api/v1/waitlist/1/book
```

409 Conflict

```json
{ "error": { "code": "refused", "message": "That entry isn’t waiting any more." } }
```

## `POST /waitlist/{id}/remove`

Take somebody off the waitlist. 404 `not_installed` while the Waitlist plugin isn’t installed.

- **Needs:** A key with `waitlist:write`, or a person whose role allows `waitlist.use`.
- **Answers:** 200 with [WaitlistEntry](/docs/developers/rest/shapes#waitlistentry).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The entry: the `id` from the list. |

```http
POST /api/v1/waitlist/2/remove
```

200 OK

```json
{
  "id": 2,
  "borrower_id": 1,
  "model_id": 1,
  "option_id": null,
  "kit_model_id": null,
  "gear": "Cinema camera body",
  "qty": 2,
  "from": "2027-01-08T21:00:00.000Z",
  "to": "2027-01-09T21:00:00.000Z",
  "status": "removed",
  "joined_themselves": false,
  "created_at": "2026-12-10T17:00:00.000Z",
  "freed_at": null,
  "turn_ends": null,
  "booking_id": null
}
```
