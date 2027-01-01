---
title: "Deals"
description: "Added by the CRM plugin: work somebody may give, through your own stages to won or lost."
sidebar_position: 28
---

Added by the CRM plugin: work somebody may give, through your own stages to won or lost.

## `GET /deals`

List deals. 404 `not_installed` while the CRM plugin isn’t installed.

- **Needs:** A key with `crm:read`, or a person whose role allows `crm.use`.
- **Answers:** 200 with a list of [Deal](/docs/developers/rest/shapes#deal).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `q` | text |  | Letters in the name. |
| `state` | `open`, `won`, `lost` |  | Only these. |
| `stage_id` | whole number |  | Only in this stage. |
| `company_id` | whole number |  | Only of this company. |
| `contact_id` | whole number |  | Only with this person. |
| `owner_id` | whole number |  | Only those this member of staff looks after. |

```http
GET /api/v1/deals?state=open
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "name": "Spring series, two weeks",
      "stage_id": 3,
      "stage": "Quote sent",
      "state": "open",
      "value_cents": 520000,
      "close_on": "2026-12-31",
      "company_id": 2,
      "contact_id": 2,
      "owner_id": null,
      "booking_id": null,
      "notes": "",
      "lost_reason": "",
      "stage_at": "2026-12-10T17:00:00.000Z",
      "closed_at": null,
      "created_at": "2026-12-10T17:00:00.000Z",
      "updated_at": "2026-12-10T17:00:00.000Z"
    }
  ],
  "next_after": null
}
```

## `GET /deals/{id}`

One deal. 404 `not_installed` while the CRM plugin isn’t installed.

- **Needs:** A key with `crm:read`, or a person whose role allows `crm.use`.
- **Answers:** 200 with [Deal](/docs/developers/rest/shapes#deal).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The deal. |

```http
GET /api/v1/deals/1
```

200 OK

```json
{
  "id": 1,
  "name": "Spring series, two weeks",
  "stage_id": 3,
  "stage": "Quote sent",
  "state": "open",
  "value_cents": 520000,
  "close_on": "2026-12-31",
  "company_id": 2,
  "contact_id": 2,
  "owner_id": null,
  "booking_id": null,
  "notes": "",
  "lost_reason": "",
  "stage_at": "2026-12-10T17:00:00.000Z",
  "closed_at": null,
  "created_at": "2026-12-10T17:00:00.000Z",
  "updated_at": "2026-12-10T17:00:00.000Z"
}
```

## `GET /deal-notes`

List notes about deals. 404 `not_installed` while the CRM plugin isn’t installed.

- **Needs:** A key with `crm:read`, or a person whose role allows `crm.use`.
- **Answers:** 200 with a list of [DealNote](/docs/developers/rest/shapes#dealnote).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `deal_id` | whole number |  | Only about this deal. |

```http
GET /api/v1/deal-notes?deal_id=1
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "deal_id": 1,
      "text": "Wants the price by the day and by the week.",
      "at": "2026-12-10T17:00:00.000Z",
      "staff_id": null
    }
  ],
  "next_after": null
}
```

## `GET /deal-links`

List what came of deals. 404 `not_installed` while the CRM plugin isn’t installed.

- **Needs:** A key with `crm:read`, or a person whose role allows `crm.use`.
- **Answers:** 200 with a list of [DealLink](/docs/developers/rest/shapes#deallink).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `deal_id` | whole number |  | Only of this deal. |
| `kind` | `quote`, `booking`, `project`, `production`, `contract`, `invoice`, `purchase_order`, `subrental`, `task` |  | Only this kind. |
| `record_id` | whole number |  | Only this record: with `kind`, the deals it is on. |

```http
GET /api/v1/deal-links?deal_id=1
```

200 OK

```json
{
  "data": [{ "id": 1, "deal_id": 1, "kind": "quote", "record_id": 3, "at": "2026-12-10T17:00:00.000Z" }],
  "next_after": null
}
```

## `GET /deal-stages`

List the stages of a deal. In the order they were made: `place` says where each stands among those of the same `state`. 404 `not_installed` while the CRM plugin isn’t installed.

- **Needs:** A key with `crm:read`, or a person whose role allows `crm.use`.
- **Answers:** 200 with a list of [DealStage](/docs/developers/rest/shapes#dealstage).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |

```http
GET /api/v1/deal-stages
```

200 OK

```json
{
  "data": [
    { "id": 1, "name": "New", "state": "open", "place": 1 },
    { "id": 2, "name": "Talking", "state": "open", "place": 2 }
  ],
  "next_after": null
}
```

`data` had 5; two are shown.

## `POST /deals`

Add a deal. In the first open stage when none is named. 404 `not_installed` while the CRM plugin isn’t installed.

- **Needs:** A key with `crm:write`, or a person whose role allows `crm.use`.
- **Answers:** 201 with [Deal](/docs/developers/rest/shapes#deal).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`AddDealBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text | yes | What it is about. At most 120 characters. |
| `stage_id` | whole number |  |  |
| `company_id` | whole number |  |  |
| `contact_id` | whole number |  | The person at the other end. |
| `value_cents` | whole number |  | What it may bring. |
| `close_on` | day |  | When a yes or a no is expected. |
| `owner_id` | whole number |  | Who looks after it. |
| `booking_id` | whole number |  |  |
| `notes` | text |  | Staff only. At most 2000 characters. |

```http
POST /api/v1/deals
{
  "name": "Spring series, two weeks",
  "contact_id": 2,
  "value_cents": 480000,
  "close_on": "2026-12-31"
}
```

201 Created

```json
{
  "id": 1,
  "name": "Spring series, two weeks",
  "stage_id": 1,
  "stage": "New",
  "state": "open",
  "value_cents": 480000,
  "close_on": "2026-12-31",
  "company_id": 2,
  "contact_id": 2,
  "owner_id": null,
  "booking_id": null,
  "notes": "",
  "lost_reason": "",
  "stage_at": "2026-12-10T17:00:00.000Z",
  "closed_at": null,
  "created_at": "2026-12-10T17:00:00.000Z",
  "updated_at": "2026-12-10T17:00:00.000Z"
}
```

## `PATCH /deals/{id}`

Change a deal. What you leave out stays as it is. `moveDeal` takes it to another stage. 404 `not_installed` while the CRM plugin isn’t installed.

- **Needs:** A key with `crm:write`, or a person whose role allows `crm.use`.
- **Answers:** 200 with [Deal](/docs/developers/rest/shapes#deal).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The deal. |

The body (`UpdateDealBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text |  | At most 120 characters. |
| `company_id` | whole number |  |  |
| `contact_id` | whole number |  | The person at the other end. |
| `value_cents` | whole number |  | What it may bring. |
| `close_on` | day |  | When a yes or a no is expected. |
| `owner_id` | whole number |  | Who looks after it. |
| `booking_id` | whole number |  |  |
| `notes` | text |  | Staff only. At most 2000 characters. |

```http
PATCH /api/v1/deals/1
{ "value_cents": 520000 }
```

200 OK

```json
{
  "id": 1,
  "name": "Spring series, two weeks",
  "stage_id": 1,
  "stage": "New",
  "state": "open",
  "value_cents": 520000,
  "close_on": "2026-12-31",
  "company_id": 2,
  "contact_id": 2,
  "owner_id": null,
  "booking_id": null,
  "notes": "",
  "lost_reason": "",
  "stage_at": "2026-12-10T17:00:00.000Z",
  "closed_at": null,
  "created_at": "2026-12-10T17:00:00.000Z",
  "updated_at": "2026-12-10T17:00:00.000Z"
}
```

## `POST /deals/{id}/move`

Move a deal to another stage. A won or lost stage closes it, an open one opens it again. 404 `not_installed` while the CRM plugin isn’t installed.

- **Needs:** A key with `crm:write`, or a person whose role allows `crm.use`.
- **Answers:** 200 with [Deal](/docs/developers/rest/shapes#deal).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The deal. |

The body (`MoveDealBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `stage_id` | whole number | yes | One of `GET /deal-stages`. |
| `reason` | text |  | Why it was lost. At most 200 characters. |

```http
POST /api/v1/deals/1/move
{ "stage_id": 3 }
```

200 OK

```json
{
  "id": 1,
  "name": "Spring series, two weeks",
  "stage_id": 3,
  "stage": "Quote sent",
  "state": "open",
  "value_cents": 520000,
  "close_on": "2026-12-31",
  "company_id": 2,
  "contact_id": 2,
  "owner_id": null,
  "booking_id": null,
  "notes": "",
  "lost_reason": "",
  "stage_at": "2026-12-10T17:00:00.000Z",
  "closed_at": null,
  "created_at": "2026-12-10T17:00:00.000Z",
  "updated_at": "2026-12-10T17:00:00.000Z"
}
```

**And it is won**

```http
POST /api/v1/deals/1/move
{ "stage_id": 4 }
```

200 OK

```json
{
  "id": 1,
  "name": "Spring series, two weeks",
  "stage_id": 4,
  "stage": "Won",
  "state": "won",
  "value_cents": 520000,
  "close_on": "2026-12-31",
  "company_id": 2,
  "contact_id": 2,
  "owner_id": null,
  "booking_id": null,
  "notes": "",
  "lost_reason": "",
  "stage_at": "2026-12-10T17:00:00.000Z",
  "closed_at": "2026-12-10T17:00:00.000Z",
  "created_at": "2026-12-10T17:00:00.000Z",
  "updated_at": "2026-12-10T17:00:00.000Z"
}
```

## `POST /deals/{id}/links`

Put a record on a deal. A quote, project, contract and so on that came of it. 404 `not_installed` while the CRM plugin isn’t installed.

- **Needs:** A key with `crm:write`, or a person whose role allows `crm.use`.
- **Answers:** 200 with [Deal](/docs/developers/rest/shapes#deal).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The deal. |

The body (`LinkDealBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `kind` | `quote`, `booking`, `project`, `production`, `contract`, `invoice`, `purchase_order`, `subrental`, `task` | yes | What it is. |
| `record_id` | whole number | yes | Its number. |

```http
POST /api/v1/deals/1/links
{ "kind": "quote", "record_id": 3 }
```

200 OK

```json
{
  "id": 1,
  "name": "Park Films, spring",
  "stage_id": 1,
  "stage": "New",
  "state": "open",
  "value_cents": 0,
  "close_on": null,
  "company_id": null,
  "contact_id": null,
  "owner_id": null,
  "booking_id": null,
  "notes": "",
  "lost_reason": "",
  "stage_at": "2026-12-10T17:00:00.000Z",
  "closed_at": null,
  "created_at": "2026-12-10T17:00:00.000Z",
  "updated_at": "2026-12-10T17:00:00.000Z"
}
```

## `DELETE /deal-links/{id}`

Take a record off a deal. 404 `not_installed` while the CRM plugin isn’t installed.

- **Needs:** A key with `crm:write`, or a person whose role allows `crm.use`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The link, from `GET /deal-links`. |

```http
DELETE /api/v1/deal-links/1
```

200 OK

```json
{ "message": "Done." }
```

## `POST /deals/{id}/notes`

Write a note about a deal. 404 `not_installed` while the CRM plugin isn’t installed.

- **Needs:** A key with `crm:write`, or a person whose role allows `crm.use`.
- **Answers:** 200 with [Deal](/docs/developers/rest/shapes#deal).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The deal. |

The body (`AddDealNoteBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `text` | text | yes | Staff only. At most 2000 characters. |

```http
POST /api/v1/deals/1/notes
{ "text": "Wants the price by the day and by the week." }
```

200 OK

```json
{
  "id": 1,
  "name": "Spring series, two weeks",
  "stage_id": 1,
  "stage": "New",
  "state": "open",
  "value_cents": 520000,
  "close_on": "2026-12-31",
  "company_id": 2,
  "contact_id": 2,
  "owner_id": null,
  "booking_id": null,
  "notes": "",
  "lost_reason": "",
  "stage_at": "2026-12-10T17:00:00.000Z",
  "closed_at": null,
  "created_at": "2026-12-10T17:00:00.000Z",
  "updated_at": "2026-12-10T17:00:00.000Z"
}
```

## `DELETE /deals/{id}`

Delete a deal for good. A deal that came to nothing is better moved to a lost stage: the reports count those. 404 `not_installed` while the CRM plugin isn’t installed.

- **Needs:** A key with `crm:manage`, or a person whose role allows `crm.admin`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The deal. |

```http
DELETE /api/v1/deals/1
```

200 OK

```json
{ "message": "Done." }
```

## `POST /deal-stages`

Add a stage. 404 `not_installed` while the CRM plugin isn’t installed.

- **Needs:** A key with `crm:manage`, or a person whose role allows `crm.admin`.
- **Answers:** 201 with [DealStage](/docs/developers/rest/shapes#dealstage).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`AddDealStageBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text | yes | At most 40 characters. |
| `state` | `open`, `won`, `lost` | yes | What it means. It can’t be changed later. |

```http
POST /api/v1/deal-stages
{ "name": "Waiting for dates", "state": "open" }
```

201 Created

```json
{ "id": 6, "name": "Waiting for dates", "state": "open", "place": 4 }
```

## `PATCH /deal-stages/{id}`

Rename a stage or move it. 404 `not_installed` while the CRM plugin isn’t installed.

- **Needs:** A key with `crm:manage`, or a person whose role allows `crm.admin`.
- **Answers:** 200 with [DealStage](/docs/developers/rest/shapes#dealstage).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The stage. |

The body (`UpdateDealStageBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text |  | At most 40 characters. |
| `place` | whole number |  | Among those of the same state. 1 to 12. |

```http
PATCH /api/v1/deal-stages/6
{ "place": 3 }
```

200 OK

```json
{ "id": 6, "name": "Waiting for dates", "state": "open", "place": 3 }
```

## `DELETE /deal-stages/{id}`

Delete a stage. Only one with no deals in it. 404 `not_installed` while the CRM plugin isn’t installed.

- **Needs:** A key with `crm:manage`, or a person whose role allows `crm.admin`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The stage. |

```http
DELETE /api/v1/deal-stages/6
```

200 OK

```json
{ "message": "Done." }
```
