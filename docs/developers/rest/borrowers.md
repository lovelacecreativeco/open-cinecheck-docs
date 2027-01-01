---
title: "Borrowers"
description: "Who gear goes out to."
sidebar_position: 22
---

Who gear goes out to.

## `DELETE /borrowers/{id}`

Delete a borrower with no history. Put in by mistake, say. Somebody with bookings or signed papers stays: `/remove-details` takes their details away.

- **Needs:** A key with `borrowers:remove`, or a person whose role allows `settings`.
- **Answers:** 200 with [Gone](/docs/developers/rest/shapes#gone).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The borrower. |

```http
DELETE /api/v1/borrowers/8
```

200 OK

```json
{ "deleted": true, "id": 8 }
```

## `GET /borrowers`

List borrowers.

- **Needs:** A key with `borrowers:read`, or a person whose role allows `borrowers`.
- **Answers:** 200 with a list of [Borrower](/docs/developers/rest/shapes#borrower).
- **Refuses with:** 400, 401, 403, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `updated_since` | time |  | Only records changed at or after this time, ISO 8601 with a time zone (2026-12-10T09:00:00Z), for incremental sync: note the time before the first page, read every page, and pass that time next run. Deleted records aren’t listed here: `/deleted` lists them. |
| `q` | text |  | Only borrowers whose name or email has these letters. |

```http
GET /api/v1/borrowers?q=ada
```

200 OK

```json
{
  "data": [
    {
      "id": 2,
      "name": "Ada Park",
      "email": "ada@example.org",
      "phone": "555-0142",
      "group": "Documentary 2",
      "updated_at": "2026-12-10T17:00:00.000Z",
      "details_removed_at": null
    }
  ],
  "next_after": null
}
```

## `GET /borrowers/{id}`

One borrower.

- **Needs:** A key with `borrowers:read`, or a person whose role allows `borrowers`.
- **Answers:** 200 with [Borrower](/docs/developers/rest/shapes#borrower).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The record. |

```http
GET /api/v1/borrowers/2
```

200 OK

```json
{
  "id": 2,
  "name": "Ada Park",
  "email": "ada@example.org",
  "phone": "555-0142",
  "group": "Documentary 2",
  "updated_at": "2026-12-10T17:00:00.000Z",
  "details_removed_at": null
}
```

## `GET /borrowers/{id}/booking-steps`

What somebody needs before they can book. What each plugin that is on asks of them, done or not, in words for the person themselves. `ready` when nothing for all gear is missing. A booking is still checked when it is made.

- **Needs:** A key with `borrowers:read`, or a person whose role allows `borrowers`.
- **Answers:** 200 with [BookingSteps](/docs/developers/rest/shapes#bookingsteps).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The record. |

```http
GET /api/v1/borrowers/2/booking-steps
```

200 OK

```json
{ "ready": true, "steps": [] }
```

## `POST /borrowers`

Add a borrower. Someone with that email already on file is a 409 with the code `exists` and their id in the message.

- **Needs:** A key with `borrowers:write`, or a person whose role allows `borrowers`.
- **Answers:** 201 with [Borrower](/docs/developers/rest/shapes#borrower).
- **Refuses with:** 400, 401, 403, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`NewBorrower`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text | yes |  |
| `email` | text | yes |  |
| `phone` | text |  |  |
| `group` | text |  | A class, team or company. |

```http
POST /api/v1/borrowers
{ "name": "Ada Park", "email": "ada@example.org", "group": "Documentary 2" }
```

201 Created

```json
{
  "id": 2,
  "name": "Ada Park",
  "email": "ada@example.org",
  "phone": "",
  "group": "Documentary 2",
  "updated_at": "2026-12-10T17:00:00.000Z",
  "details_removed_at": null
}
```

```http
POST /api/v1/borrowers
{ "name": "Lee Moss", "email": "lee@example.org" }
```

201 Created

```json
{
  "id": 3,
  "name": "Lee Moss",
  "email": "lee@example.org",
  "phone": "",
  "group": "",
  "updated_at": "2026-12-10T17:00:00.000Z",
  "details_removed_at": null
}
```

## `PATCH /borrowers/{id}`

Change a borrower. Only the fields sent change.

- **Needs:** A key with `borrowers:write`, or a person whose role allows `borrowers`.
- **Answers:** 200 with [Borrower](/docs/developers/rest/shapes#borrower).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The record. |

The body (`BorrowerChange`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text |  |  |
| `email` | text |  |  |
| `phone` | text |  |  |
| `group` | text |  | Empty takes them out of their group. |

```http
PATCH /api/v1/borrowers/2
{ "phone": "555-0142" }
```

200 OK

```json
{
  "id": 2,
  "name": "Ada Park",
  "email": "ada@example.org",
  "phone": "555-0142",
  "group": "Documentary 2",
  "updated_at": "2026-12-10T17:00:00.000Z",
  "details_removed_at": null
}
```

## `POST /borrowers/{id}/remove-details`

Remove somebody’s details for good. Name, email, phone, notes and what plugins keep about them go; their bookings stay under “Removed person”. Signed papers and issued invoices stay as they were. Refused while something is open. It can’t be undone.

- **Needs:** A key with `borrowers:remove`, or a person whose role allows `settings`.
- **Answers:** 200 with [Borrower](/docs/developers/rest/shapes#borrower).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The record. |

```http
POST /api/v1/borrowers/3/remove-details
```

200 OK

```json
{
  "id": 3,
  "name": "Removed person 3",
  "email": "",
  "phone": "",
  "group": "",
  "updated_at": "2026-12-10T17:00:00.000Z",
  "details_removed_at": "2026-12-10T17:00:00.000Z"
}
```
