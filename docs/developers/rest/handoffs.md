---
title: "Handoffs"
description: "Added by the Equipment handoff plugin: a booking, or some of it, passed straight to somebody else."
sidebar_position: 24
---

Added by the Equipment handoff plugin: a booking, or some of it, passed straight to somebody else.

## `GET /handoffs`

List handoffs. 404 `not_installed` while the Equipment handoff plugin isn’t installed.

- **Needs:** A key with `handoff:read`, or a person whose role allows `handoff.use`.
- **Answers:** 200 with a list of [Handoff](/docs/developers/rest/shapes#handoff).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |

```http
GET /api/v1/handoffs
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "booking_id": 10,
      "from_borrower_id": 2,
      "to_borrower_id": 4,
      "planned_at": "2026-12-24T23:00:00.000Z",
      "note": "They meet at the loading dock.",
      "status": "pending",
      "new_booking_id": null,
      "created_at": "2026-12-10T17:00:00.000Z",
      "done_at": null,
      "codes": []
    }
  ],
  "next_after": null
}
```

## `GET /handoffs/{id}`

One handoff. 404 `not_installed` while the Equipment handoff plugin isn’t installed.

- **Needs:** A key with `handoff:read`, or a person whose role allows `handoff.use`.
- **Answers:** 200 with [Handoff](/docs/developers/rest/shapes#handoff).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The handoff. |

```http
GET /api/v1/handoffs/3
```

200 OK

```json
{
  "id": 3,
  "booking_id": 10,
  "from_borrower_id": 2,
  "to_borrower_id": 4,
  "planned_at": "2026-12-24T23:00:00.000Z",
  "note": "They meet at the loading dock.",
  "status": "done",
  "new_booking_id": null,
  "created_at": "2026-12-10T17:00:00.000Z",
  "done_at": "2026-12-10T17:00:00.000Z",
  "codes": []
}
```

## `POST /handoffs`

Ask to pass a booking on. All of it, or with `codes` only those pieces of what is out: they go on a booking of their own, due at the same time. 404 `not_installed` while the Equipment handoff plugin isn’t installed.

- **Needs:** A key with `handoff:write`, or a person whose role allows `handoff.use`.
- **Answers:** 201 with [Handoff](/docs/developers/rest/shapes#handoff).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`AskHandoffBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `booking_id` | whole number | yes |  |
| `to_borrower_id` | whole number | yes | Who takes it. |
| `planned_at` | time | yes | When they meet. |
| `note` | text |  | At most 300 characters. |
| `codes` | list of text |  | Labels of items and whole kits that are out on it. Left out: all of it. At most 100. |

```http
POST /api/v1/handoffs
{
  "booking_id": 10,
  "to_borrower_id": 4,
  "planned_at": "2026-12-24T23:00:00.000Z",
  "note": "They meet at the loading dock."
}
```

201 Created

```json
{
  "id": 1,
  "booking_id": 10,
  "from_borrower_id": 2,
  "to_borrower_id": 4,
  "planned_at": "2026-12-24T23:00:00.000Z",
  "note": "They meet at the loading dock.",
  "status": "pending",
  "new_booking_id": null,
  "created_at": "2026-12-10T17:00:00.000Z",
  "done_at": null,
  "codes": []
}
```

## `POST /handoffs/{id}/approve`

Approve a handoff. Not one you asked for yourself. 404 `not_installed` while the Equipment handoff plugin isn’t installed.

- **Needs:** A key with `handoff:manage`, or a person whose role allows `handoff.admin`.
- **Answers:** 200 with [Handoff](/docs/developers/rest/shapes#handoff).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The handoff. |

```http
POST /api/v1/handoffs/2/approve
```

200 OK

```json
{
  "id": 2,
  "booking_id": 10,
  "from_borrower_id": 2,
  "to_borrower_id": 4,
  "planned_at": "2026-12-24T23:00:00.000Z",
  "note": "They meet at the loading dock.",
  "status": "approved",
  "new_booking_id": null,
  "created_at": "2026-12-10T17:00:00.000Z",
  "done_at": null,
  "codes": []
}
```

## `POST /handoffs/{id}/deny`

Turn a handoff down. 404 `not_installed` while the Equipment handoff plugin isn’t installed.

- **Needs:** A key with `handoff:manage`, or a person whose role allows `handoff.admin`.
- **Answers:** 200 with [Handoff](/docs/developers/rest/shapes#handoff).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The handoff. |

```http
POST /api/v1/handoffs/1/deny
```

200 OK

```json
{
  "id": 1,
  "booking_id": 10,
  "from_borrower_id": 2,
  "to_borrower_id": 4,
  "planned_at": "2026-12-24T23:00:00.000Z",
  "note": "They meet at the loading dock.",
  "status": "denied",
  "new_booking_id": null,
  "created_at": "2026-12-10T17:00:00.000Z",
  "done_at": null,
  "codes": []
}
```

## `POST /handoffs/{id}/cancel`

Cancel a handoff. 404 `not_installed` while the Equipment handoff plugin isn’t installed.

- **Needs:** A key with `handoff:write`, or a person whose role allows `handoff.use`.
- **Answers:** 200 with [Handoff](/docs/developers/rest/shapes#handoff).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The handoff. |

```http
POST /api/v1/handoffs/2/cancel
```

200 OK

```json
{
  "id": 2,
  "booking_id": 10,
  "from_borrower_id": 2,
  "to_borrower_id": 4,
  "planned_at": "2026-12-24T23:00:00.000Z",
  "note": "They meet at the loading dock.",
  "status": "cancelled",
  "new_booking_id": null,
  "created_at": "2026-12-10T17:00:00.000Z",
  "done_at": null,
  "codes": []
}
```

## `POST /handoffs/{id}/hand-over`

Hand it over now. The booking, or the chosen pieces of it, is the new borrower’s from now on. Holds and signatures are asked first. 404 `not_installed` while the Equipment handoff plugin isn’t installed.

- **Needs:** A key with `handoff:write`, or a person whose role allows `handoff.use`.
- **Answers:** 200 with [Handoff](/docs/developers/rest/shapes#handoff).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | An approved handoff. |

```http
POST /api/v1/handoffs/3/hand-over
```

200 OK

```json
{
  "id": 3,
  "booking_id": 10,
  "from_borrower_id": 2,
  "to_borrower_id": 4,
  "planned_at": "2026-12-24T23:00:00.000Z",
  "note": "They meet at the loading dock.",
  "status": "done",
  "new_booking_id": null,
  "created_at": "2026-12-10T17:00:00.000Z",
  "done_at": "2026-12-10T17:00:00.000Z",
  "codes": []
}
```
