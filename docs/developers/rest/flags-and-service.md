---
title: "Flags and service"
description: "Added by the Maintenance flags plugin: what needs a look, and what was serviced."
sidebar_position: 3
---

Added by the Maintenance flags plugin: what needs a look, and what was serviced.

## `GET /services`

List what was serviced. Items’ services and repairs. A whole kit’s are on its page. 404 `not_installed` while the Maintenance flags plugin isn’t installed.

- **Needs:** A key with `service:read`, or a person whose role allows `maintenance.use`.
- **Answers:** 200 with a list of [Service](/docs/developers/rest/shapes#service).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `item_id` | whole number |  | Only this item’s. |

```http
GET /api/v1/services
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "item_id": 19,
      "kind": "repair",
      "note": "Repair ticket #1 (incident #2)",
      "at": "2026-12-10T17:00:00.000Z"
    },
    {
      "id": 2,
      "item_id": 20,
      "kind": "service",
      "note": "Fan cleaned.",
      "at": "2026-12-10T17:00:00.000Z"
    }
  ],
  "next_after": null
}
```

## `GET /gear-flags`

List flagged items. `id` is the item’s. 404 `not_installed` while the Maintenance flags plugin isn’t installed.

- **Needs:** A key with `service:read`, or a person whose role allows `maintenance.use`.
- **Answers:** 200 with a list of [GearFlag](/docs/developers/rest/shapes#gearflag).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |

```http
GET /api/v1/gear-flags
```

200 OK

```json
{
  "data": [
    {
      "id": 20,
      "note": "Fan is loud. Look at it before it goes out.",
      "flagged_at": "2026-12-10T17:00:00.000Z"
    }
  ],
  "next_after": null
}
```

## `POST /items/{id}/flag`

Flag an item. It can’t go out until the flag is cleared. 404 `not_installed` while the Maintenance flags plugin isn’t installed.

- **Needs:** A key with `service:write`, or a person whose role allows `maintenance.use`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The item. |

The body (`FlagItemBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `note` | text |  | Why. Staff only. At most 200 characters. |

```http
POST /api/v1/items/20/flag
{ "note": "Fan is loud. Look at it before it goes out." }
```

200 OK

```json
{ "message": "Flagged AA1020. It can’t go out until the flag is cleared." }
```

## `POST /items/{id}/flag/clear`

Clear an item’s flag. 404 `not_installed` while the Maintenance flags plugin isn’t installed.

- **Needs:** A key with `service:write`, or a person whose role allows `maintenance.use`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The item. |

```http
POST /api/v1/items/20/flag/clear
```

200 OK

```json
{ "message": "Flag cleared." }
```

## `POST /services`

Log a service or repair. On one item or one whole kit. Its count to the next service starts again. 404 `not_installed` while the Maintenance flags plugin isn’t installed.

- **Needs:** A key with `service:write`, or a person whose role allows `maintenance.use`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`LogServiceBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `item_id` | whole number |  |  |
| `kit_id` | whole number |  |  |
| `kind` | `service`, `repair` | yes |  |
| `note` | text |  | What was done. At most 300 characters. |

```http
POST /api/v1/services
{ "item_id": 20, "kind": "service", "note": "Fan cleaned." }
```

200 OK

```json
{ "message": "Logged a service on AA1020. Its count starts again." }
```

## `POST /service-intervals`

Set how often a model is serviced. By checkouts, days or both, whichever comes first. 404 `not_installed` while the Maintenance flags plugin isn’t installed.

- **Needs:** A key with `service:write`, or a person whose role allows `maintenance.use`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`SetServiceIntervalBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `model_id` | whole number |  |  |
| `kit_model_id` | whole number |  |  |
| `checkouts` | whole number |  | 1 to 1000. |
| `days` | whole number |  | 1 to 3650. |

```http
POST /api/v1/service-intervals
{ "model_id": 3, "checkouts": 20, "days": 180 }
```

200 OK

```json
{ "message": "Saved." }
```
