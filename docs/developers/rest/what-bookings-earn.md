---
title: "What bookings earn"
description: "Added by the Job profit plugin: what comes in, what it costs and what is left, and what a day of your gear costs."
sidebar_position: 33
---

Added by the Job profit plugin: what comes in, what it costs and what is left, and what a day of your gear costs.

## `GET /job-results`

What bookings earn. 404 `not_installed` while the Job profit plugin isn’t installed.

- **Needs:** A key with `profit:read`, or a person whose role allows `profit.use`.
- **Answers:** 200 with a list of [JobResult](/docs/developers/rest/shapes#jobresult).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `status` | `reserved`, `out`, `returned`, `cancelled` |  | Only bookings in this state. |
| `borrower_id` | whole number |  | Only this borrower’s. |

```http
GET /api/v1/job-results?status=reserved&limit=1
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "status": "reserved",
      "borrower_id": 1,
      "came_back_at": null,
      "agreed_cents": 84000,
      "invoiced_cents": 84000,
      "collected_cents": 0,
      "stage": "agreed",
      "income_cents": 84000,
      "cost_cents": 8400,
      "margin_cents": 75600,
      "margin_percent": null,
      "missing": ["What an hour of staff time costs"],
      "income": [
        {
          "from": "Pricing and invoices",
          "label": "Invoice INV-2026-0001",
          "cents": 84000,
          "stage": "final",
          "missing": false
        }
      ],
      "costs": [
        {
          "from": "Job profit",
          "label": "Our own gear: 3 pieces, 3 days",
          "cents": 8400,
          "stage": "planned",
          "missing": false
        },
        {
          "from": "Time on bookings",
          "label": "What an hour of staff time costs",
          "cents": 0,
          "stage": "agreed",
          "missing": true
        }
      ]
    }
  ],
  "next_after": 1
}
```

## `GET /job-results/{id}`

What one booking earns. The id is the booking’s. Each sum, where it comes from, and what isn’t known yet. 404 `not_installed` while the Job profit plugin isn’t installed.

- **Needs:** A key with `profit:read`, or a person whose role allows `profit.use`.
- **Answers:** 200 with [JobResult](/docs/developers/rest/shapes#jobresult).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The booking. |

```http
GET /api/v1/job-results/25
```

200 OK

```json
{
  "id": 25,
  "status": "reserved",
  "borrower_id": 2,
  "came_back_at": null,
  "agreed_cents": 0,
  "invoiced_cents": 0,
  "collected_cents": 0,
  "stage": "planned",
  "income_cents": 12000,
  "cost_cents": 19100,
  "margin_cents": -7100,
  "margin_percent": null,
  "missing": ["What an hour of staff time costs"],
  "income": [
    {
      "from": "Pricing and invoices",
      "label": "Estimate at today’s rates",
      "cents": 12000,
      "stage": "planned",
      "missing": false
    }
  ],
  "costs": [
    {
      "from": "Job profit",
      "label": "Our own gear: 1 piece, 2 days",
      "cents": 1800,
      "stage": "planned",
      "missing": false
    },
    {
      "from": "Job profit",
      "label": "Street permit",
      "cents": 8500,
      "stage": "final",
      "missing": false
    },
    {
      "from": "Time on bookings",
      "label": "What an hour of staff time costs",
      "cents": 0,
      "stage": "agreed",
      "missing": true
    },
    {
      "from": "Suppliers and subrentals",
      "label": "Lamps from Westside Expendables, PO-2026-0004, not billed yet",
      "cents": 8800,
      "stage": "planned",
      "missing": false
    }
  ]
}
```

## `GET /gear-costs`

What a day of gear costs. Gear that isn’t in the list has no cost written down. 404 `not_installed` while the Job profit plugin isn’t installed.

- **Needs:** A key with `profit:read`, or a person whose role allows `profit.use`.
- **Answers:** 200 with a list of [GearCost](/docs/developers/rest/shapes#gearcost).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |

```http
GET /api/v1/gear-costs
```

200 OK

```json
{
  "data": [
    { "id": 2, "model_id": 1, "kit_model_id": null, "day_cents": 2500 },
    { "id": 4, "model_id": 2, "kit_model_id": null, "day_cents": 1500 }
  ],
  "next_after": null
}
```

`data` had 5; two are shown.

## `GET /job-costs`

Costs written on bookings by hand. 404 `not_installed` while the Job profit plugin isn’t installed.

- **Needs:** A key with `profit:read`, or a person whose role allows `profit.use`.
- **Answers:** 200 with a list of [JobCost](/docs/developers/rest/shapes#jobcost).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `booking_id` | whole number |  | Only this booking’s. |

```http
GET /api/v1/job-costs?booking_id=25
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "booking_id": 25,
      "label": "Street permit",
      "cents": 8500,
      "created_at": "2026-12-10T17:00:00.000Z"
    }
  ],
  "next_after": null
}
```

## `GET /job-costs/{id}`

One cost written by hand. 404 `not_installed` while the Job profit plugin isn’t installed.

- **Needs:** A key with `profit:read`, or a person whose role allows `profit.use`.
- **Answers:** 200 with [JobCost](/docs/developers/rest/shapes#jobcost).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The cost. |

```http
GET /api/v1/job-costs/1
```

200 OK

```json
{
  "id": 1,
  "booking_id": 25,
  "label": "Street permit",
  "cents": 8500,
  "created_at": "2026-12-10T17:00:00.000Z"
}
```

## `POST /gear-costs`

Say what a day of a model or a kind of kit costs. Name one of the two. Without `day_cents` its cost is taken away. Bookings made before keep the cost they were booked with, unless `every_booking` is true. 404 `not_installed` while the Job profit plugin isn’t installed.

- **Needs:** A key with `profit:manage`, or a person whose role allows `profit.admin`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`SetGearCostBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `model_id` | whole number |  | A model. |
| `kit_model_id` | whole number |  | A kind of kit. |
| `day_cents` | whole number |  | What a day of one costs, in whole cents. |
| `every_booking` | yes or no |  | Old bookings take the new cost too. |

```http
POST /api/v1/gear-costs
{ "model_id": 3, "day_cents": 900 }
```

200 OK

```json
{ "message": "Saved." }
```

## `POST /gear-costs/fill`

Give gear without a cost a share of its day rate. 404 `not_installed` while the Job profit plugin isn’t installed.

- **Needs:** A key with `profit:manage`, or a person whose role allows `profit.admin`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`FillGearCostsBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `percent` | whole number | yes | Percent of the day rate. 1 to 100. |

```http
POST /api/v1/gear-costs/fill
{ "percent": 10 }
```

200 OK

```json
{ "message": "Filled in for 4 things." }
```

## `POST /job-costs`

Write another cost on a booking. 404 `not_installed` while the Job profit plugin isn’t installed.

- **Needs:** A key with `profit:manage`, or a person whose role allows `profit.admin`.
- **Answers:** 201 with [JobCost](/docs/developers/rest/shapes#jobcost).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`AddJobCostBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `booking_id` | whole number | yes | The booking. |
| `label` | text | yes | What it was for. At most 120 characters. |
| `cents` | whole number | yes | What it cost, before tax: more than 0. |

```http
POST /api/v1/job-costs
{ "booking_id": 25, "label": "Street permit", "cents": 8500 }
```

201 Created

```json
{
  "id": 1,
  "booking_id": 25,
  "label": "Street permit",
  "cents": 8500,
  "created_at": "2026-12-10T17:00:00.000Z"
}
```

## `DELETE /job-costs/{id}`

Take off a cost written by hand. 404 `not_installed` while the Job profit plugin isn’t installed.

- **Needs:** A key with `profit:manage`, or a person whose role allows `profit.admin`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The cost. |

```http
DELETE /api/v1/job-costs/1
```

200 OK

```json
{ "message": "Taken off." }
```

## `POST /job-results/{id}/todays-costs`

Give a booking today’s gear costs. In place of the ones it was booked with. 404 `not_installed` while the Job profit plugin isn’t installed.

- **Needs:** A key with `profit:manage`, or a person whose role allows `profit.admin`.
- **Answers:** 200 with [JobResult](/docs/developers/rest/shapes#jobresult).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The booking. |

```http
POST /api/v1/job-results/25/todays-costs
```

200 OK, with the [JobResult](/docs/developers/rest/shapes#jobresult) as it is now, like [`GET /job-results/{id}`](#get-job-resultsid).
