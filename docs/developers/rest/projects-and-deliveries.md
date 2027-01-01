---
title: "Projects and deliveries"
description: "Added by the Projects and jobs plugin."
sidebar_position: 20
---

Added by the Projects and jobs plugin.

## `GET /projects/{id}/result`

What a project brought in and what it cost. 404 `not_installed` while the Projects and jobs plugin isn’t installed.

- **Needs:** A key with `projects:read`, or a person whose role allows `projects.use`.
- **Answers:** 200 with [ProjectResult](/docs/developers/rest/shapes#projectresult).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The project. |

```http
GET /api/v1/projects/3/result
```

200 OK

```json
{
  "currency": "USD",
  "income_cents": 99000,
  "cost_cents": 5300,
  "margin_cents": 93700,
  "margin_percent": null,
  "estimated": false,
  "frozen": false,
  "income": [{ "label": "Shoot (#26): Invoice INV-2026-0008", "cents": 99000, "estimated": false }],
  "costs": [
    { "label": "Shoot (#26): Our own gear: 1 piece, 2 days", "cents": 1800 },
    { "label": "Parking permit", "cents": 3500 }
  ],
  "missing": ["Shoot (#26): What an hour of staff time costs"]
}
```

## `GET /projects`

List projects. 404 `not_installed` while the Projects and jobs plugin isn’t installed.

- **Needs:** A key with `projects:read`, or a person whose role allows `projects.use`.
- **Answers:** 200 with a list of [Project](/docs/developers/rest/shapes#project).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `status` | text |  | Only with this status, as `status` reads. |
| `borrower_id` | whole number |  | Only this borrower’s. |

```http
GET /api/v1/projects
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "name": "Harbor series",
      "type": "TV series",
      "status": "enquiry",
      "borrower_id": 2,
      "company_id": null,
      "location": "Pier 4",
      "notes": "",
      "created_at": "2026-12-10T17:00:00.000Z",
      "closed_at": null,
      "jobs": []
    }
  ],
  "next_after": null
}
```

## `GET /projects/{id}`

One project, with its jobs. 404 `not_installed` while the Projects and jobs plugin isn’t installed.

- **Needs:** A key with `projects:read`, or a person whose role allows `projects.use`.
- **Answers:** 200 with [Project](/docs/developers/rest/shapes#project).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The project. |

```http
GET /api/v1/projects/1
```

200 OK

```json
{
  "id": 1,
  "name": "Harbor series",
  "type": "TV series",
  "status": "enquiry",
  "borrower_id": 2,
  "company_id": null,
  "location": "Pier 4",
  "notes": "",
  "created_at": "2026-12-10T17:00:00.000Z",
  "closed_at": null,
  "jobs": []
}
```

## `GET /deliveries`

List deliveries and collections. 404 `not_installed` while the Projects and jobs plugin isn’t installed.

- **Needs:** A key with `projects:read`, or a person whose role allows `projects.use`.
- **Answers:** 200 with a list of [Delivery](/docs/developers/rest/shapes#delivery).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `booking_id` | whole number |  | Only this booking’s. |
| `status` | `planned`, `done`, `cancelled` |  | Only these. |

```http
GET /api/v1/deliveries?booking_id=12
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "booking_id": 12,
      "kind": "delivery",
      "address": "Pier 4",
      "starts_at": "2026-12-23T17:00:00.000Z",
      "ends_at": "2026-12-23T19:00:00.000Z",
      "driver_id": 1,
      "cost_cents": 4500,
      "status": "planned"
    }
  ],
  "next_after": null
}
```

## `GET /deliveries/{id}`

One delivery. 404 `not_installed` while the Projects and jobs plugin isn’t installed.

- **Needs:** A key with `projects:read`, or a person whose role allows `projects.use`.
- **Answers:** 200 with [Delivery](/docs/developers/rest/shapes#delivery).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The delivery. |

```http
GET /api/v1/deliveries/1
```

200 OK

```json
{
  "id": 1,
  "booking_id": 12,
  "kind": "delivery",
  "address": "Pier 4",
  "starts_at": "2026-12-23T17:00:00.000Z",
  "ends_at": "2026-12-23T19:00:00.000Z",
  "driver_id": 1,
  "cost_cents": 4500,
  "status": "planned"
}
```

## `GET /project-services`

List the services a project can have. 404 `not_installed` while the Projects and jobs plugin isn’t installed.

- **Needs:** A key with `projects:read`, or a person whose role allows `projects.use`.
- **Answers:** 200 with a list of [ProjectService](/docs/developers/rest/shapes#projectservice).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |

```http
GET /api/v1/project-services
```

200 OK

```json
{
  "data": [{ "id": 1, "name": "Lighting technician", "unit": "day", "rate_cents": 45000 }],
  "next_after": null
}
```

## `POST /projects`

Make a project. 404 `not_installed` while the Projects and jobs plugin isn’t installed.

- **Needs:** A key with `projects:write`, or a person whose role allows `projects.use`.
- **Answers:** 201 with [Project](/docs/developers/rest/shapes#project).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`CreateProjectBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text | yes | At most 120 characters. |
| `type` | text | yes | One of the types in the plugin’s settings. At most 60 characters. |
| `borrower_id` | whole number |  |  |
| `company_id` | whole number |  | A CRM company. |
| `location` | text |  | At most 200 characters. |
| `notes` | text |  | At most 2000 characters. |

```http
POST /api/v1/projects
{ "name": "Harbor series", "type": "TV series", "borrower_id": 2 }
```

201 Created

```json
{
  "id": 1,
  "name": "Harbor series",
  "type": "TV series",
  "status": "enquiry",
  "borrower_id": 2,
  "company_id": null,
  "location": "",
  "notes": "",
  "created_at": "2026-12-10T17:00:00.000Z",
  "closed_at": null,
  "jobs": []
}
```

**A small one**

```http
POST /api/v1/projects
{ "name": "Product stills", "type": "Commercial" }
```

201 Created

```json
{
  "id": 2,
  "name": "Product stills",
  "type": "Commercial",
  "status": "enquiry",
  "borrower_id": null,
  "company_id": null,
  "location": "",
  "notes": "",
  "created_at": "2026-12-10T17:00:00.000Z",
  "closed_at": null,
  "jobs": []
}
```

## `PATCH /projects/{id}`

Change a project. What you leave out stays as it is. 404 `not_installed` while the Projects and jobs plugin isn’t installed.

- **Needs:** A key with `projects:write`, or a person whose role allows `projects.use`.
- **Answers:** 200 with [Project](/docs/developers/rest/shapes#project).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The project. |

The body (`UpdateProjectBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text |  | At most 120 characters. |
| `type` | text |  | One of the types in the plugin’s settings. At most 60 characters. |
| `borrower_id` | whole number |  |  |
| `company_id` | whole number |  | A CRM company. |
| `location` | text |  | At most 200 characters. |
| `notes` | text |  | At most 2000 characters. |

```http
PATCH /api/v1/projects/1
{ "location": "Pier 4" }
```

200 OK

```json
{
  "id": 1,
  "name": "Harbor series",
  "type": "TV series",
  "status": "enquiry",
  "borrower_id": 2,
  "company_id": null,
  "location": "Pier 4",
  "notes": "",
  "created_at": "2026-12-10T17:00:00.000Z",
  "closed_at": null,
  "jobs": []
}
```

## `POST /projects/{id}/status`

Change a project’s status. 404 `not_installed` while the Projects and jobs plugin isn’t installed.

- **Needs:** A key with `projects:write`, or a person whose role allows `projects.use`.
- **Answers:** 200 with [Project](/docs/developers/rest/shapes#project).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The project. |

The body (`SetProjectStatusBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `status` | text | yes | One of the statuses in the plugin’s settings. At most 60 characters. |

```http
POST /api/v1/projects/1/status
{ "status": "Confirmed" }
```

200 OK

```json
{
  "id": 1,
  "name": "Harbor series",
  "type": "TV series",
  "status": "confirmed",
  "borrower_id": 2,
  "company_id": null,
  "location": "Pier 4",
  "notes": "",
  "created_at": "2026-12-10T17:00:00.000Z",
  "closed_at": null,
  "jobs": []
}
```

## `POST /projects/{id}/jobs`

Book gear for a project. A new booking, on the project from the start. Give a model or a kit model. 404 `not_installed` while the Projects and jobs plugin isn’t installed.

- **Needs:** A key with `projects:write`, or a person whose role allows `projects.use`.
- **Answers:** 200 with [Project](/docs/developers/rest/shapes#project).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The project. |

The body (`AddProjectJobBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `borrower_id` | whole number | yes |  |
| `pickup_at` | time | yes |  |
| `return_at` | time | yes |  |
| `model_id` | whole number |  |  |
| `kit_model_id` | whole number |  |  |
| `qty` | whole number | yes | 1 to 999. |
| `name` | text |  | What the job is called: Prep, Shoot. At most 60 characters. |

```http
POST /api/v1/projects/1/jobs
{
  "borrower_id": 2,
  "pickup_at": "2026-12-24T17:00:00.000Z",
  "return_at": "2026-12-25T17:00:00.000Z",
  "model_id": 3,
  "qty": 1,
  "name": "Shoot"
}
```

200 OK

```json
{
  "id": 1,
  "name": "Harbor series",
  "type": "TV series",
  "status": "confirmed",
  "borrower_id": 2,
  "company_id": null,
  "location": "Pier 4",
  "notes": "",
  "created_at": "2026-12-10T17:00:00.000Z",
  "closed_at": null,
  "jobs": [{ "booking_id": 11, "name": "Shoot" }]
}
```

## `POST /projects/{id}/bookings`

Put a booking on a project. 404 `not_installed` while the Projects and jobs plugin isn’t installed.

- **Needs:** A key with `projects:write`, or a person whose role allows `projects.use`.
- **Answers:** 200 with [Project](/docs/developers/rest/shapes#project).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The project. |

The body (`AttachBookingBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `booking_id` | whole number | yes |  |
| `name` | text |  | What the job is called: Prep, Shoot. At most 60 characters. |

```http
POST /api/v1/projects/1/bookings
{ "booking_id": 12, "name": "Prep" }
```

200 OK

```json
{
  "id": 1,
  "name": "Harbor series",
  "type": "TV series",
  "status": "confirmed",
  "borrower_id": 2,
  "company_id": null,
  "location": "Pier 4",
  "notes": "",
  "created_at": "2026-12-10T17:00:00.000Z",
  "closed_at": null,
  "jobs": [{ "booking_id": 11, "name": "Shoot" }, { "booking_id": 12, "name": "Prep" }]
}
```

## `POST /projects/{id}/bookings/take-off`

Take a booking off a project. The booking stays. 404 `not_installed` while the Projects and jobs plugin isn’t installed.

- **Needs:** A key with `projects:write`, or a person whose role allows `projects.use`.
- **Answers:** 200 with [Project](/docs/developers/rest/shapes#project).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The project. |

The body (`DetachBookingBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `booking_id` | whole number | yes |  |

```http
POST /api/v1/projects/1/bookings/take-off
{ "booking_id": 12 }
```

200 OK

```json
{
  "id": 1,
  "name": "Harbor series",
  "type": "TV series",
  "status": "confirmed",
  "borrower_id": 2,
  "company_id": null,
  "location": "Pier 4",
  "notes": "",
  "created_at": "2026-12-10T17:00:00.000Z",
  "closed_at": null,
  "jobs": [{ "booking_id": 11, "name": "Shoot" }]
}
```

## `POST /projects/{id}/services`

Add a service to a project. 404 `not_installed` while the Projects and jobs plugin isn’t installed.

- **Needs:** A key with `projects:write`, or a person whose role allows `projects.use`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The project. |

The body (`AddProjectServiceBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `service_id` | whole number | yes |  |
| `qty` | text | yes | How many hours, days or pieces: 2 or 1.5. At most 10 characters. |
| `booking_id` | whole number |  | The job it is for. |

```http
POST /api/v1/projects/1/services
{ "service_id": 1, "qty": "2" }
```

200 OK

```json
{ "message": "Service added." }
```

## `POST /project-services`

Add a service to the list. Something a project can be charged for: a technician’s day, a delivery. 404 `not_installed` while the Projects and jobs plugin isn’t installed.

- **Needs:** A key with `projects:manage`, or a person whose role allows `projects.admin`.
- **Answers:** 201 with [ProjectService](/docs/developers/rest/shapes#projectservice).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`DefineProjectServiceBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text | yes | At most 100 characters. |
| `unit` | `hour`, `day`, `each` | yes |  |
| `rate_cents` | whole number | yes | What the customer pays for one. |
| `cost_cents` | whole number | yes | What one costs you. |

```http
POST /api/v1/project-services
{ "name": "Technician day", "unit": "day", "rate_cents": 45000, "cost_cents": 30000 }
```

201 Created

```json
{ "id": 2, "name": "Technician day", "unit": "day", "rate_cents": 45000 }
```

## `POST /project-services/{id}/price`

Change a service’s price. Lines already on projects keep the price they were added at. 404 `not_installed` while the Projects and jobs plugin isn’t installed.

- **Needs:** A key with `projects:manage`, or a person whose role allows `projects.admin`.
- **Answers:** 200 with [ProjectService](/docs/developers/rest/shapes#projectservice).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The service. |

The body (`PriceProjectServiceBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `rate_cents` | whole number | yes |  |
| `cost_cents` | whole number | yes |  |

```http
POST /api/v1/project-services/2/price
{ "rate_cents": 48000, "cost_cents": 30000 }
```

200 OK

```json
{ "id": 2, "name": "Technician day", "unit": "day", "rate_cents": 48000 }
```

## `POST /projects/{id}/costs`

Write down a cost of a project. 404 `not_installed` while the Projects and jobs plugin isn’t installed.

- **Needs:** A key with `projects:write`, or a person whose role allows `projects.use`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The project. |

The body (`AddProjectCostBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `label` | text | yes | What it was for. At most 120 characters. |
| `amount_cents` | whole number | yes |  |

```http
POST /api/v1/projects/1/costs
{ "label": "Parking permit", "amount_cents": 3500 }
```

200 OK

```json
{ "message": "Cost added." }
```

## `POST /bookings/{id}/deliveries`

Plan a delivery or a collection. 404 `not_installed` while the Projects and jobs plugin isn’t installed.

- **Needs:** A key with `projects:write`, or a person whose role allows `projects.use`.
- **Answers:** 201 with [Delivery](/docs/developers/rest/shapes#delivery).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The booking. |

The body (`PlanDeliveryBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `kind` | `delivery`, `collection` | yes |  |
| `address` | text | yes | At most 500 characters. |
| `starts_at` | time | yes |  |
| `ends_at` | time | yes |  |
| `driver_id` | whole number |  | A member of staff. |
| `cost_cents` | whole number |  |  |

```http
POST /api/v1/bookings/12/deliveries
{
  "kind": "delivery",
  "address": "Pier 4",
  "starts_at": "2026-12-23T17:00:00.000Z",
  "ends_at": "2026-12-23T19:00:00.000Z",
  "driver_id": 1,
  "cost_cents": 4500
}
```

201 Created

```json
{
  "id": 1,
  "booking_id": 12,
  "kind": "delivery",
  "address": "Pier 4",
  "starts_at": "2026-12-23T17:00:00.000Z",
  "ends_at": "2026-12-23T19:00:00.000Z",
  "driver_id": 1,
  "cost_cents": 4500,
  "status": "planned"
}
```

**A collection**

```http
POST /api/v1/bookings/12/deliveries
{
  "kind": "collection",
  "address": "Pier 4",
  "starts_at": "2026-12-24T09:00:00.000Z",
  "ends_at": "2026-12-24T11:00:00.000Z"
}
```

201 Created

```json
{
  "id": 2,
  "booking_id": 12,
  "kind": "collection",
  "address": "Pier 4",
  "starts_at": "2026-12-24T09:00:00.000Z",
  "ends_at": "2026-12-24T11:00:00.000Z",
  "driver_id": null,
  "cost_cents": 0,
  "status": "planned"
}
```

## `POST /deliveries/{id}/done`

Mark a delivery done. 404 `not_installed` while the Projects and jobs plugin isn’t installed.

- **Needs:** A key with `projects:write`, or a person whose role allows `projects.use`.
- **Answers:** 200 with [Delivery](/docs/developers/rest/shapes#delivery).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The delivery. |

```http
POST /api/v1/deliveries/1/done
```

200 OK

```json
{
  "id": 1,
  "booking_id": 12,
  "kind": "delivery",
  "address": "Pier 4",
  "starts_at": "2026-12-23T17:00:00.000Z",
  "ends_at": "2026-12-23T19:00:00.000Z",
  "driver_id": 1,
  "cost_cents": 4500,
  "status": "done"
}
```

## `POST /deliveries/{id}/cancel`

Take a delivery off the plan. 404 `not_installed` while the Projects and jobs plugin isn’t installed.

- **Needs:** A key with `projects:write`, or a person whose role allows `projects.use`.
- **Answers:** 200 with [Delivery](/docs/developers/rest/shapes#delivery).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The delivery. |

```http
POST /api/v1/deliveries/2/cancel
```

200 OK

```json
{
  "id": 2,
  "booking_id": 12,
  "kind": "collection",
  "address": "Pier 4",
  "starts_at": "2026-12-24T09:00:00.000Z",
  "ends_at": "2026-12-24T11:00:00.000Z",
  "driver_id": null,
  "cost_cents": 0,
  "status": "cancelled"
}
```

## `POST /projects/{id}/close`

Close and lock a project. Its figures are kept as they are now. 404 `not_installed` while the Projects and jobs plugin isn’t installed.

- **Needs:** A key with `projects:write`, or a person whose role allows `projects.use`.
- **Answers:** 200 with [Project](/docs/developers/rest/shapes#project).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The project. |

```http
POST /api/v1/projects/2/close
```

200 OK

```json
{
  "id": 2,
  "name": "Product stills",
  "type": "Commercial",
  "status": "closed",
  "borrower_id": null,
  "company_id": null,
  "location": "",
  "notes": "",
  "created_at": "2026-12-10T17:00:00.000Z",
  "closed_at": "2026-12-10T17:00:00.000Z",
  "jobs": []
}
```

## `POST /projects/{id}/reopen`

Reopen a closed project. 404 `not_installed` while the Projects and jobs plugin isn’t installed.

- **Needs:** A key with `projects:manage`, or a person whose role allows `projects.admin`.
- **Answers:** 200 with [Project](/docs/developers/rest/shapes#project).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The project. |

```http
POST /api/v1/projects/2/reopen
```

200 OK

```json
{
  "id": 2,
  "name": "Product stills",
  "type": "Commercial",
  "status": "enquiry",
  "borrower_id": null,
  "company_id": null,
  "location": "",
  "notes": "",
  "created_at": "2026-12-10T17:00:00.000Z",
  "closed_at": null,
  "jobs": []
}
```
