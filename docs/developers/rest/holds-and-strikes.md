---
title: "Holds and strikes"
description: "Added by the Holds, strikes and no-shows plugin: who can’t book, and until when."
sidebar_position: 23
---

Added by the Holds, strikes and no-shows plugin: who can’t book, and until when.

## `GET /holds`

List holds. Those that ended or were lifted too. 404 `not_installed` while the Holds, strikes and no-shows plugin isn’t installed.

- **Needs:** A key with `holds:read`, or a person whose role allows `holds.use`.
- **Answers:** 200 with a list of [Hold](/docs/developers/rest/shapes#hold).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `borrower_id` | whole number |  | Only this borrower’s. |

```http
GET /api/v1/holds?borrower_id=2
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "borrower_id": 2,
      "until": "2026-12-13T08:00:00.000Z",
      "note": "Two late returns this month.",
      "automatic": false,
      "created_at": "2026-12-10T17:00:00.000Z",
      "lifted_at": null
    }
  ],
  "next_after": null
}
```

## `GET /holds/{id}`

One hold. 404 `not_installed` while the Holds, strikes and no-shows plugin isn’t installed.

- **Needs:** A key with `holds:read`, or a person whose role allows `holds.use`.
- **Answers:** 200 with [Hold](/docs/developers/rest/shapes#hold).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The hold. |

```http
GET /api/v1/holds/1
```

200 OK

```json
{
  "id": 1,
  "borrower_id": 2,
  "until": "2026-12-13T08:00:00.000Z",
  "note": "Two late returns this month.",
  "automatic": false,
  "created_at": "2026-12-10T17:00:00.000Z",
  "lifted_at": null
}
```

## `GET /strikes`

List strikes. 404 `not_installed` while the Holds, strikes and no-shows plugin isn’t installed.

- **Needs:** A key with `holds:read`, or a person whose role allows `holds.use`.
- **Answers:** 200 with a list of [Strike](/docs/developers/rest/shapes#strike).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `borrower_id` | whole number |  | Only this borrower’s. |

```http
GET /api/v1/strikes
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "borrower_id": 2,
      "booking_id": null,
      "kind": "manual",
      "points": 1,
      "at": "2026-12-10T17:00:00.000Z",
      "removed_at": null
    }
  ],
  "next_after": null
}
```

## `POST /holds`

Put somebody on hold. 404 `not_installed` while the Holds, strikes and no-shows plugin isn’t installed.

- **Needs:** A key with `holds:manage`, or a person whose role allows `holds.admin`.
- **Answers:** 201 with [Hold](/docs/developers/rest/shapes#hold).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`PlaceHoldBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `borrower_id` | whole number | yes |  |
| `until` | day |  | The day it ends. Left out: until it is lifted. |
| `note` | text |  | Why. Staff only. At most 1000 characters. |

```http
POST /api/v1/holds
{ "borrower_id": 2, "until": "2026-12-13", "note": "Two late returns this month." }
```

201 Created

```json
{
  "id": 1,
  "borrower_id": 2,
  "until": "2026-12-13T08:00:00.000Z",
  "note": "Two late returns this month.",
  "automatic": false,
  "created_at": "2026-12-10T17:00:00.000Z",
  "lifted_at": null
}
```

## `POST /holds/{id}/lift`

Lift a hold. 404 `not_installed` while the Holds, strikes and no-shows plugin isn’t installed.

- **Needs:** A key with `holds:manage`, or a person whose role allows `holds.admin`.
- **Answers:** 200 with [Hold](/docs/developers/rest/shapes#hold).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The hold. |

```http
POST /api/v1/holds/1/lift
```

200 OK

```json
{
  "id": 1,
  "borrower_id": 2,
  "until": "2026-12-13T08:00:00.000Z",
  "note": "Two late returns this month.",
  "automatic": false,
  "created_at": "2026-12-10T17:00:00.000Z",
  "lifted_at": "2026-12-10T17:00:00.000Z"
}
```

## `POST /strikes`

Add a strike. 404 `not_installed` while the Holds, strikes and no-shows plugin isn’t installed.

- **Needs:** A key with `holds:manage`, or a person whose role allows `holds.admin`.
- **Answers:** 201 with [Strike](/docs/developers/rest/shapes#strike).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`AddStrikeBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `borrower_id` | whole number | yes |  |
| `points` | whole number | yes | 1 to 10. |

```http
POST /api/v1/strikes
{ "borrower_id": 2, "points": 1 }
```

201 Created

```json
{
  "id": 1,
  "borrower_id": 2,
  "booking_id": null,
  "kind": "manual",
  "points": 1,
  "at": "2026-12-10T17:00:00.000Z",
  "removed_at": null
}
```

## `POST /strikes/{id}/remove`

Remove a strike. A hold it led to is lifted. 404 `not_installed` while the Holds, strikes and no-shows plugin isn’t installed.

- **Needs:** A key with `holds:manage`, or a person whose role allows `holds.admin`.
- **Answers:** 200 with [Strike](/docs/developers/rest/shapes#strike).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The strike. |

```http
POST /api/v1/strikes/1/remove
```

200 OK

```json
{
  "id": 1,
  "borrower_id": 2,
  "booking_id": null,
  "kind": "manual",
  "points": 1,
  "at": "2026-12-10T17:00:00.000Z",
  "removed_at": "2026-12-10T17:00:00.000Z"
}
```
