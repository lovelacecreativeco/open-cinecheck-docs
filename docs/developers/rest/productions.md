---
title: "Productions"
description: "Added by the Productions plugin."
sidebar_position: 43
---

Added by the Productions plugin.

## `GET /productions`

List productions. 404 `not_installed` while the Productions plugin isn’t installed.

- **Needs:** A key with `productions:read`, or a person whose role allows `productions.use`.
- **Answers:** 200 with a list of [Production](/docs/developers/rest/shapes#production).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `status` | `submitted`, `approved`, `returned`, `withdrawn` |  | Only these. |

```http
GET /api/v1/productions
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "title": "Harbor lights",
      "number": null,
      "borrower_id": 2,
      "starts_on": "2026-12-20",
      "ends_on": "2026-12-22",
      "status": "submitted",
      "note": "",
      "created_at": "2026-12-10T17:00:00.000Z",
      "decided_at": null
    }
  ],
  "next_after": null
}
```

## `GET /productions/{id}`

One production. 404 `not_installed` while the Productions plugin isn’t installed.

- **Needs:** A key with `productions:read`, or a person whose role allows `productions.use`.
- **Answers:** 200 with [Production](/docs/developers/rest/shapes#production).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The production. |

```http
GET /api/v1/productions/1
```

200 OK

```json
{
  "id": 1,
  "title": "Harbor lights",
  "number": null,
  "borrower_id": 2,
  "starts_on": "2026-12-20",
  "ends_on": "2026-12-22",
  "status": "submitted",
  "note": "",
  "created_at": "2026-12-10T17:00:00.000Z",
  "decided_at": null
}
```

## `POST /productions/{id}/approve`

Approve a production. One with answers that need a look is approved on its page. 404 `not_installed` while the Productions plugin isn’t installed.

- **Needs:** A key with `productions:write`, or a person whose role allows `productions.use`.
- **Answers:** 200 with [Production](/docs/developers/rest/shapes#production).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The production. |

**Refused, because a key can’t decide**

```http
POST /api/v1/productions/1/approve
```

409 Conflict

```json
{ "error": { "code": "refused", "message": "Only someone who approves productions can do that." } }
```

```http
POST /api/v1/productions/1/approve
```

200 OK

```json
{
  "id": 1,
  "title": "Harbor lights",
  "number": "P-26-4821",
  "borrower_id": 2,
  "starts_on": "2026-12-20",
  "ends_on": "2026-12-22",
  "status": "approved",
  "note": "",
  "created_at": "2026-12-10T17:00:00.000Z",
  "decided_at": "2026-12-10T17:00:00.000Z"
}
```

## `POST /productions/{id}/send-back`

Send a production back. 404 `not_installed` while the Productions plugin isn’t installed.

- **Needs:** A key with `productions:write`, or a person whose role allows `productions.use`.
- **Answers:** 200 with [Production](/docs/developers/rest/shapes#production).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The production. |

The body (`SendProductionBackBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `note` | text | yes | What needs changing. At most 1000 characters. |

```http
POST /api/v1/productions/1/send-back
{ "note": "Add the second location." }
```

200 OK

```json
{
  "id": 1,
  "title": "Harbor lights",
  "number": null,
  "borrower_id": 2,
  "starts_on": "2026-12-20",
  "ends_on": "2026-12-22",
  "status": "returned",
  "note": "Add the second location.",
  "created_at": "2026-12-10T17:00:00.000Z",
  "decided_at": "2026-12-10T17:00:00.000Z"
}
```
